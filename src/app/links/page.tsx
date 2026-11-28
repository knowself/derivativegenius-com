import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Links | Derivative Genius",
  description:
    "All of Joe Terry's books and businesses in one place — Proof of Books, KDP books, DGAnimalPrints, ForeverMemoirs, and more.",
};

const POB_GREEN = "#008b52";

const BOOKS = [
  {
    title: "The AI Income Second Act over 50",
    edition: "Second Edition",
    description:
      "Get into tech after 50 — turn decades of experience into a one-person AI consulting business.",
    detail: "Kindle, paperback & hardcover on Amazon",
    href: "https://www.amazon.com/dp/B0HL43MYJY",
    audience:
      "The gift for someone over 50 ready to turn a lifetime of experience into income with AI — no tech background needed, no starting over.",
    image: "/images/links/second-act-cover.jpg",
    imageAlt: "Cover of The AI Income Second Act over 50, Second Edition",
    imageWidth: 640,
    imageHeight: 1035,
  },
  {
    title: "Grandma, Tell Me Your Story",
    edition: "Guided memory journal",
    description:
      "A guided journal for Grandma — her story, in her own words, kept for the family.",
    detail: "$16.99 · Paperback on Amazon",
    href: "https://www.amazon.com/dp/B0HMNMQMXT",
    audience:
      "The gift for Grandma — her life story, in her own words — and a keepsake the whole family will treasure.",
    image: "/images/links/grandma-cover.jpg",
    imageAlt: "Cover of Grandma, Tell Me Your Story, a guided memory journal",
    imageWidth: 600,
    imageHeight: 862,
  },
  {
    title: "Bold & Easy Coloring Book for Seniors",
    edition: "Large print · 50 designs",
    description:
      "Simple, large-print designs for relaxation — made for seniors.",
    detail: "$9.10 · Paperback on Amazon",
    href: "https://www.amazon.com/dp/B0HNN49PXZ",
    audience:
      "The gift for a senior who loves to color — big, bold, easy-to-see designs for relaxed afternoons.",
    image: "/images/links/coloring-cover.jpg",
    imageAlt: "Cover of Bold & Easy Coloring Book for Seniors",
    imageWidth: 570,
    imageHeight: 743,
  },
];

type MoreLink = {
  name: string;
  description: string;
  href: string;
  label: string;
  internal?: boolean;
  audience?: string;
};

const MORE_LINKS: MoreLink[] = [
  {
    name: "Derivative Genius",
    description:
      "AI-first web development for local service businesses — Local Presence Engine, $1,500 setup.",
    href: "/",
    label: "Derivative Genius agency",
    internal: true,
  },
  {
    name: "ForeverMemoirs",
    description:
      "Living memorials kept by families — chapter-based memorial websites.",
    href: "https://www.forevermemoirs.com",
    label: "ForeverMemoirs",
  },
  {
    name: "VoiceGeni",
    description:
      "Your voice becomes your book — audio lessons and a KDP book in your name.",
    href: "https://voicegeni.us",
    label: "VoiceGeni",
  },
  {
    name: "Removie",
    description:
      "Reels on demand — script, voiceover, captions and branding, $49 a reel.",
    href: "https://removiemcp.com",
    label: "Removie",
  },
  {
    name: "KnowSelf",
    description:
      "Understand yourself with clarity — guided self-discovery, the Human Operating System.",
    href: "https://knowself.com",
    label: "KnowSelf",
  },
  {
    name: "The AI Library of our Lives",
    description:
      "Joe's YouTube channel — every book promo and talk, with descriptions.",
    href: "https://www.youtube.com/@AILibraryofourLives",
    label: "The AI Library of our Lives on YouTube",
  },
];

