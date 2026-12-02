"use client";

import { FOUNDING_ENDS_LABEL, FOUNDING_PRICE, HERO_LEDE, HERO_TITLE, LIST_PRICE, PURCHASE_LINE } from "@/lib/pricing";
import { BlurFade, BorderBeam, NumberTicker, WordRotate } from "./motion/magicui";
import { TextEffect } from "./motion/primitives";
import { Countdown, MediaBox, PriceLine, useFoundingOpen } from "./shared";

function Ctas() {
  return (
    <div className="pr-ctas">
      <a className="btn primary" href="#early">
        Join the Beta
      </a>
      <a className="btn ghost" href="#get">
        See what you get
      </a>
    </div>
  );
}

/** 1 · Price stage: the headline blurs in word by word over a grey stage holding the price and the time left. */
export function HeroStage() {
  return (
    <section data-clip="Pricing" className="pr-hero" aria-labelledby="pricing-title">
      <div className="wrap pr-hero-in">
        <TextEffect as="h1" id="pricing-title" className="pr-h1" text={HERO_TITLE} step={0.09} />
        <BlurFade delay={0.35}>
          <p className="pr-lede">{HERO_LEDE}</p>
        </BlurFade>
        <BlurFade delay={0.5} className="pr-stage">
          <BorderBeam duration={9} />
          <PriceLine size="xl" />
          <Countdown />
          <p className="pr-stage-note">{PURCHASE_LINE} One price for your whole team.</p>
          <Ctas />
        </BlurFade>
      </div>
    </section>
  );
}

/** 2 · Copy and the real run: words and price on the left, a real recording of a run on its mat on the right. */
export function HeroSplit() {
  return (
    <section data-clip="Pricing" className="pr-hero is-split" aria-labelledby="pricing-title">
      <div className="wrap pr-hero-grid">
        <div className="pr-hero-copy">
          <TextEffect as="h1" id="pricing-title" className="pr-h1" text={HERO_TITLE} step={0.09} />
          <BlurFade delay={0.3}>
            <p className="pr-lede">{HERO_LEDE}</p>
          </BlurFade>
          <BlurFade delay={0.45}>
            <PriceLine />
            <Countdown compact />
            <Ctas />
          </BlurFade>
        </div>
        <BlurFade delay={0.2} className="pr-mat pr-hero-media">
          <BorderBeam size={120} duration={10} />
          <MediaBox media={{ kind: "video", src: "/media/live-run.mp4", poster: "/media/live-run.jpg", label: "A real run in takewon: a new upload starts it and each step lights up as it finishes" }} />
          <p className="pr-cap">A new upload starts the run. Each step lights up as it finishes, with nobody at the desk.</p>
        </BlurFade>
      </div>
    </section>
  );
}

const FACTS = ["paid once", "no meter", "any team size", "your own code"] as const;

/** 3 · The number: the list price counts up, the founding price sits above it, and the facts that make it one payment take turns. */
export function HeroNumber() {
  const open = useFoundingOpen();
  return (
    <section data-clip="Pricing" className="pr-hero is-number" aria-labelledby="pricing-title">
      <div className="wrap pr-hero-in">
        <TextEffect as="h1" id="pricing-title" className="pr-h1" text={HERO_TITLE} step={0.09} />
        <BlurFade delay={0.3}>
          <p className="pr-lede">{HERO_LEDE}</p>
        </BlurFade>
        <BlurFade delay={0.45} className="pr-number">
          {open && <p className="pr-number-founding">
              Founding price <b>{FOUNDING_PRICE}</b> until {FOUNDING_ENDS_LABEL}
            </p>}
          <p className="pr-number-big">
            <NumberTicker value={LIST_PRICE} prefix="$" startValue={0} />
          </p>
          <p className="pr-number-facts">
            <WordRotate words={FACTS} />
          </p>
          {open && <Countdown compact />}
          <Ctas />
        </BlurFade>
      </div>
    </section>
  );
}
