"use client";

/**
 * Ported from Motion Primitives (https://motion-primitives.com, MIT, github.com/ibelick/motion-primitives):
 * TextEffect       https://motion-primitives.com/c/text-effect.json (fade-in-blur preset, per word)
 * SlidingNumber    https://motion-primitives.com/c/sliding-number.json (digits measured in em instead of react-use-measure)
 * TransitionPanel  https://motion-primitives.com/c/transition-panel.json
 * AnimatedGroup    https://motion-primitives.com/c/animated-group.json (blur-slide preset)
 */

import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useReveal } from "./useReveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * A line whose words blur in one after another when it comes into view. Words in [brackets] become
 * the violet rounded tag the site uses for its rotating headline word.
 */
export function TextEffect({ text, as = "h2", className, id, delay = 0, step = 0.07 }: { text: string; as?: "h1" | "h2" | "p"; className?: string; id?: string; delay?: number; step?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.3 });
  const Tag = as;
  let n = 0;
  const parts = text.split(/(\[[^\]]+\])/).filter(Boolean);
  const plain = text.replace(/[[\]]/g, "");
  return (
    <Tag ref={ref} id={id} className={`pr-te ${className ?? ""}`} aria-label={plain}>
      {parts.map((part, pi) => {
        const tag = part.startsWith("[");
        const words = (tag ? part.slice(1, -1) : part).split(/(\s+)/).filter((w) => w !== "");
        const spans = words.map((w, wi) => {
          if (/^\s+$/.test(w)) return w;
          const i = n++;
          return (
            <motion.span
              key={`${pi}-${wi}`}
              aria-hidden="true"
              className="pr-te-w"
              style={{ "--i": i } as CSSProperties}
              initial={false}
              animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: "0.35em", filter: "blur(10px)" }}
              transition={shown && armed ? { delay: delay + i * step, duration: 0.6, ease: EASE } : { duration: 0 }}
            >
              {w}
            </motion.span>
          );
        });
        return tag ? (
          <span key={pi} className="pr-tag" aria-hidden="true">
            {spans}
          </span>
        ) : (
          <span key={pi}>{spans}</span>
        );
      })}
    </Tag>
  );
}

function Digit({ value, place }: { value: number; place: number }) {
  const d = Math.floor(value / place) % 10;
  const mv = useSpring(d, { stiffness: 280, damping: 18, mass: 0.3 });
  useEffect(() => mv.set(d), [mv, d]);
  return (
    <span className="pr-digit">
      <span className="pr-digit-ghost">0</span>
      {Array.from({ length: 10 }, (_, i) => (
        <Num key={i} mv={mv} n={i} />
      ))}
    </span>
  );
}

function Num({ mv, n }: { mv: MotionValue<number>; n: number }) {
  const y = useTransform(mv, (v) => {
    const off = (10 + n - (v % 10)) % 10;
    return `${off > 5 ? off - 10 : off}em`;
  });
  return <motion.span style={{ y }}>{n}</motion.span>;
}

/** A whole number whose digits roll to the new value. Two digits with padStart. */
export function SlidingNumber({ value, padStart = false }: { value: number; padStart?: boolean }) {
  const reduce = useReducedMotion();
  const str = padStart && value < 10 ? `0${value}` : String(value);
  if (reduce) return <span className="pr-tnum">{str}</span>;
  const places = str.split("").map((_, i) => Math.pow(10, str.length - i - 1));
  return (
    <span className="pr-sliding" aria-label={str}>
      {places.map((p) => (
        <Digit key={p} value={value} place={p} />
      ))}
    </span>
  );
}

/** Shows one child at a time; the outgoing one blurs away as the new one rises in. */
export function TransitionPanel({ children, active, className }: { children: ReactNode[]; active: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`pr-tpanel ${className ?? ""}`}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={active}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, filter: "blur(8px)" }}
          transition={{ duration: reduce ? 0.15 : 0.5, ease: EASE }}
        >
          {children[active]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Children come in one after another, each out of a short blur, the first time the group is seen. */
export function AnimatedGroup({ children, className, as = "ul", step = 0.06, style }: { children: ReactNode; className?: string; as?: "ul" | "ol" | "div"; step?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLUListElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.15 });
  const Tag = as as "ul";
  const Item = as === "div" ? motion.div : motion.li;
  return (
    <Tag ref={ref} className={className} style={style}>
      {Children.map(children, (c, i) => (
        <Item
          initial={false}
          animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 14, filter: "blur(4px)" }}
          transition={shown && armed ? { delay: i * step, duration: 0.55, ease: EASE } : { duration: 0 }}
        >
          {c}
        </Item>
      ))}
    </Tag>
  );
}