export default function LinksPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-5 pb-16 pt-10 sm:pt-14">
      {/* Page header */}
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Joe Terry
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          Author, bookkeeper &amp; builder — every book and business, in one
          place.
        </p>
        <p className="mt-2 text-base text-muted-foreground">
          You found me on TikTok @derivativegenius
        </p>
      </header>

      {/* Section 1 — Proof of Books, standalone */}
      <section
        aria-labelledby="pob-heading"
        className="rounded-3xl border bg-card p-6 text-center shadow-[0_18px_50px_-20px_rgba(0,0,0,0.55)] sm:p-8"
        style={{ borderColor: `${POB_GREEN}66` }}
      >
        <Image
          src="/images/links/pob-logo.png"
          alt="Proof of Books logo"
          width={256}
          height={256}
          priority
          className="mx-auto h-24 w-24 rounded-2xl"
        />
        <h2
          id="pob-heading"
          className="mt-5 text-3xl font-extrabold tracking-tight text-foreground"
        >
          Proof of Books
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-lg leading-relaxed text-muted-foreground">
          Bookkeeping verified by a real person, every month.
        </p>
        <p className="mt-3 text-base font-semibold text-foreground">
          $500/month · First 30 days free
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href="https://buy.stripe.com/14A5kDcX65LU4vUfB75c401"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Proof of Books — start your free 30-day trial"
            className="flex min-h-14 items-center justify-center rounded-xl px-6 text-lg font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            style={{ backgroundColor: POB_GREEN }}
          >
            Start your free 30-day trial
          </a>
          <a
            href="https://proofofbooks.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Proof of Books — visit proofofbooks.com"
            className="flex min-h-14 items-center justify-center rounded-xl border border-border bg-background px-6 text-lg font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Visit proofofbooks.com
          </a>
        </div>
      </section>

      {/* Section 2 — Gifts: the books, each a gift for the right person */}
      <section aria-labelledby="gifts-heading" className="mt-14">
        <h2
          id="gifts-heading"
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          Gifts
        </h2>
        <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
          Every book makes a thoughtful gift for the right person.
        </p>
        <div className="mt-6 flex flex-col gap-5">
          {BOOKS.map((book) => (
            <a
              key={book.href}
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${book.title} — ${book.detail}`}
              className="group flex min-h-36 items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="shrink-0 overflow-hidden rounded-lg shadow-[0_10px_25px_-8px_rgba(0,0,0,0.5)] ring-1 ring-border">
                <Image
                  src={book.image}
                  alt={book.imageAlt}
                  width={book.imageWidth}
                  height={book.imageHeight}
                  className="h-auto w-24 sm:w-28"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold leading-snug text-foreground">
                  {book.title}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-muted-foreground">
                  {book.edition}
                </span>
                <span className="mt-1.5 block text-base leading-relaxed text-muted-foreground">
                  {book.description}
                </span>
                <span className="mt-1.5 block text-base italic leading-relaxed text-foreground">
                  {book.audience}
                </span>
                <span className="mt-2 block text-base font-semibold text-foreground">
                  {book.detail}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      </section>

      {/* Featured gift — DGAnimalPrints custom pet portraits */}
      <section
        aria-labelledby="dganimalprints-heading"
        className="mt-14 rounded-3xl border bg-card p-6 text-center shadow-[0_18px_50px_-20px_rgba(0,0,0,0.55)] sm:p-8"
        style={{ borderColor: "#f1641e66" }}
      >
        <p className="text-base font-bold uppercase tracking-widest text-muted-foreground">
          DGAnimalPrints
        </p>
        <h2
          id="dganimalprints-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-foreground"
        >
          Give them their pet, painted.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-lg leading-relaxed text-muted-foreground">
          A custom portrait of their pet, painted from your photo — dogs,
          cats, bearded dragons, leopard geckos, ball pythons, any pet at
          all. One of a kind, made to order, ready in 48 hours.
        </p>
        <p className="mt-3 text-base font-semibold text-foreground">
          $27 for a custom portrait · Prints from $8.99
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href="https://www.etsy.com/listing/4625211889"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DGAnimalPrints — order a custom pet portrait for $27 on Etsy"
            className="flex min-h-14 items-center justify-center rounded-xl px-6 text-lg font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            style={{ backgroundColor: "#f1641e" }}
          >
            Order a custom pet portrait — $27
          </a>
          <a
            href="https://www.etsy.com/shop/DGAnimalPrints"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DGAnimalPrints — browse the Etsy shop"
            className="flex min-h-14 items-center justify-center rounded-xl border border-border bg-background px-6 text-lg font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Browse the Etsy shop
          </a>
        </div>
      </section>

      {/* Section 3 — Everything else */}
      <section aria-labelledby="more-heading" className="mt-14">
        <h2
          id="more-heading"
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          More from Joe
        </h2>
        <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
          {MORE_LINKS.map((item) =>
            item.internal ? (
              <Link
                key={item.href + item.name}
                href={item.href}
                aria-label={item.label}
                className="group flex min-h-16 items-center gap-3 px-5 py-4 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug text-foreground">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </span>
                  {item.audience ? (
                    <span className="mt-1 block text-base italic leading-relaxed text-foreground">
                      {item.audience}
                    </span>
                  ) : null}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            ) : (
              <a
                key={item.href + item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="group flex min-h-16 items-center gap-3 px-5 py-4 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug text-foreground">
                    {item.name}
                  </span>
                  <span className="mt-0.5 block text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </span>
                  {item.audience ? (
                    <span className="mt-1 block text-base italic leading-relaxed text-foreground">
                      {item.audience}
                    </span>
                  ) : null}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
