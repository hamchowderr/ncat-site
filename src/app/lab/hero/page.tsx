import type { Metadata } from "next";
import { HeroLab } from "@/components/hero-lab/HeroLab";
import { pickVariant } from "@/components/hero-lab/variants";
import { SplitScene } from "@/components/sections/SplitScene";
import "@/components/hero-lab/hero-lab.css";

export const metadata: Metadata = {
  title: { absolute: "Home hero lab · takewon" },
  description: "Review page for the takewon home page top: three directions to pick from.",
  robots: { index: false, follow: false },
};

export default async function HeroLabPage({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const variant = pickVariant(v);
  return (
    <>
      <HeroLab v={variant} />
      <SplitScene />
    </>
  );
}
