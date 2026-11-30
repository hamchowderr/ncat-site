"use client";

import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { User } from "lucide-react";
import { BrandIcon, icons } from "@/components/brand/Logo";
import { BrandMark } from "@/components/brand/BrandMark";
import { AI_PLAN_SOURCE, AI_PLANS, FOUNDING_PRICE, LIST_PRICE, LIST_PRICE_LABEL, TAKEWON_CALC_NOTE } from "@/lib/pricing";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { NumberTicker } from "./motion/magicui";
import { RangeWithLabels } from "./motion/registries";
import { useReveal } from "./motion/useReveal";
import { useFoundingOpen } from "./shared";

export const CALC_TITLE = "One price, however many people edit";
const LEDE = "Editing inside an AI chat plan means a plan for every person, every year. Set your team size and plan.";

function useCalc() {
  const [people, setPeople] = useState(3);
  const [plan, setPlan] = useState<(typeof AI_PLANS)[number]["id"]>("pro");
  const per = AI_PLANS.find((p) => p.id === plan)!.perYear;
  return { people, setPeople, plan, setPlan, per, year: people * per };
}

function Controls({ c, id }: { c: ReturnType<typeof useCalc>; id: string }) {
  return (
    <div className="pr-calc-ctl">
      <RangeWithLabels
        id={id}
        label={
          <>
            People editing <span className="pr-range-val">{c.people}</span>
          </>
        }
        value={c.people}
        min={1}
        max={10}
        marks={[1, 5, 10]}
        onChange={c.setPeople}
      />
      <div className="pr-seg" role="group" aria-label="AI chat plan">
        {AI_PLANS.map((p) => (
          <button key={p.id} type="button" aria-pressed={c.plan === p.id} onClick={() => c.setPlan(p.id)}>
            <BrandIcon icon={icons.claude} />
            {p.name} <span>${p.perYear.toLocaleString("en-US")} a year</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Head() {
  return (
    <div className="pr-head">
      <h2 className="pr-h2" id="calc-title">
        {CALC_TITLE}
      </h2>
      <p className="pr-sub">{LEDE}</p>
    </div>
  );
}

function TakewonYearOne() {
  const open = useFoundingOpen();
  return <b className={open && FOUNDING_PRICE.startsWith("[") ? "pr-tnum is-ph" : "pr-tnum"}>{open ? FOUNDING_PRICE : LIST_PRICE_LABEL}</b>;
}

/** 1 · Bars: the AI plan bill grows with the slider for year one and again for year two; takewon stays one payment. */
export function CalcBars() {
  const c = useCalc();
  const box = useRef<HTMLDivElement>(null);
  const { shown } = useReveal(box, { amount: 0.3 });
  const max = Math.max(c.year, LIST_PRICE);
  const w = (v: number) => ({ "--s": shown ? Math.max(0.01, v / max) : 0 }) as CSSProperties;
  return (
    <section className="pr-sec pr-calc" aria-labelledby="calc-title">
      <div className="wrap">
        <Head />
        <div ref={box} className="pr-calc-box">
          <Controls c={c} id="ppl-bars" />
          <div className="pr-calc-cols">
            <div className="pr-calc-col">
              <h3>Editing inside an AI chat plan</h3>
              {["Year one, AI plan only", "Year two, AI plan only"].map((k) => (
                <div key={k} className="pr-calc-row">
                  <div className="pr-calc-k">
                    {k} <NumberTicker value={c.year} prefix="$" />
                  </div>
                  <div className="pr-bar">
                    <i style={w(c.year)} />
                  </div>
                </div>
              ))}
              <p className="pr-note">{AI_PLAN_SOURCE}</p>
            </div>
            <div className="pr-calc-col is-us">
              <h3>
                <BrandMark size={22} /> takewon
              </h3>
              <div className="pr-calc-row">
                <div className="pr-calc-k">
                  Year one <TakewonYearOne />
                </div>
                <div className="pr-bar">
                  <i style={w(LIST_PRICE)} />
                </div>
              </div>
              <div className="pr-calc-row">
                <div className="pr-calc-k">
                  Year two <b className="pr-tnum">$0</b>
                </div>
                <div className="pr-bar">
                  <i style={w(0)} />
                </div>
              </div>
              <p className="pr-note">{TAKEWON_CALC_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 2 · Seats: every person you add walks in with their own yearly plan; takewon is one key for the whole team. */
export function CalcSeats() {
  const c = useCalc();
  const reduce = useReducedMotion();
  return (
    <section className="pr-sec pr-calc" aria-labelledby="calc-title">
      <div className="wrap">
        <Head />
        <div className="pr-calc-box">
          <Controls c={c} id="ppl-seats" />
          <div className="pr-seats">
            <div className="pr-seats-side">
              <h3>Editing inside an AI chat plan</h3>
              <ul className="pr-seats-row" aria-label={`${c.people} people, each with a plan`}>
                <AnimatePresence initial={false}>
                  {Array.from({ length: c.people }, (_, i) => (
                    <motion.li
                      key={i}
                      layout={!reduce}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: 12 }}
                      transition={{ type: "spring", stiffness: 420, damping: 26 }}
                    >
                      <span className="pr-seat">
                        <User size={18} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span className="pr-seat-tag">${c.per.toLocaleString("en-US")}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <p className="pr-seats-total">
                <NumberTicker value={c.year} prefix="$" /> <span>every year</span>
              </p>
              <p className="pr-note">{AI_PLAN_SOURCE}</p>
            </div>
            <div className="pr-seats-side is-us">
              <h3>
                <BrandMark size={22} /> takewon
              </h3>
              <div className="pr-seats-one">
                <span className="pr-seats-team" aria-hidden="true">
                  {Array.from({ length: c.people }, (_, i) => (
                    <motion.span key={i} layout={!reduce} className="pr-seat is-us" style={{ zIndex: 20 - i }}>
                      <User size={16} strokeWidth={2.2} />
                    </motion.span>
                  ))}
                </span>
                <span>One price for the whole team</span>
              </div>
              <p className="pr-seats-total">
                <TakewonYearOne /> <span>once, then $0</span>
              </p>
              <p className="pr-note">{TAKEWON_CALC_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const YEARS = 3;

/** 3 · Years: two lines over three years; the AI plan line climbs every year, takewon’s stays flat after one payment. */
export function CalcYears() {
  const c = useCalc();
  const box = useRef<HTMLDivElement>(null);
  const { shown, armed } = useReveal(box, { amount: 0.3 });
  const total = c.year * YEARS;
  const top = Math.max(total, LIST_PRICE) * 1.08;
  const W = 600;
  const H = 240;
  const x = (yr: number) => 40 + (yr / (YEARS - 1)) * (W - 80);
  const y = (v: number) => H - 28 - (v / top) * (H - 48);
  // what has been paid by the start of each year: a plan per person every year, takewon once
  const them = Array.from({ length: YEARS }, (_, yr) => `${x(yr)},${y((yr + 1) * c.year)}`).join(" ");
  const us = `${x(0)},${y(LIST_PRICE)} ${x(YEARS - 1)},${y(LIST_PRICE)}`;
  const draw = { pathLength: shown ? 1 : 0 };
  const tr = shown && armed ? { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const } : { duration: 0.6 };
  return (
    <section className="pr-sec pr-calc" aria-labelledby="calc-title">
      <div className="wrap">
        <Head />
        <div ref={box} className="pr-calc-box">
          <Controls c={c} id="ppl-years" />
          <div className="pr-years">
            <svg viewBox={`0 0 ${W} ${H}`} className="pr-years-chart" role="img" aria-label={`Paid over ${YEARS} years: AI chat plans $${total.toLocaleString("en-US")}, takewon one payment`}>
              {Array.from({ length: YEARS }, (_, yr) => (
                <g key={yr}>
                  <line x1={x(yr)} x2={x(yr)} y1={16} y2={H - 28} className="pr-years-grid" />
                  <text x={x(yr)} y={H - 8} textAnchor="middle" className="pr-years-lbl">
                    {`Year ${yr + 1}`}
                  </text>
                </g>
              ))}
              <motion.polyline points={them} className="pr-years-them" initial={false} animate={draw} transition={tr} />
              <motion.polyline points={us} className="pr-years-us" initial={false} animate={draw} transition={{ ...tr, delay: shown && armed ? 0.3 : 0 }} />
            </svg>
            <div className="pr-years-legend">
              <p>
                <i className="is-them" /> AI chat plans after {YEARS} years <NumberTicker value={total} prefix="$" />
              </p>
              <p>
                <i className="is-us" /> takewon after {YEARS} years <TakewonYearOne />
              </p>
              <p className="pr-note">{AI_PLAN_SOURCE}</p>
              <p className="pr-note">{TAKEWON_CALC_NOTE}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
