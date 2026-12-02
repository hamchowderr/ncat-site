"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const WORD = "takewon";

/**
 * The name set huge across the bottom of the footer. Its letters rise one after another when the
 * footer comes into view, and a light follows the pointer across them. Decorative: the brand link
 * above already names the site. With reduced motion it simply shows.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function move(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  }

  const shown = seen || reduced;
  return (
    <div
      ref={ref}
      className={`foot-word${shown ? " is-in" : ""}${reduced ? " is-still" : ""}`}
      aria-hidden="true"
      data-testid="foot-word"
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--mx");
        e.currentTarget.style.removeProperty("--my");
      }}
    >
      {["foot-word-base", "foot-word-glow"].map((layer) => (
        <span key={layer} className={layer}>
          {WORD.split("").map((c, i) => (
            <span key={i} style={{ transitionDelay: reduced ? "0s" : `${i * 70}ms` }}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
