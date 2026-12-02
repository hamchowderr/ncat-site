import type { Metadata } from "next";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { NoFees } from "@/components/sections/NoFees";
import { SplitScene } from "@/components/sections/SplitScene";

const PATH = "/how-it-works";
const LEDE =
  "Upload one recording. takewon files and transcribes it, cuts it at the pauses into clips, reshapes and captions each one, and holds them in Review until someone approves them for every feed.";
const QUESTIONS = ["Where does the AI come in?", "Where does takewon run?", "Do I need n8n?", "Can I finish a clip in my own editor?"];

export const metadata: Metadata = productMetadata("How it works", LEDE, PATH);

export default function HowItWorksPage() {
  return (
    <>
      <ProductHero href={PATH} title="From a recording to clips for every feed" lede={LEDE} />
      <SplitScene />
      <NoFees />
      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />
      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
