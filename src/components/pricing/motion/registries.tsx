"use client";

/**
 * Components ported from four more shadcn registries. Tailwind became plain CSS in pricing.css.
 *
 * Aceternity UI (https://ui.aceternity.com, free component under the Aceternity licence):
 *   CardStack     https://ui.aceternity.com/registry/card-stack.json
 *   StickyScroll  https://ui.aceternity.com/registry/sticky-scroll-reveal.json (page scroll instead of an inner scroll box)
 * Cult UI (https://www.cult-ui.com, MIT, github.com/nolly-studio/cult-ui):
 *   DirectionAwareTabs  https://www.cult-ui.com/r/direction-aware-tabs.json (ResizeObserver instead of react-use-measure)
 * Origin UI (https://coss.com/origin, MIT, github.com/origin-space/originui):
 *   RangeWithLabels  https://coss.com/origin/r/comp-245.json, slider with reference labels (native range input, no Radix)
 *   Switch           https://coss.com/origin/r/switch.json look, as a button with aria-pressed
 * Kokonut UI (https://kokonutui.com, MIT, github.com/kokonut-labs/kokonutui):
 *   FlipCell  https://kokonutui.com/r/card-flip.json flip mechanic (preserve-3d, backface hidden, the same easing)
 */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useOnScreen } from "./useReveal";

/* ---------- Aceternity: CardStack ---------- */

/** Cards stacked one behind the other; every few seconds the back card comes to the front. Still with reduced motion. */
export function CardStack({ items, every = 3600, offset = 14, scale = 0.06, className }: { items: { id: string; node: ReactNode }[]; every?: number; offset?: number; scale?: number; className?: string }) {
  const [order, setOrder] = useState(items.map((_, i) => i));
  const ref = useRef<HTMLDivElement>(null);
  const on = useOnScreen(ref, 0.3);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!on || reduce) return;
    const t = window.setInterval(() => setOrder((o) => [o[o.length - 1]!, ...o.slice(0, -1)]), every);
    return () => window.clearInterval(t);
  }, [on, reduce, every]);
  return (
    <div ref={ref} className={`pr-cstack ${className ?? ""}`}>
      {order.map((idx, pos) => (
        <motion.div
          key={items[idx]!.id}
          className="pr-cstack-card"
          data-front={pos === 0 ? "" : undefined}
          style={{ transformOrigin: "top center" }}
          animate={{ y: pos * -offset, scale: 1 - pos * scale, zIndex: items.length - pos, opacity: pos > 2 ? 0 : 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          {items[idx]!.node}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Aceternity: StickyScroll ---------- */

/** Items scroll past on the left while the picture on the right stays put and changes to the item being read. */
export function StickyScroll({ items, media, renderItem }: { items: unknown[]; media: (i: number) => ReactNode; renderItem: (i: number, active: boolean) => ReactNode }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [items.length]);
  return (
    <div className="pr-sticky">
      <div className="pr-sticky-list">
        {items.map((_, i) => (
          <motion.div
            key={i}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="pr-sticky-item"
            data-active={i === active ? "" : undefined}
            animate={{ opacity: i === active ? 1 : 0.38 }}
            transition={{ duration: 0.4 }}
          >
            {renderItem(i, i === active)}
            <div className="pr-sticky-inline">{media(i)}</div>
          </motion.div>
        ))}
      </div>
      <div className="pr-sticky-media" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={active} initial={{ opacity: 0, scale: 0.97, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            {media(active)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Cult UI: DirectionAwareTabs ---------- */

/** Pill tabs; the new panel slides in from the side of the tab you picked, and the box eases to its height. */
export function DirectionAwareTabs({ tabs, label }: { tabs: { id: string; label: string; content: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(0);
  const [h, setH] = useState<number | "auto">("auto");
  const inner = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = inner.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const pick = (i: number) => {
    if (i === active) return;
    setDir(i > active ? 1 : -1);
    setActive(i);
  };
  const variants = {
    initial: (d: number) => ({ x: reduce ? 0 : 120 * d, opacity: 0, filter: reduce ? "none" : "blur(4px)" }),
    active: { x: 0, opacity: 1, filter: "blur(0px)" },
    exit: (d: number) => ({ x: reduce ? 0 : -120 * d, opacity: 0, filter: reduce ? "none" : "blur(4px)" }),
  };
  return (
    <div className="pr-dtabs">
      <div className="pr-dtabs-track" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const n = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
              pick(n);
              (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
            }}
          >
            {i === active && <motion.span layoutId={`${label}-bubble`} className="pr-dtabs-bubble" transition={{ type: "spring", bounce: 0.19, duration: 0.4 }} />}
            <span className="pr-dtabs-label">{t.label}</span>
          </button>
        ))}
      </div>
      <MotionConfig transition={{ duration: reduce ? 0.15 : 0.45, type: reduce ? "tween" : "spring", bounce: 0.15 }}>
        <motion.div className="pr-dtabs-box" initial={false} animate={{ height: h }}>
          <div ref={inner}>
            <AnimatePresence custom={dir} mode="popLayout" initial={false}>
              <motion.div key={active} id={`panel-${tabs[active]!.id}`} role="tabpanel" aria-labelledby={`tab-${tabs[active]!.id}`} variants={variants} initial="initial" animate="active" exit="exit" custom={dir}>
                {tabs[active]!.content}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </MotionConfig>
    </div>
  );
}

/* ---------- Origin UI: slider with reference labels, switch ---------- */

export function RangeWithLabels({ id, label, value, min, max, onChange, marks }: { id: string; label: ReactNode; value: number; min: number; max: number; onChange: (v: number) => void; marks: number[] }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="pr-range">
      <label htmlFor={id} className="pr-range-label">
        {label}
      </label>
      <input id={id} type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ "--pct": `${pct}%` } as CSSProperties} />
      <span className="pr-range-marks" aria-hidden="true">
        {marks.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </span>
    </div>
  );
}

export function Switch({ on, onToggle, left, right, label }: { on: boolean; onToggle: () => void; left: ReactNode; right: ReactNode; label: string }) {
  return (
    <div className="pr-switch-row">
      <span className={on ? "pr-switch-side" : "pr-switch-side is-on"}>{left}</span>
      <button type="button" className="pr-switch" aria-pressed={on} aria-label={label} onClick={onToggle}>
        <motion.span className="pr-switch-knob" layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />
      </button>
      <span className={on ? "pr-switch-side is-on" : "pr-switch-side"}>{right}</span>
    </div>
  );
}

/* ---------- Kokonut UI: card flip ---------- */

/** A cell with a front and a back that turns over on its horizontal axis. Fades instead with reduced motion. */
export function FlipCell({ flipped, front, back, delay = 0 }: { flipped: boolean; front: ReactNode; back: ReactNode; delay?: number }) {
  return (
    <span className="pr-flip" data-flipped={flipped ? "" : undefined} style={{ "--d": `${delay}ms` } as CSSProperties}>
      <span className="pr-flip-in">
        <span className="pr-flip-face" aria-hidden={flipped}>
          {front}
        </span>
        <span className="pr-flip-face pr-flip-back" aria-hidden={!flipped}>
          {back}
        </span>
      </span>
    </span>
  );
}
