"use client";

import { useId, useState } from "react";
import { FeatureVideo } from "@/components/FeatureVideo";

export type PartItem = { video: string; title: string; body: string; alt: string };

/**
 * One part of a product page, laid out like n8n's Build, Run and Govern parts: a list of what it
 * does on the left, and the screen recording of the one picked on the right. On a phone the
 * recording opens under the item picked, so nothing sits side by side.
 */
export function FeaturePart({ id, label, title, lede, items, tone }: { id: string; label: string; title: string; lede: string; items: PartItem[]; tone: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const current = items[active]!;
  return (
    <section data-clip={label} className="fp" id={id} aria-labelledby={`${id}-title`} style={{ "--tone": tone } as React.CSSProperties}>
      <div className="wrap fp-grid">
        <div className="fp-side">
          <p className="fp-label">{label}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="fp-lede">{lede}</p>
          <ul className="fp-list">
            {items.map((it, i) => {
              const on = i === active;
              return (
                <li key={it.video} className={on ? "is-on" : undefined}>
                  <h3>
                    <button type="button" aria-expanded={on} aria-controls={`${base}-${i}`} onClick={() => setActive(i)}>
                      {it.title}
                    </button>
                  </h3>
                  <div id={`${base}-${i}`} className="fp-body" hidden={!on}>
                    <p>{it.body}</p>
                    <div className="fp-phone-stage">{on && <FeatureVideo name={it.video} label={it.alt} />}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="fp-stage">
          <FeatureVideo key={current.video} name={current.video} label={current.alt} />
        </div>
      </div>
    </section>
  );
}
