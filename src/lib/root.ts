/** What every root layout shares: the fonts, the site title and share card, and the viewport. The site pages and the docs each have their own root layout, so moving between them loads the page fresh with only its own styles. */
import type { Metadata, Viewport } from "next";
import { Archivo, Geist, JetBrains_Mono } from "next/font/google";
import { isIndexable } from "@/app/robots";
import { siteUrl } from "@/lib/site";

export const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-geist" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-jbm" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

const description =
  "Pick a ready-made automation and switch it on. Every new recording comes out cut, captioned and sized for TikTok, Instagram, YouTube, LinkedIn, Facebook and X, on your own computer or a server you own, with no fee for each video.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "takewon: Your content, social media ready.", template: "%s · takewon" },
  description,
  openGraph: { type: "website", siteName: "takewon", title: "takewon: Your content, social media ready.", description, url: "/" },
  robots: isIndexable() ? undefined : { index: false, follow: false },
  other: { "zoom-domain-verification": "ZOOM_verify_ca4e01fef7fb479ca55d952f40f0d783" },
  twitter: { card: "summary_large_image", title: "takewon: Your content, social media ready.", description, creator: "@hamchowderr" },
};

export const siteViewport: Viewport = { themeColor: "#ffffff", colorScheme: "light", viewportFit: "cover" };

/** The font variables for <html>. */
export const fontClasses = `${geist.variable} ${mono.variable} ${archivo.variable}`;
