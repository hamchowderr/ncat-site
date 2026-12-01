"use client";

import Link from "next/link";
import { useState } from "react";
import { A16zMark, ClaudeMark, KinnMark } from "@/components/brand/Venues";
import { BrandIcon, FileLogo, icons } from "@/components/brand/Logo";
import type { HeroVariant } from "./variants";

/**
 * Three directions for everything above "One recording in. A clip for every feed out.", shown at
 * /lab/hero?v=a|b|c for the owner to pick one. Every picture is real: clips the app made from the LA
 * Tech Week interview, and screen recordings of today's app (sidebar cropped away).
 */

const SUB =
  "Pick a ready-made automation and switch it on. Every new recording comes out filed, transcribed, cut and captioned, on your own computer or a server you own.";

function Cta() {
  return (
    <div className="hl-cta">
      <Link className="btn primary" href="/#early">
        Join the beta
      </Link>
      <Link className="btn ghost" href="/#how-it-works">
        See how it works
      </Link>
    </div>
  );
}

function Venues({ className = "" }: { className?: string }) {
  return (
    <div className={`hl-venues ${className}`}>
      <span className="hl-venues-lead">Shown at</span>
      <ul>
        <li>
          <ClaudeMark className="mark claude" />
          <span>Claude Code Creators Summit</span>
        </li>
        <li>
          <A16zMark className="mark a16z" />
          <span>Tech Week Los Angeles</span>
        </li>
        <li>
          <KinnMark className="mark kinn" />
          <span className="sr">The KINN</span>
        </li>
      </ul>
    </div>
  );
}

type Clip = { name: string; logo: React.ReactNode; src: string; poster: string; shape: "tall" | "portrait" | "wide" };
const CLIPS: Clip[] = [
  { name: "TikTok", logo: <BrandIcon icon={icons.tiktok} />, src: "/media/split/tiktok.mp4", poster: "/media/split/tiktok.jpg", shape: "tall" },
  { name: "Instagram feed", logo: <BrandIcon icon={icons.instagram} />, src: "/media/split/instagram.mp4", poster: "/media/split/instagram.jpg", shape: "portrait" },
  { name: "LinkedIn", logo: <FileLogo name="linkedin" size={18} />, src: "/media/split/linkedin.mp4", poster: "/media/split/linkedin.jpg", shape: "wide" },
];

function ClipFrame({ c }: { c: Clip }) {
  return (
    <figure className={`hl-clip hl-${c.shape}`}>
      <video src={c.src} poster={c.poster} muted playsInline autoPlay loop preload="metadata" aria-label={`A clip made for ${c.name}`} />
      <figcaption>
        {c.logo}
        {c.name}
      </figcaption>
    </figure>
  );
}

/** A · The clips lead: the headline on the left, the real clips in their real shapes on the right. */
function VariantA() {
  return (
    <section className="hl hl-a" aria-labelledby="hero-title">
      <div className="wrap hl-a-grid">
        <div className="hl-a-copy">
          <h1 id="hero-title">
            Your content, <span className="hl-nowrap">social media ready.</span>
          </h1>
          <p className="hl-sub">{SUB}</p>
          <Cta />
          <Venues />
        </div>
        <div className="hl-a-clips">
          <ClipFrame c={CLIPS[0]} />
          <div className="hl-a-stack">
            <ClipFrame c={CLIPS[1]} />
            <ClipFrame c={CLIPS[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}

const SCREENS = [
  { id: "carousels", label: "Carousel slides from a video", src: "/media/hero/carousels-pane.mp4", poster: "/media/hero/carousels-pane.jpg" },
  { id: "effects", label: "Effects, looks and edit styles", src: "/media/hero/effects-pane.mp4", poster: "/media/hero/effects-pane.jpg" },
  { id: "thumbnails", label: "Thumbnails for every version", src: "/media/hero/thumbnails-pane.mp4", poster: "/media/hero/thumbnails-pane.jpg" },
];

/** B · Today's app, big: a short centred top, then one large recording of the app as it is now. */
function VariantB() {
  const [at, setAt] = useState(0);
  const s = SCREENS[at];
  return (
    <section className="hl hl-b" aria-labelledby="hero-title">
      <div className="wrap hl-b-top">
        <h1 id="hero-title">
            Your content, <span className="hl-nowrap">social media ready.</span>
          </h1>
        <p className="hl-sub">{SUB}</p>
        <Cta />
      </div>
      <div className="wrap">
        <div className="hl-b-screen">
          <video key={s.id} src={s.src} poster={s.poster} muted playsInline autoPlay preload="metadata" onEnded={() => setAt((at + 1) % SCREENS.length)} aria-label={s.label} />
        </div>
        <ol className="hl-b-steps">
          {SCREENS.map((x, i) => (
            <li key={x.id}>
              <button type="button" aria-current={i === at} onClick={() => setAt(i)}>
                <span className="hl-b-bar" aria-hidden="true" />
                {x.label}
              </button>
            </li>
          ))}
        </ol>
        <Venues className="hl-center" />
      </div>
    </section>
  );
}

/** C · What one recording becomes: the outputs themselves, laid out by their real shapes. */
function VariantC() {
  return (
    <section className="hl hl-c" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hl-c-head">
          <h1 id="hero-title">
            Your content, <span className="hl-nowrap">social media ready.</span>
          </h1>
          <div>
            <p className="hl-sub">{SUB}</p>
            <Cta />
          </div>
        </div>
        <div className="hl-c-wall">
          <ClipFrame c={CLIPS[0]} />
          <figure className="hl-c-slides">
            <div>
              <img src="/media/hero/slide-1.jpg" alt="Carousel slide 1: Meet the astronaut commanding NASA's SpaceX Crew 11" />
              <img src="/media/hero/slide-5.jpg" alt="Carousel slide 3: A backyard childhood sparked it" />
              <img src="/media/hero/slide-9.jpg" alt="Carousel slide 5: Life on the station is about research" />
            </div>
            <figcaption>Carousel slides from the same video</figcaption>
          </figure>
          <ClipFrame c={CLIPS[1]} />
          <ClipFrame c={CLIPS[2]} />
        </div>
        <Venues className="hl-center" />
      </div>
    </section>
  );
}

export function HeroLab({ v }: { v: HeroVariant }) {
  return v === "a" ? <VariantA /> : v === "b" ? <VariantB /> : <VariantC />;
}
