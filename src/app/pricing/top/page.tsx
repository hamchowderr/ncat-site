import type { Metadata } from "next";
import Link from "next/link";
import { PricingSections } from "@/components/pricing/Lab";
import { PricingTop } from "@/components/pricing/Top";
import { TOP_NAMES, TOP_VARIANTS, pickTopVariant } from "@/components/pricing/top-variants";
import "@/components/pricing/pricing.css";
import "@/components/pricing/top.css";

export const metadata: Metadata = {
  title: { absolute: "Pricing top · takewon" },
  description: "Review page: three directions for the top of the takewon pricing page.",
  robots: { index: false, follow: false },
};

export default async function PricingTopPage({ searchParams }: { searchParams: Promise<{ v?: string | string[] }> }) {
  const v = pickTopVariant((await searchParams).v);
  return (
    <>
      <nav className="pt-switch" aria-label="Directions">
        {TOP_VARIANTS.map((x) => (
          <Link key={x} href={`/pricing/top?v=${x}`} aria-current={x === v ? "page" : undefined}>
            {x.toUpperCase()} · {TOP_NAMES[x]}
          </Link>
        ))}
      </nav>
      <PricingTop v={v} />
      <PricingSections skip={["hero", "plans"]} />
    </>
  );
}
