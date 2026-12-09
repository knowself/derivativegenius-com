"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";

// $49 reel Buy button that reports a custom Analytics event so the reel
// funnel (page view -> Buy click -> Stripe payment) is visible in the
// Vercel Analytics dashboard. No personal data in the event — only the
// amount and which button on the page was clicked.
export default function TrackedReelBuyLink({
  href,
  location,
  className,
  children,
}: {
  href: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get my reel — pay $49"
      className={className}
      onClick={() =>
        track("reel_buy_click", { amount_cents: 4900, location })
      }
    >
      {children}
    </a>
  );
}
