import type { Metadata } from "next";
import SiteCredit from "@/components/SiteCredit";
import "./globals.css";

// Absolute base for OG/canonical URLs. Set NEXT_PUBLIC_SITE_URL to the real
// domain on deploy; falls back to the Vercel preview URL, then localhost.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

const title = "funUI — a fun ui library";
const description =
  "the ui library for websites full of fun ideas — funky, funny, neat components you copy, paste, and ship.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "funUI",
    "ui library",
    "react components",
    "tailwind css",
    "copy paste components",
    "component library",
  ],
  authors: [{ name: "houda" }, { name: "claude" }],
  creator: "houda & claude",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "funUI",
    url: siteUrl,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteCredit />
      </body>
    </html>
  );
}
