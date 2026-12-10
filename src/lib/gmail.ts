/* ============================================================================
 * DERIVATIVEGENIUS — Gmail lead-mail sender (src/lib/gmail.ts)
 * ----------------------------------------------------------------------------
 * WHY THIS FILE EXISTS — AND WHY IT USES GMAIL, NOT POSTMARK:
 *
 * The /contact form used to send lead alerts through Postmark (see
 * src/lib/mailer.ts, which used to call Postmark). Postmark-sent mail
 * from a Google Workspace domain to a Workspace mailbox lands in
 * Gmail Trash — proven on forevermemoirs.com Dec 9-10, 2026 (four
 * Postmark tests trashed, and a genuinely Google-sent self-addressed
 * message trashed too). The trigger is a Workspace-domain From sent to
 * a mailbox in the same Workspace org. Sending through Gmail itself,
 * to a recipient OUTSIDE the sender mailbox, is the fix that fits the
 * evidence — proven Dec 10, 2026 on ForeverMemoirs: the same mail sent
 * to Joe's personal Gmail lands in the inbox.
 *
 * HOW IT SENDS:
 *   The service account (forevermemoirs-lifecharts@…, the shared
 *   "Gemini API" Google Cloud project) impersonates
 *   joe@derivativegenius.com through domain-wide delegation and sends
 *   with the Gmail API (scope gmail.send). From is
 *   joe@derivativegenius.com; To is joe.terry@gmail.com (Joe's personal
 *   Gmail — the DG mailbox would trash a self-addressed send, same as
 *   FM's). Reply-To is the visitor's address so Joe answers with one
 *   click. Same subject and body as the old Postmark version — only
 *   the transport changes.
 *
 * REQUIRED ENV (Vercel — Production + Preview):
 *   GOOGLE_SERVICE_ACCOUNT_KEY — the service-account key JSON (the whole
 *     JSON file contents, as one environment variable). Copied from the
 *     ForeverMemoirs Vercel project Dec 10, 2026; same key, same service
 *     account. No new variable is needed.
 *
 * REQUIRED ADMIN SETUP (NOT code — done once in Google Workspace):
 *   Domain-wide delegation must be granted for this service account in
 *   the Google Workspace Admin console (admin.google.com → Security →
 *   Access and data control → API controls → Domain-wide delegation),
 *   authorizing the service account's Client ID for the scope
 *   https://www.googleapis.com/auth/gmail.send. That entry already
 *   exists (added Dec 9, 2026 for ForeverMemoirs) — the scope covers
 *   the whole org, so impersonating joe@derivativegenius.com works
 *   under the same grant. Until that is granted, every send fails and
 *   the contact route returns 503 — loudly, never pretending the
 *   message was sent. Do NOT fall back to Postmark: that is the path
 *   that lands in Trash.
 *
 * If GOOGLE_SERVICE_ACCOUNT_KEY is missing or malformed,
 * gmailConfigured() is false and sendLeadEmailViaGmail() throws
 * before touching Gmail — the caller must surface a 503.
 * ========================================================================== */

import { google } from "googleapis";
import { randomBytes } from "node:crypto";
import type { LeadNotificationPayload } from "./mailer";

const GMAIL_SEND_SCOPE = "https://www.googleapis.com/auth/gmail.send";
const CONTACT_FROM = "joe@derivativegenius.com";
const CONTACT_TO = "joe.terry@gmail.com"; // DG mailbox would trash a self-addressed send, same as FM's — personal Gmail is the proven recipient

export function gmailConfigured(): boolean {
  return Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.trim());
}

interface ServiceAccountCredentials {
  client_email: string;
  private_key: string;
}

function serviceAccountCredentials(): ServiceAccountCredentials {
  const keyJson = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.trim();
  if (!keyJson) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_KEY is not configured");
  }
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(keyJson) as Record<string, unknown>;
  } catch {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_KEY is not valid JSON");
  }
  const clientEmail = parsed.client_email;
  const privateKey = parsed.private_key;
  if (typeof clientEmail !== "string" || !clientEmail.trim()) {
    throw new Error(
      "GOOGLE_SERVICE_ACCOUNT_KEY has no client_email — not a service-account key"
    );
  }
  if (typeof privateKey !== "string" || !privateKey.trim()) {
    throw new Error(
      "GOOGLE_SERVICE_ACCOUNT_KEY has no private_key — not a service-account key"
    );
  }
  return { client_email: clientEmail, private_key: privateKey };
}

function gmailClient() {
  const { client_email, private_key } = serviceAccountCredentials();
  // subject = the Workspace user to impersonate. This only works once
  // domain-wide delegation is granted for this service account (see the
  // header comment); without it the token request or the send fails.
  const auth = new google.auth.JWT({
    email: client_email,
    key: private_key,
    scopes: [GMAIL_SEND_SCOPE],
    subject: CONTACT_FROM,
  });
  return google.gmail({ version: "v1", auth });
}

/** Strip CR/LF so visitor input can never smuggle a header line in. */
function cleanHeaderValue(s: string): string {
  return s.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildRawMessage(payload: LeadNotificationPayload): string {
  const subject = cleanHeaderValue(
    `New lead: ${payload.name}${payload.company ? ` — ${payload.company}` : ""}`
  );
  const replyTo = cleanHeaderValue(payload.email);
  const boundary = `dg-lead-${randomBytes(16).toString("hex")}`;

  // Same words and layout as the old Postmark version — text and HTML.
  const lines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.company ? `Company: ${payload.company}` : null,
    payload.service ? `Service: ${payload.service}` : null,
    payload.budget ? `Budget: ${payload.budget}` : null,
    ``,
    payload.message,
    ``,
    `Lead ID: ${payload.leadId}`,
    `Received: ${payload.createdAt}`,
  ].filter((l): l is string => l !== null);

  const textBody = lines.join("\n");
  const htmlBody = `<div style="font-family: sans-serif; line-height: 1.6;">${lines
    .map((l) => (l === "" ? "<br/>" : `<p style="margin: 4px 0;">${escapeHtml(l)}</p>`))
    .join("")}</div>`;

  return [
    `From: ${CONTACT_FROM}`,
    `To: ${CONTACT_TO}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${subject}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset="UTF-8"`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    textBody,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="UTF-8"`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    htmlBody,
    ``,
    `--${boundary}--`,
    ``,
  ].join("\r\n");
}

/**
 * Email a /contact form lead alert to Joe through the Gmail API.
 * Throws on missing/malformed config or any Gmail failure — the caller
 * must surface a 503, never a fake success. Reply-To is the visitor's
 * address so Joe can answer with one click.
 */
export async function sendLeadEmailViaGmail(
  payload: LeadNotificationPayload
): Promise<void> {
  const gmail = gmailClient();
  const raw = Buffer.from(buildRawMessage(payload), "utf-8").toString(
    "base64url"
  );
  try {
    await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw },
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(`Gmail send failed: ${detail.slice(0, 300)}`);
  }
}
