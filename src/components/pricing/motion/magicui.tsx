"use client";

/**
 * Ported from Magic UI (https://magicui.design, MIT, github.com/magicuidesign/magicui):
 * NumberTicker  https://magicui.design/r/number-ticker.json
 * BlurFade      https://magicui.design/r/blur-fade.json
 * BorderBeam    https://magicui.design/r/border-beam.json
 * MagicCard     https://magicui.design/r/magic-card.json (gradient mode)
 * WordRotate    https://magicui.design/r/word-rotate.json
 * BentoGrid     https://magicui.design/r/bento-grid.json (layout only)
 * Tailwind classes became plain CSS in pricing.css; every piece checks for reduced motion
 * and stays visible until the script runs (see useReveal).
 */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useReveal } from "./useReveal";

const fmt = (n: number, d = 0) => new Intl.NumberFormat("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

/** A number that counts to its value with a spring the first time it is seen, and again whenever the value changes. */
export function NumberTicker({ value, prefix = "", className, startValue = 0 }: { value: number; prefix?: string; className?: string; startValue?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { shown, armed } = useReveal(ref, { amount: 0.4 });
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { damping: 60, stiffness: 100 });
  useEffect(() => {
    if (reduce) return;
    if (armed && !shown) {
      mv.jump(startValue);
      spring.jump(startValue);
    } else mv.set(value);
  }, [armed, shown, value, reduce, mv, spring, startValue]);
  const target = useRef(value);
  useEffect(() => {
    target.current = value;
  }, [value]);
  useEffect(
    () =>
      spring.on("change", (v) => {
        // the spring comes to rest a hair short of its target, so the last step lands on the exact value
        const n = Math.abs(v - target.current) < Math.max(1, Math.abs(target.current) * 0.002) ? target.current : Math.round(v);
        if (ref.current && !reduce) ref.current.textContent = prefix + fmt(n);
      }),
    [spring, prefix, reduce],
  );
  // when the spring settles, write the exact value
  useEffect(
    () =>
      spring.on("animationComplete", () => {
        if (ref.current && !reduce) ref.current.textContent = prefix + fmt(target.current);
      }),
    [spring, prefix, reduce],
  );
  return (
    <span ref={ref} className={`pr-tnum ${className ?? ""}`}>
      {prefix + fmt(value)}
    </span>
  );
}

/** Rises out of a blur the first time it scrolls into view. */
export function BlurFade({ children, className, delay = 0, offset = 16, style, as = "div" }: { children: ReactNode; className?: string; delay?: number; offset?: number; style?: CSSProperties; as?: "div" | "li" | "article" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.15 });
  const M = motion[as] as typeof motion.div;
  return (
    <M
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: offset, filter: "blur(8px)" }}
      transition={shown && armed ? { delay: 0.04 + delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}
    >
      {children}
    </M>
  );
}

/** A short violet light that runs round the edge of its parent. The parent needs position: relative. */
export function BorderBeam({ size = 90, duration = 7, delay = 0, width = 2, from = "#a493ff", to = "#5b3df5" }: { size?: number; duration?: number; delay?: number; width?: number; from?: string; to?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span className="pr-beam" aria-hidden="true" style={{ "--bw": `${width}px` } as CSSProperties}>
      <motion.span
        className="pr-beam-dot"
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, "--from": from, "--to": to } as CSSProperties}
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration, delay: -delay }}
      />
    </span>
  );
}

/** A card whose edge and surface light up under the pointer. */
export function MagicCard({ children, className, size = 260, color = "rgb(91 61 245 / 0.10)", edgeFrom = "#a493ff", edgeTo = "#5b3df5" }: { children: ReactNode; className?: string; size?: number; color?: string; edgeFrom?: string; edgeTo?: string }) {
  const x = useMotionValue(-size);
  const y = useMotionValue(-size);
  const edge = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${edgeFrom}, ${edgeTo}, transparent 100%)`;
  const glow = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 100%)`;
  return (
    <motion.div
      className={`pr-magic ${className ?? ""}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-size);
        y.set(-size);
      }}
    >
      <motion.span className="pr-magic-edge" style={{ background: edge }} aria-hidden="true" />
      <motion.span className="pr-magic-glow" style={{ background: glow }} aria-hidden="true" />
      <div className="pr-magic-in">{children}</div>
    </motion.div>
  );
}

/** One word at a time, each replacing the last from above. Holds the first word with reduced motion. */
export function WordRotate({ words, every = 2400, className }: { words: readonly string[]; every?: number; className?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), every);
    return () => window.clearInterval(t);
  }, [words, every, reduce]);
  return (
    <span className={`pr-rotate ${className ?? ""}`}>
      <span className="sr">{words.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          aria-hidden="true"
          className="pr-rotate-word"
          initial={{ opacity: 0, y: "-0.6em", filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "0.6em", filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
