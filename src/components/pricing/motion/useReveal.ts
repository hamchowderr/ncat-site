"use client";

import { useEffect, useState, type RefObject } from "react";

const reduced = () => typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

/**
 * Whether a block should show its finished state. True on the server and before the script runs,
 * so nothing is hidden if motion never starts. After mount, a block that is still below the screen
 * is put back to its start state and plays once it scrolls in. Always true with reduced motion.
 */
export function useReveal(ref: RefObject<Element | null>, { amount = 0.2, once = true }: { amount?: number; once?: boolean } = {}) {
  const [shown, setShown] = useState(true);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    const visible = r.top < window.innerHeight * (1 - amount * 0.5) && r.bottom > 0;
    // a block already painted on screen stays as it is (the hero plays its entrance in CSS, see .pr-hero in pricing.css)
    if (visible) return;
    setArmed(true);
    setShown(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          if (once) io.disconnect();
        } else if (!once) setShown(false);
      },
      { threshold: amount },
    );
    const t = window.setTimeout(() => io.observe(el), 0);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [ref, amount, once]);
  return { shown, armed };
}

/** True while the block is on screen; used to pause loops and videos that are scrolled away. */
export function useOnScreen(ref: RefObject<Element | null>, amount = 0.25) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOn(!!e?.isIntersecting), { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount]);
  return on;
}
