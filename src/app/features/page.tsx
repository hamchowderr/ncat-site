import type { Metadata } from "next";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { AroundTheClip } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { Features } from "@/components/sections/Features";
import { PlatformExpert } from "@/components/sections/PlatformExpert";

const PATH = "/features";
const LEDE =
  "Ready-made automations cut, resize, caption, join and level your recordings the same way every time, with no AI spent on each video. Around them: storyboards, carousels, thumbnails, brand kits and your own steps.";

export const metadata: Metadata = productMetadata("Features", LEDE, PATH);

export default function FeaturesPage() {
  return (
    <>
      <ProductHero href={PATH} title="Every editing step in one place" lede={LEDE} />
      <Features />
      <AroundTheClip />
      <PlatformExpert />
      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
