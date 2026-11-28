"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { AlsoScene } from "@/components/AlsoScenes";
import { Illustration } from "./Illustrations";
import { FOUNDING_ENDS_AT, FOUNDING_ENDS_LABEL, FOUNDING_PRICE, LIST_PRICE_LABEL, type Media, type Status } from "@/lib/pricing";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SlidingNumber } from "./motion/primitives";
import { useOnScreen } from "./motion/useReveal";

const END = Date.parse(FOUNDING_ENDS_AT);

const subscribe = (cb: () => void) => {
  const t = window.setInterval(cb, 1000);
  return () => window.clearInterval(t);
};
/** Seconds left at the founding price, ticking once a second in the browser. Null on the server. */
export function useFoundingLeft() {
  return useSyncExternalStore(
    subscribe,
    () => Math.max(0, Math.floor((END - Date.now()) / 1000)),
    () => null,
  );
}

/** Whether the founding window is still open. True on the server, so a build before the deadline shows it. */
export function useFoundingOpen() {
  const left = useFoundingLeft();
  return left === null || left > 0;
}

/** The time left at the founding price, in days, hours, minutes and seconds that roll as they change. */
export function Countdown({ compact = false }: { compact?: boolean }) {
  const left = useFoundingLeft();
  if (left === 0) return null;
  const s = left ?? 0;
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "days"],
    [Math.floor((s % 86400) / 3600), "hours"],
    [Math.floor((s % 3600) / 60), "min"],
    [s % 60, "sec"],
  ];
  return (
    <div className={compact ? "pr-cd is-compact" : "pr-cd"} role="timer" aria-label={`Founding price ends ${FOUNDING_ENDS_LABEL}`}>
      {parts.map(([n, unit]) => (
        <span key={unit} className="pr-cd-part">
          <b>{left === null ? "--" : <SlidingNumber value={n} padStart />}</b>
          <span>{unit}</span>
        </span>
      ))}
    </div>
  );
}

/** The founding placeholder until the deadline, then the list price, as one inline value. */
export function FoundingOrList() {
  const open = useFoundingOpen();
  return <b className="pr-plan-amt">{open ? FOUNDING_PRICE : LIST_PRICE_LABEL}</b>;
}

/** The price line: the founding placeholder until the deadline, then the list price. Never struck through. */
export function PriceLine({ size = "lg" }: { size?: "lg" | "xl" | "md" }) {
  const open = useFoundingOpen();
  return (
    <div className={`pr-price is-${size}`}>
      <span className={open && FOUNDING_PRICE.startsWith("[") ? "pr-price-amt is-ph" : "pr-price-amt"}>{open ? FOUNDING_PRICE : LIST_PRICE_LABEL}</span>
      <span className="pr-price-then">{open ? `Founding price, paid once, until ${FOUNDING_ENDS_LABEL}. Then ${LIST_PRICE_LABEL}, paid once.` : "Paid once."}</span>
    </div>
  );
}

const CHIP: Record<Status, string> = {
  Included: "is-ready",
  Ready: "is-ready",
  "On purchase": "is-ready",
  Beta: "is-beta",
  "Being built": "is-coming",
  "Live before checkout opens": "is-coming",
  "Starts [TAKEWON COHORT START]": "is-coming",
  Coming: "is-coming",
  "Not built yet": "is-no",
  "[status]": "is-unknown",
};
export function StatusChip({ status }: { status: Status }) {
  return <span className={`pr-chip ${CHIP[status]}`}>{status}</span>;
}

export function Tick({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="pr-tick" aria-hidden="true">
        <Check size={13} strokeWidth={3} />
      </span>
      <span>{children}</span>
    </>
  );
}

/** A part's picture: a recording that plays only while on screen (paused with reduced motion), a captured screen, a home-page scene or a drawn illustration. */
export function MediaBox({ media, className }: { media: Media; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const on = useOnScreen(box, 0.4);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (on && !reduce) v.play()?.catch(() => {});
    else v.pause();
  }, [on, reduce]);
  if (media.kind === "image")
    return (
      <div ref={box} className={`pr-media is-ready ${className ?? ""}`}>
        <Image src={media.src} alt={media.label} fill sizes="(max-width: 900px) 92vw, 640px" />
      </div>
    );
  if (media.kind === "scene")
    return (
      <div ref={box} className={`pr-media pr-media-scene ${className ?? ""}`}>
        <AlsoScene name={media.name} />
      </div>
    );
  if (media.kind === "art")
    return (
      <div ref={box} className={`pr-media pr-media-art ${className ?? ""}`}>
        <Illustration name={media.name} />
      </div>
    );
  return (
    <div ref={box} className={`pr-media ${ready ? "is-ready" : ""} ${className ?? ""}`}>
      <video ref={ref} src={media.src} poster={media.poster} aria-label={media.label} muted loop playsInline preload="metadata" controls={reduce} onLoadedData={() => setReady(true)} />
    </div>
  );
}
