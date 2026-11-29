"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Minus } from "lucide-react";
import { COMPARE, COMPARE_GROUPS, COMPARE_TITLE } from "@/lib/pricing";
import { BlurFade } from "./motion/magicui";
import { FlipCell, Switch } from "./motion/registries";
import { useReveal } from "./motion/useReveal";

/** A check on takewon's answer, a dash on the typical app's. */
function Mark({ us }: { us?: boolean; v?: string }) {
  return (
    <span className={us ? "pr-mark is-us" : "pr-mark"} aria-hidden="true">
      {us ? <Check size={13} strokeWidth={3} /> : <Minus size={13} strokeWidth={3} />}
    </span>
  );
}

/** 1 · Table: the live table, its takewon column washing in from the top and the rows settling one after another. */
export function CompareTable() {
  const ref = useRef<HTMLTableElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.2 });
  return (
    <section data-clip="Compare" className="pr-sec pr-cmp" aria-labelledby="cmp-title">
      <div className="wrap">
        <h2 className="pr-h2 is-center" id="cmp-title">
          {COMPARE_TITLE}
        </h2>
        <div className="pr-cmp-wrap">
          <table ref={ref} className="pr-cmp-table" data-shown={shown ? "" : undefined} data-armed={armed ? "" : undefined}>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr">Feature</span>
                </th>
                <th scope="col">Typical clipping app</th>
                <th scope="col" className="is-us">
                  takewon
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, them, us], i) => (
                <tr key={k} style={{ "--i": i } as CSSProperties}>
                  <th scope="row">{k}</th>
                  <td>
                    <Mark v={them} /> {them}
                  </td>
                  <td className="is-us">
                    <Mark us v={us} /> {us}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** 2 · Switch: one list of questions; the switch turns every answer over from the typical clipping app to takewon. It turns over by itself once, the first time you reach it. */
export function CompareSwitch() {
  const [us, setUs] = useState(false);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { shown, armed } = useReveal(ref, { amount: 0.4 });
  useEffect(() => {
    if (!armed || !shown || touched) return;
    const t = window.setTimeout(() => setUs(true), 900);
    return () => window.clearTimeout(t);
  }, [armed, shown, touched]);
  return (
    <section data-clip="Compare" className="pr-sec pr-cmp" aria-labelledby="cmp-title">
      <div className="wrap">
        <h2 className="pr-h2 is-center" id="cmp-title">
          {COMPARE_TITLE}
        </h2>
        <div ref={ref} className="pr-cmp-switch">
          <Switch
            on={us}
            label="Show takewon’s answers"
            left="Typical clipping app"
            right="takewon"
            onToggle={() => {
              setTouched(true);
              setUs((v) => !v);
            }}
          />
          <dl className="pr-cmp-flips">
            {COMPARE.map(([k, them, mine], i) => (
              <div key={k} className="pr-cmp-flip-row">
                <dt>{k}</dt>
                <dd>
                  <span className="sr">
                    Typical clipping app: {them}. takewon: {mine}.
                  </span>
                  <span aria-hidden="true">
                    <FlipCell
                      flipped={us}
                      delay={i * 45}
                      front={
                        <span className="pr-flip-pill">
                          <Mark v={them} /> {them}
                        </span>
                      }
                      back={
                        <span className="pr-flip-pill is-us">
                          <Mark us v={mine} /> {mine}
                        </span>
                      }
                    />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** 3 · Grouped: the same eleven rows in four groups (paying, running, owning, help), each answer pair side by side. */
export function CompareGrouped() {
  return (
    <section data-clip="Compare" className="pr-sec pr-cmp" aria-labelledby="cmp-title">
      <div className="wrap">
        <h2 className="pr-h2 is-center" id="cmp-title">
          {COMPARE_TITLE}
        </h2>
        <div className="pr-cmp-groups">
          {COMPARE_GROUPS.map((g, gi) => (
            <BlurFade key={g.title} className="pr-cmp-group" delay={gi * 0.08}>
              <h3>{g.title}</h3>
              <dl>
                {g.rows.map((r) => {
                  const [k, them, us] = COMPARE[r]!;
                  return (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>
                        <span className="pr-pair-them">
                          <span className="pr-pair-who">Typical clipping app</span> {them}
                        </span>
                        <span className="pr-pair-us">
                          <span className="pr-pair-who">takewon</span> {us}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
