import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Proof, Not Hype | Derivative Genius",
  description:
    "Measured December 26, 2026: what one afternoon of audit-and-fix did to our own homepage. 12/20 baseline, roughly 40% lighter, Call button passing AA. Every number measured on the live page.",
  alternates: { canonical: "/proof" },
  openGraph: {
    type: "website",
    url: "/proof",
    siteName: "Derivative Genius",
    title: "Proof, Not Hype | Derivative Genius",
    description:
      "Same homepage, before and after. Nothing here is a projection — every number was measured on the live page.",
    images: [{ url: "/images/author.jpg", alt: "Joe Terry, founder of Derivative Genius" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proof, Not Hype | Derivative Genius",
    description:
      "Same homepage, before and after. Nothing here is a projection — every number was measured on the live page.",
    images: ["/images/author.jpg"],
  },
};

const BEFORE = [
  "1.09 MB transferred to a phone — one video poster alone was 360 KB, a third of the page",
  "Sign-in code loading on a page with no sign-in — ~740 KB of it",
  "The green Call button — the money button — failed readability standards at 3.77:1 contrast",
  "Most body copy at 14px, too small for the 50-plus customers we serve",
  "27 of 41 tap targets under the 44px thumb standard",
  "Sitemap returning 404 — on a page selling Google visibility",
  "Hero promising top Google rankings “guaranteed” — a claim nobody can honestly make",
];

const AFTER: Array<[string, string, string]> = [
  ["Sitemap", "404", "200, 18 routes"],
  ["Founder video poster", "360 KB", "102 KB"],
  ["Author photo", "1.24 MB", "111 KB"],
  ["Call-button contrast", "3.77:1 (fails)", "5.48:1 (passes AA)"],
  ["Sign-in code on homepage", "~740 KB", "Gone — scoped to sign-in pages"],
  ["Body type floor", "14px", "16px"],
  ["Card buttons", "17–20px tall", "44px thumb targets"],
  ["Social/search metadata", "None", "Open Graph, canonical, LocalBusiness data"],
  ["Hero claim", "“…guaranteed!”", "“Proof over hype: we show you the numbers.”"],
];

export default function ProofPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-12">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Proof, Not Hype: What One Afternoon Did to derivativegenius.com
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-neutral-300">
          <em>
            Measured December 26, 2026. Same homepage, before and after. Nothing
            here is a projection — every number below was measured on the live
            page.
          </em>
        </p>

        <h2 className="mt-12 text-3xl font-bold tracking-tight">The before</h2>
        <p className="mt-4 text-lg leading-relaxed text-neutral-300">
          An honest audit scored our own homepage <strong>12 out of 20</strong>:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-6 text-lg leading-relaxed text-neutral-300">
          {BEFORE.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="mt-12 text-3xl font-bold tracking-tight">
          The after (same day, verified live)
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-800">
          <table className="w-full min-w-[520px] text-left text-base">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900">
                <th className="px-4 py-3 font-bold">Fix</th>
                <th className="px-4 py-3 font-bold">Before</th>
                <th className="px-4 py-3 font-bold">After</th>
              </tr>
            </thead>
            <tbody>
              {AFTER.map(([fix, before, after]) => (
                <tr key={fix} className="border-b border-neutral-900 last:border-0">
                  <td className="px-4 py-3 font-semibold">{fix}</td>
                  <td className="px-4 py-3 text-neutral-400">{before}</td>
                  <td className="px-4 py-3 font-semibold text-amber-300">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-lg leading-relaxed text-neutral-300">
          Mobile page weight: <strong>roughly 40% lighter</strong>, from exact
          production byte weights.
        </p>

        <h2 className="mt-12 text-3xl font-bold tracking-tight">
          What this means for a local business
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-neutral-300">
          Most small-business websites carry the same weight ours did: oversized
          photos, code for features visitors never use, buttons thumbs
          can&apos;t hit, type older customers can&apos;t read, and search
          basics missing entirely.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-neutral-300">
          We don&apos;t ask you to trust a percentage. We audit your page, show
          you the measured baseline, fix what matters most, and show you the
          after numbers — the same way we just did on our own homepage, in
          public.
        </p>

        <div className="mt-10 rounded-2xl border border-amber-400/40 bg-amber-400/5 p-6 text-center">
          <p className="text-lg leading-relaxed text-neutral-200">
            <strong>Start with the free audit.</strong> You get the numbers
            either way.
          </p>
          <Link
            href="/free-audit"
            className="mt-5 inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-700 px-7 py-3.5 text-lg font-bold text-white transition hover:bg-emerald-600"
          >
            Request a Free Website Audit
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <p className="mt-10 text-lg leading-relaxed text-neutral-300">
          — Joe Terry, Derivative Genius, Finley, California
          <br />
          derivativegenius.com
        </p>
      </section>
    </main>
  );
}
