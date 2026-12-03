import type { Metadata } from "next";
import { PricingLab } from "@/components/pricing/Lab";
import "@/components/pricing/pricing.css";

export const metadata: Metadata = {
  title: { absolute: "Pricing lab · takewon" },
  description: "Review page for the takewon pricing redesign: every section with its variants.",
  robots: { index: false, follow: false },
};

export default function PricingLabPage() {
  return <PricingLab />;
}
