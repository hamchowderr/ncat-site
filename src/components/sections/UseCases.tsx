"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import { MovingIcon } from "@/components/MovingIcon";
import { CASES, ShapeArt } from "@/components/sections/use-case-data";
import { Logo } from "@/components/brand/Logo";

export { CASES };

export function UseCases() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);

  // The header's Use cases menu links to /#use-cases-<id>: open that group's tab and bring the section into view.
  useEffect(() => {
    const pick = () => {
      const m = /^#use-cases-(.+)$/.exec(window.location.hash);
      const i = m ? CASES.findIndex((x) => x.id === m[1]) : -1;
      if (i < 0) return;
      setActive(i);
      // on a phone the groups are stacked cards: go to that card
      const card = document.getElementById(`use-cases-${CASES[i]!.id}`);
      (card?.offsetParent ? card : section.current)?.scrollIntoView({ block: "start" });
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);
  const c = CASES[active];
  const CaseIcon = c.icon;
  return (
    <section data-clip="Who" ref={section} className="cases" id="use-cases" aria-labelledby="cases-title">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2 id="cases-title">Built for the people who were in the room</h2>
        </Reveal>
        <div
          className="seg"
          role="tablist"
          aria-label="Who it is for"
          onKeyDown={(e) => {
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const n = (active + d + CASES.length) % CASES.length;
            setActive(n);
            tabs.current[n]?.focus();
          }}
        >
          {CASES.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`case-${x.id}`}
              aria-selected={i === active}
              aria-controls="case-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              <MovingIcon icon={x.icon} size={17} trigger="button" />
              {x.tab}
            </button>
          ))}
        </div>
        <div className="case" id="case-panel" role="tabpanel" aria-labelledby={`case-${c.id}`}>
          <div className="case-text" key={c.id}>
            <span className="case-icon" aria-hidden="true">
              <MovingIcon icon={CaseIcon} size={22} trigger=".case-text" />
            </span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <p className="case-without">
              <span>Without takewon</span>
              {c.without}
            </p>
            <Link className="case-more" href={`/use-cases/${c.id}`}>
              More for {c.tab}
            </Link>
          </div>
          <div className="case-flow" key={`flow-${c.id}`}>
            <p className="case-in">
              <span className="case-in-label">In</span>
              {c.input}
            </p>
            <ul className="case-outs" aria-label="What comes out">
              {c.outputs.map((o, i) => (
                <li key={o.label} style={{ animationDelay: `${0.08 * i + 0.1}s` }}>
                  <span className={`case-shape shape-${o.shape}`} aria-hidden="true">
                    <ShapeArt shape={o.shape} />
                  </span>
                  <span className="case-out-text">
                    <span className="case-out-label">{o.label}</span>
                    {o.logos && (
                      <span className="case-logos">
                        {o.logos.map((l) => (
                          <Logo key={l} name={l} />
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* phones: every case as a card, each sliding up over the one before as you scroll */}
        <ol className="case-stack" aria-label="Who it is for">
          {CASES.map((x, i) => {
            const XIcon = x.icon;
            return (
              <li key={x.id} id={`use-cases-${x.id}`} className="case-card" style={{ "--i": i } as CSSProperties}>
                <div className="case-card-head">
                  <div className="case-card-tab">
                    <span className="case-card-icon" aria-hidden="true" inert>
                      <XIcon size={16} />
                    </span>
                    {x.tab}
                  </div>
                  <Link className="case-more" href={`/use-cases/${x.id}`} aria-label={`More for ${x.tab}`}>
                    More
                  </Link>
                </div>
                <h3>{x.title}</h3>
                <p className="case-card-body">{x.body}</p>
                <p className="case-card-flow">
                  <span className="case-in-label">In</span> {x.input}
                </p>
                <ul className="case-card-outs" aria-label={`${x.tab}: what comes out`}>
                  {x.outputs.map((o) => (
                    <li key={o.label}>
                      <span className={`case-shape shape-${o.shape}`} aria-hidden="true">
                        <ShapeArt shape={o.shape} />
                      </span>
                      {o.label}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
