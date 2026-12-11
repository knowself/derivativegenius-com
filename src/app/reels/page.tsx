import Link from "next/link";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import ReelBuyLink from "../../components/ReelBuyLink";
import {
  VoicePickProvider,
  VoicePickStatus,
} from "../../components/VoicePickContext";
import VoicePicker from "../../components/VoicePicker";

export const metadata: Metadata = {
  title: "Reels on Demand — One Reel. One Day. $49. | Derivative Genius",
  description:
    "You want a reel that's real. Give us your story and one day — we turn it into a reel with your words, your face, captions burned in, and your brand on the end card. $49, delivered in 24 hours.",
};

const PAYMENT_LINK = "https://buy.stripe.com/bJecN4clx5rR36tbUAfjG00";

const INCLUDED = [
  "Script — your story, in your words",
  "Voiceover — you pick the voice",
  "Captions burned in",
  "Your branding on the end card",
  "One revision",
  "Delivered in 24 hours",
];

const STEPS = [
  {
    title: "Pay $49",
    body: "One reel, paid up front. No subscription, nothing recurring.",
  },
  {
    title: "Send what we need",
    body: "Pick your voice below, then pay. After you pay, send your face photo and the story or scenario — up to 5 pictures — to joe@derivativegenius.com. Your voice pick is already attached to your payment.",
  },
  {
    title: "Your reel arrives within 24 hours",
    body: "One revision included. If it needs a tweak, we tweak it.",
  },
];

export default function ReelsPage() {
  return (
    <VoicePickProvider>
      <div className="mx-auto w-full max-w-xl px-5 pb-16 pt-10 sm:pt-14">
      {/* Page header */}
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          One reel. One day. $49.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          You want a reel that&apos;s real. Give me your story and one day —
          I&apos;ll turn it into a reel with your words, your face, captions
          burned in, and your brand on the end card.
        </p>
      </header>

      {/* Buy card */}
      <section
        aria-labelledby="buy-heading"
        className="rounded-3xl border bg-card p-6 text-center shadow-[0_18px_50px_-20px_rgba(0,0,0,0.55)] sm:p-8"
      >
        <h2
          id="buy-heading"
          className="text-3xl font-extrabold tracking-tight text-foreground"
        >
          Reels on Demand
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          A real reel about your business — made for you, not templated.
        </p>
        <p className="mt-4 text-2xl font-extrabold tracking-tight text-foreground">
          $49 <span className="text-lg font-semibold text-muted-foreground">· one reel · paid up front</span>
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <ReelBuyLink
            href={PAYMENT_LINK}
            location="buy-card"
            className="flex min-h-14 items-center justify-center rounded-xl bg-primary px-6 text-lg font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Get my reel — $49
          </ReelBuyLink>
          <VoicePickStatus />
          <p className="text-base leading-relaxed text-muted-foreground">
            Rather talk first?{" "}
            <Link
              href="https://www.tiktok.com/@derivativegenius"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Message REEL on TikTok @derivativegenius
            </Link>
          </p>
        </div>
      </section>

      {/* Pick your voice */}
      <VoicePicker />

      {/* What's included */}
      <section aria-labelledby="included-heading" className="mt-14">
        <h2
          id="included-heading"
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          What&apos;s included
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {INCLUDED.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10"
              >
                <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              </span>
              <span className="text-lg leading-relaxed text-foreground">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="mt-14">
        <h2
          id="how-heading"
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          How it works
        </h2>
        <ol className="mt-5 flex flex-col gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-foreground"
              >
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-bold leading-snug text-foreground">
                  {step.title}
                </span>
                <span className="mt-1 block text-lg leading-relaxed text-muted-foreground">
                  {step.body}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="again-heading" className="mt-14 text-center">
        <h2
          id="again-heading"
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          One reel. One day. $49.
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-lg leading-relaxed text-muted-foreground">
          Your story, told right — with your face, your words, and your brand
          on the end.
        </p>
        <ReelBuyLink
          href={PAYMENT_LINK}
          location="closing"
          className="mt-6 flex min-h-14 items-center justify-center rounded-xl bg-primary px-6 text-lg font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Get my reel — $49
        </ReelBuyLink>
      </section>
      </div>
    </VoicePickProvider>
  );
}

