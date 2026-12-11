"use client";

import type { ReactNode } from "react";
import TrackedReelBuyLink from "./TrackedReelBuyLink";
import { useVoicePick } from "./VoicePickContext";

// Buy button that carries the client's voice pick into Stripe as
// client_reference_id. Stripe Payment Links accept it as a URL
// parameter (docs.stripe.com/payment-links/url-parameters); it lands
// on the Checkout Session and shows in the Dashboard, so Joe sees the
// pick with the payment. The value is voice-<id> — letters and dashes
// only, per Stripe's rules (invalid values are silently dropped). No
// pick yet: plain link, no parameter, payment works exactly as before.
export default function ReelBuyLink({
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
  const { selected } = useVoicePick();
  const buyHref = selected
    ? `${href}?client_reference_id=voice-${selected}`
    : href;
  return (
    <TrackedReelBuyLink href={buyHref} location={location} className={className}>
      {children}
    </TrackedReelBuyLink>
  );
}
