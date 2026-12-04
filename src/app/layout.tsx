import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { ThemeProvider, ThemeToggle } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "RELAY YARD",
  description: "Original procedural 3D night rail-freight shunting yard. Throw switches, couple cars, move cargo, recover, and score a route.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://relay-yard-phi.vercel.app"),
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" },
  openGraph: { title: "RELAY YARD", description: "Procedural 3D rail-freight shunting yard.", type: "website", url: "/", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "RELAY YARD", description: "Procedural 3D rail-freight shunting yard.", images: ["/opengraph-image"] },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><Script src="/theme-boot.js" strategy="beforeInteractive" /></head>
      <body><ThemeProvider><ThemeToggle />{children}</ThemeProvider></body>
    </html>
  );
}
