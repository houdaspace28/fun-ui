import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "neatUI — a neat ui library",
  description:
    "a neat ui library for websites about simple & creative ideas. with love, houda & claude.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
