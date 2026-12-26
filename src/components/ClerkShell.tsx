"use client";

import React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

// Clerk JS (~740 KB decoded) only loads on routes that need auth.
// Marketing pages (homepage included) ship without it; the header
// links to /sign-in and /sign-up instead of mounting Clerk UI.
const ClerkProvider = dynamic(
  () => import("@clerk/nextjs").then((m) => m.ClerkProvider),
  { ssr: false }
);

const AUTH_PREFIXES = ["/centurion", "/portal", "/sign-in", "/sign-up", "/no-access", "/operator"];

export function ClerkShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const needsAuth = AUTH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  if (!needsAuth) return <>{children}</>;
  return <ClerkProvider>{children}</ClerkProvider>;
}
