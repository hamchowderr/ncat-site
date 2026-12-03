"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PX_PER_SECOND, clipLabel, locate, readingPoint, timecode, type ClipSpan } from "@/lib/timeline";
import { trialUrl } from "@/lib/trial";

const TRIAL = trialUrl();

type Clip = ClipSpan & { target: HTMLElement };

/**
 * The page's sections as clips, top to bottom. A section names its clip with `data-clip`.
 * Reading pages (privacy, terms, docs) have no sections, so each heading starts a clip,
 * named by its own `data-clip` or cut from its text.
 * The footer is the last clip.
 */
function collectClips(): Clip[] {
  const main = document.getElementById("main");
  if (!main) return [];
  const y = window.scrollY;
  const box = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { top: r.top + y, height: r.height };
  };
  const clips: Clip[] = [];
  const sections = Array.from(main.querySelectorAll<HTMLElement>("section[data-clip]"));
  if (sections.length) {
    for (const el of sections) clips.push({ label: el.dataset.clip!, target: el, ...box(el) });
  } else {
    const head = main.querySelector<HTMLElement>("h1");
    const top = box(main).top;
    if (head) clips.push({ label: "Top", target: head, top, height: 0 });
    for (const h of Array.from(main.querySelectorAll<HTMLElement>("h2"))) clips.push({ label: h.dataset.clip ?? clipLabel(h.textContent ?? "", 2), target: h, top: box(h).top, height: 0 });
    // headings have no height of their own: each clip runs to the next one, the last to the end of main
    const end = top + main.getBoundingClientRect().height;
    clips.forEach((c, i) => (c.height = (i + 1 < clips.length ? clips[i + 1].top : end) - c.top));
  }
  const foot = document.querySelector<HTMLElement>("footer.foot");
  if (foot) clips.push({ label: "End", target: foot, ...box(foot) });
  return clips.filter((c) => c.height > 0);
}

const PHONE = "(max-width: 640px)";
/** True on phones, where the clips fold into a thin progress line that is not tapped. */
function usePhone() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia?.(PHONE);
      mq?.addEventListener?.("change", cb);
      return () => mq?.removeEventListener?.("change", cb);
    },
    () => window.matchMedia?.(PHONE).matches ?? false,
    () => false,
  );
}

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * A dark editing timeline along the bottom of every page: a running timecode, one clip per
 * section sized by its length, a playhead that follows the scroll, and the beta button.
 * The body is padded by the bar's height, so the end of the page is never under it.
 */
export function TimelineBar() {
  const pathname = usePathname();
  const phone = usePhone();
  const [clips, setClips] = useState<Clip[]>([]);
  const [active, setActive] = useState(0);
  const [betaHref, setBetaHref] = useState("#early");
  const clipsRef = useRef<Clip[]>([]);
  const track = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const activeRef = useRef(0);

  const paint = useCallback(() => {
    const list = clipsRef.current;
    const doc = document.documentElement;
    const point = readingPoint(window.scrollY, window.innerHeight, doc.scrollHeight);
    if (clock.current) clock.current.textContent = timecode(point / PX_PER_SECOND);
    const { index, fraction } = locate(list, point);
    const blocks = track.current?.querySelectorAll<HTMLElement>("[data-i]");
    const block = index >= 0 ? blocks?.[index] : undefined;
    if (head.current && track.current) {
      const x = block ? block.offsetLeft + block.offsetWidth * fraction : 0;
      head.current.style.transform = `translateX(${Math.round(x)}px)`;
      // the phone's progress line fills up to the playhead
      if (line.current) line.current.style.transform = `scaleX(${track.current.offsetWidth ? x / track.current.offsetWidth : 0})`;
    }
    if (index !== activeRef.current) {
      activeRef.current = index;
      setActive(index);
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = collectClips();
        clipsRef.current = next;
        setClips(next);
        setBetaHref(TRIAL ?? (document.getElementById("early") ? "#early" : "/beta#early"));
        requestAnimationFrame(paint);
      });
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        paint();
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    const main = document.getElementById("main");
    if (main) ro.observe(main);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    // fonts and late media change section heights after the first measure
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [pathname, paint]);

  const go = (c: Clip) => c.target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });

  const total = clips.reduce((s, c) => s + c.height, 0) || 1;

  // The docs have their own sidebar and page outline, and the bar would cover the sidebar's foot.
  if (pathname.startsWith("/docs")) return null;

  return (
    <div className="tl" data-testid="timeline">
      <div className="tl-in">
        <span className="tl-time" ref={clock} aria-hidden="true">
          00:00:00:00
        </span>
        {/* on phones the line only shows progress, so its section buttons leave the tab order */}
        <nav className="tl-track" ref={track} aria-label="Page sections" inert={phone}>
          {clips.map((c, i) => (
            <button
              key={`${c.label}-${i}`}
              type="button"
              data-i={i}
              className="tl-clip"
              style={{ flexGrow: c.height / total }}
              aria-current={i === active ? "location" : undefined}
              aria-label={`Go to ${c.label}`}
              title={c.label}
              onClick={() => go(c)}
            >
              <span>{c.label}</span>
            </button>
          ))}
          <span className="tl-line" aria-hidden="true">
            <span ref={line} />
          </span>
          <span className="tl-head" ref={head} aria-hidden="true" />
        </nav>
        {TRIAL ? (
          <a className="tl-cta" href={TRIAL}>
            Start free trial
          </a>
        ) : (
          <Link className="tl-cta" href={betaHref}>
            Join the Beta
          </Link>
        )}
      </div>
    </div>
  );
}
