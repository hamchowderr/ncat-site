import type { Metadata } from "next";
import { PricingSections } from "@/components/pricing/Lab";
import { PricingTop } from "@/components/pricing/Top";
import "@/components/pricing/pricing.css";
import "@/components/pricing/top.css";

const description =
  "takewon is source-available: a one-time licence key turns on its paid features, with a 4-week group cohort with Chowderr to build it out. It runs on your own computer, or on a server you own, with no fee for each video.";

export const metadata: Metadata = {
  title: { absolute: "Pricing · takewon" },
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { type: "website", siteName: "takewon", title: "takewon pricing", description, url: "/pricing" },
  twitter: { card: "summary_large_image", title: "takewon pricing", description, creator: "@hamchowderr" },
};

export default function PricingPage() {
  return (
    <>
      <PricingTop />
      <PricingSections skip={["hero", "plans", "clips", "agent", "calc", "get", "roadmap"]} />
    </>
  );
}
