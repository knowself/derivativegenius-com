import "@/styles/globals.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DynamicBackground } from "@/components/DynamicBackground";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Providers } from "@/app/providers";
import { ClerkShell } from "@/components/ClerkShell";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.derivativegenius.com";
const siteTitle = "Derivative Genius | AI-First Web Development Agency";
const siteDescription =
  "Derivative Genius is an AI-first web development agency building high-speed, intelligent web applications, AI portals, and custom software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Derivative Genius",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/images/author.jpg", alt: "Joe Terry, founder of Derivative Genius" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/author.jpg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Derivative Genius",
  url: siteUrl,
  telephone: "+1-310-379-9822",
  founder: { "@type": "Person", name: "Joe Terry" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Finley",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: "Lake County, CA",
  description: siteDescription,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <ClerkShell>
          <Providers>
          <DynamicBackground />
          <div className="relative z-10 flex min-h-screen flex-col justify-between pb-16 md:pb-0">
          <Header />
          <main className="flex-1">
            {children}
            <Analytics />
          </main>
          <Footer />
          <Suspense fallback={null}>
            <MobileBottomBar />
          </Suspense>
          </div>
          </Providers>
        </ClerkShell>
      </body>
    </html>
  );
}