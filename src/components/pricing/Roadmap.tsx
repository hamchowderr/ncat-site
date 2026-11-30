"use client";

/**
 * Where takewon is going, from what is recorded, in order. Three variants:
 * 1 · Timeline: Aceternity UI Timeline (https://ui.aceternity.com/registry/timeline.json), the line fills with the scroll
 *     and a "You are here" marker sits on the last stage that is now.
 * 2 · Board: Now / Next / Later lanes; cards rise in with Magic UI Blur Fade (https://magicui.design/r/blur-fade.json).
 * 3 · Unfold: stacked cards that open one at a time, after Motion Primitives Disclosure
 *     (https://motion-primitives.com/c/disclosure.json, MIT).
 */

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { ROADMAP, ROADMAP_TITLE, type RoadmapWhen } from "@/lib/pricing";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BlurFade } from "./motion/magicui";

const LAST_NOW = ROADMAP.map((s) => s.when).lastIndexOf("Now");
const WHEN_CLASS: Record<RoadmapWhen, string> = { Now: "is-now", Next: "is-next", Later: "is-later" };

function Head() {
  return (
    <div className="pr-head">
      <h2 className="pr-h2" id="road-title">
        {ROADMAP_TITLE}
      </h2>
      <p className="pr-sub">In order, from what is set today. The only date on it is the end of the founding price.</p>
    </div>
  );
}

function When({ when }: { when: RoadmapWhen }) {
  return <span className={`pr-when ${WHEN_CLASS[when]}`}>{when}</span>;
}

function Items({ items }: { items: string[] }) {
  return (
    <ul className="pr-road-items">
      {items.map((t) => (
        <li key={t}>
          <Check size={13} strokeWidth={3} aria-hidden="true" /> {t}
        </li>
      ))}
    </ul>
  );
}

function Here() {
  return (
    <span className="pr-here">
      <MapPin size={13} strokeWidth={2.6} aria-hidden="true" /> You are here
    </span>
  );
}

/** 1 · Timeline: stages down a line that fills as you scroll; the marker sits on where takewon is today. */
export function RoadTimeline() {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 70%", "end 50%"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section className="pr-sec pr-road" aria-labelledby="road-title">
      <div className="wrap">
        <Head />
        <div ref={box} className="pr-road-line">
          <span className="pr-road-track" aria-hidden="true">
            <motion.span className="pr-road-fill" style={{ height: reduce ? "100%" : fill }} />
          </span>
          <ol>
            {ROADMAP.map((s, n) => (
              <li key={s.id} className={`pr-road-stage ${WHEN_CLASS[s.when]}`}>
                <span className="pr-road-dot" aria-hidden="true" />
                <div className="pr-road-side">
                  <When when={s.when} />
                  {n === LAST_NOW && <Here />}
                </div>
                <BlurFade className="pr-road-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Items items={s.items} />
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** 2 · Board: three lanes, Now, Next and Later, each stage a card in its lane. */
export function RoadBoard() {
  const lanes: RoadmapWhen[] = ["Now", "Next", "Later"];
  return (
    <section className="pr-sec pr-road" aria-labelledby="road-title">
      <div className="wrap">
        <Head />
        <div className="pr-road-board">
          {lanes.map((w, li) => (
            <div key={w} className={`pr-road-lane ${WHEN_CLASS[w]}`}>
              <p className="pr-road-lane-head">
                <When when={w} /> {w === "Now" && <Here />}
              </p>
              {ROADMAP.filter((s) => s.when === w).map((s, n) => (
                <BlurFade key={s.id} className="pr-road-card" delay={li * 0.12 + n * 0.08}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Items items={s.items} />
                </BlurFade>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 3 · Unfold: the stages as a stack of cards; one opens at a time, the stage takewon is on opens first. */
export function RoadUnfold() {
  const [open, setOpen] = useState(LAST_NOW);
  const reduce = useReducedMotion();
  return (
    <section className="pr-sec pr-road" aria-labelledby="road-title">
      <div className="wrap">
        <Head />
        <ol className="pr-road-stack">
          {ROADMAP.map((s, n) => (
            <motion.li key={s.id} layout={!reduce} className={`pr-road-fold ${WHEN_CLASS[s.when]}`} data-open={open === n ? "" : undefined} style={{ zIndex: ROADMAP.length - n }}>
              <h3>
                <button type="button" aria-expanded={open === n} aria-controls={`road-${s.id}`} onClick={() => setOpen(open === n ? -1 : n)}>
                  <span className="pr-road-n">{n + 1}</span>
                  <span className="pr-road-t">{s.title}</span>
                  <When when={s.when} />
                  {n === LAST_NOW && <Here />}
                  <ChevronDown className="pr-road-chev" size={18} aria-hidden="true" />
                </button>
              </h3>
              <motion.div
                id={`road-${s.id}`}
                className="pr-road-fold-body"
                initial={false}
                animate={open === n ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden={open !== n}
              >
                <p>{s.text}</p>
                <Items items={s.items} />
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
