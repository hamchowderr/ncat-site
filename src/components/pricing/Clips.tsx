"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SPLIT_CLIPS, SPLIT_RECORDING, SPLIT_STEPS, SplitScene } from "@/components/sections/SplitScene";
import { BrandIcon, FileLogo, icons } from "@/components/brand/Logo";
import { frameName, frameRatio } from "@/lib/clipShapes";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { TextEffect } from "./motion/primitives";
import { CardStack } from "./motion/registries";
import { useOnScreen, useReveal } from "./motion/useReveal";

export const CLIPS_TITLE = "One recording in. A clip for [every feed] out.";
const CAPTION = "The app, a clip for each feed, and the cuts in your editor. Real screens from the beta.";

function DestLogo({ platform }: { platform: string }) {
  if (platform === "LinkedIn") return <FileLogo name="linkedin" size={22} />;
  const key = platform.toLowerCase() as "tiktok" | "instagram" | "youtube" | "facebook";
  return <BrandIcon icon={icons[key]} />;
}

/** A clip that plays only while its block is on screen, and stays on its poster with reduced motion. */
function Clip({ src, poster, label, play }: { src: string; poster: string; label: string; play: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (play && !reduce) v.play()?.catch(() => {});
    else v.pause();
  }, [play, reduce]);
  return <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />;
}

const STACK = [
  { cls: "s-edit", rot: -6, delay: 0, kind: "img" as const, src: "/media/features/editors.jpg", alt: "takewon’s cuts opening as a timeline in an editing app" },
  { cls: "s-916", rot: 7, delay: 0.15, kind: "clip" as const, clip: 3 },
  { cls: "s-45", rot: -3, delay: 0.3, kind: "clip" as const, clip: 2 },
  { cls: "s-tt", rot: 4, delay: 0.38, kind: "clip" as const, clip: 1 },
  { cls: "s-app", rot: 0, delay: 0.5, kind: "app" as const, src: "/media/live-run.mp4", poster: "/media/live-run.jpg" },
];

/** 1 · Stack: the headline blurs in word by word over a hairline grid, then the app, three real clips and the editor land in a fanned stack that opens further under the pointer. */
export function ClipsStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.25 });
  const on = useOnScreen(ref, 0.2);
  const [fan, setFan] = useState(false);
  return (
    <section className="pr-sec pr-clips is-grid" aria-labelledby="clips-title">
      <div className="wrap">
        <TextEffect id="clips-title" className="pr-h2 pr-kin" text={CLIPS_TITLE} step={0.08} />
        <div ref={ref} className="pr-stack" data-fan={fan ? "" : undefined} onPointerEnter={() => setFan(true)} onPointerLeave={() => setFan(false)}>
          {STACK.map((s) => {
            const c = s.kind === "clip" ? SPLIT_CLIPS[s.clip]! : null;
            const rot = fan ? s.rot * 1.6 : s.rot;
            return (
              <motion.figure
                key={s.cls}
                className={`pr-stack-piece ${s.cls}`}
                initial={false}
                animate={shown ? { opacity: 1, y: 0, rotate: rot, scale: 1 } : { opacity: 0, y: 80, rotate: 0, scale: 0.9 }}
                transition={shown && armed ? { type: "spring", stiffness: 120, damping: 18, delay: s.delay } : { type: "spring", stiffness: 200, damping: 24 }}
              >
                {s.kind === "img" && <Image src={s.src!} alt={s.alt!} fill sizes="(max-width: 640px) 66vw, 450px" />}
                {c && (
                  <>
                    <Clip src={c.video} poster={c.poster} label={`A ${frameName(c.frame)} clip for ${c.place}, captioned with its own words`} play={on} />
                    <figcaption className="pr-stack-dest">
                      <DestLogo platform={c.platform} />
                      {frameName(c.frame)}
                    </figcaption>
                  </>
                )}
                {s.kind === "app" && (
                  <>
                    <Clip src={s.src!} poster={s.poster!} label="The takewon app during a run" play={on} />
                    <figcaption className="pr-stack-app">The takewon app</figcaption>
                  </>
                )}
              </motion.figure>
            );
          })}
        </div>
        <p className="pr-cap is-center">{CAPTION}</p>
      </div>
    </section>
  );
}

/** 2 · Deck: the real interview on the left goes through the five steps; on the right its five clips take turns at the front of a deck. */
export function ClipsDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref, 0.3);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(SPLIT_STEPS.length - 1);
  useEffect(() => {
    if (!on || reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStep(0);
    const t = window.setInterval(() => setStep((s) => (s + 1) % (SPLIT_STEPS.length + 2)), 1100);
    return () => window.clearInterval(t);
  }, [on, reduce]);
  return (
    <section className="pr-sec pr-clips" aria-labelledby="clips-title">
      <div className="wrap">
        <TextEffect id="clips-title" className="pr-h2 pr-kin" text={CLIPS_TITLE} step={0.08} />
        <div ref={ref} className="pr-deck">
          <div className="pr-deck-run">
            <div className="pr-deck-film" style={{ backgroundImage: `url(${SPLIT_RECORDING.film})` } as CSSProperties} role="img" aria-label="Frames from the interview recording" />
            <p className="pr-deck-name">{SPLIT_RECORDING.label}</p>
            <ol className="pr-deck-steps" aria-label="What the automation does">
              {SPLIT_STEPS.map((s, i) => (
                <li key={s.label} className={i <= step ? "is-on" : undefined}>
                  <span className="pr-deck-n" aria-hidden="true">
                    <s.icon size={14} strokeWidth={2.4} />
                  </span>
                  {s.label}
                </li>
              ))}
            </ol>
            <p className="pr-deck-tokens">
              AI tokens spent on these clips <b>0</b>
            </p>
          </div>
          <CardStack
            className="pr-deck-stack"
            items={SPLIT_CLIPS.map((c) => ({
              id: c.platform,
              node: (
                <figure className="pr-deck-card" style={{ "--r": frameRatio(c.frame) } as CSSProperties}>
                  <div className="pr-deck-clip">
                    <Clip src={c.video} poster={c.poster} label={`A ${frameName(c.frame)} clip for ${c.place}`} play={on} />
                  </div>
                  <figcaption>
                    <DestLogo platform={c.platform} />
                    <span>
                      <b>Ready for {c.place}</b> {frameName(c.frame)}, “{c.said}”
                    </span>
                  </figcaption>
                </figure>
              ),
            }))}
          />
        </div>
        <p className="pr-cap is-center">A real interview from LA Tech Week, run through the clips steps. These are the five clips it made.</p>
      </div>
    </section>
  );
}

/** 3 · Scroll scene: the home page’s own scene, played by the scroll. */
export function ClipsScroll() {
  return <SplitScene />;
}
