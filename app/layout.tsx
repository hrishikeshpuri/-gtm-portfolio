import type { Metadata } from "next";
import localFont from "next/font/local";
import { portfolio } from "@/lib/portfolio";
import { absoluteUrl, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  variable: "--geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2",
  variable: "--geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
});

const homepage = absoluteUrl("/");
const socialImage = absoluteUrl("/opengraph-image");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteTitle,
  description: portfolio.seoDescription,
  alternates: homepage ? { canonical: homepage } : undefined,
  openGraph: {
    title: siteTitle,
    description: portfolio.seoDescription,
    type: "website",
    url: homepage,
    images: socialImage ? [{ url: socialImage, alt: siteTitle, width: 1200, height: 630 }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: portfolio.seoDescription,
    images: socialImage ? [{ url: socialImage, alt: siteTitle }] : undefined,
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
