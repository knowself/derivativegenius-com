/**
 * Resilient email dispatch helper for lead intake and notification workflows.
 * Sends real transactional alerts via the Gmail API (service account +
 * domain-wide delegation, impersonating joe@derivativegenius.com).
 *
 * Dec 10, 2026: switched from Postmark to Gmail. Postmark-sent mail from
 * a Workspace domain to a Workspace mailbox lands in Gmail Trash — proven
 * on ForeverMemoirs (Dec 9-10, 2026) and on this site (Paul Castillo's
 * lead sat in the DG mailbox Trash). Gmail-API send to Joe's personal
 * Gmail is the proven delivery path. Do NOT fall back to Postmark.
 */

import { sendLeadEmailViaGmail } from "./gmail";

export interface LeadNotificationPayload {
  name: string;
  email: string;
  company?: string | null;
  service?: string | null;
  budget?: string | number | null;
  message: string;
  leadId: string;
  createdAt: string;
}

export async function sendLeadNotification(
  payload: LeadNotificationPayload
): Promise<{ sent: boolean; provider: string }> {
  try {
    await sendLeadEmailViaGmail(payload);
    console.log(`[Mailer] Gmail alert sent to joe.terry@gmail.com for lead ${payload.leadId}`);
    return { sent: true, provider: "gmail" };
  } catch (error) {
    console.error("[Mailer Error] Failed to send lead notification:", error);
    console.info(
      `[Mailer Fallback] Lead notification captured for ${payload.email} (${payload.name}). Lead ID: ${payload.leadId}`
    );
    return { sent: false, provider: "none" };
  }
}
