"use client";

import { Fragment, useState, useSyncExternalStore } from "react";
import { GET } from "@/lib/pricing";
import { BlurFade } from "./motion/magicui";
import { TransitionPanel } from "./motion/primitives";
import { StickyScroll } from "./motion/registries";
import { MediaBox, StatusChip } from "./shared";

export const GET_TITLE = "What you get, and where each part stands today";
const NARROW = "(max-width: 900px)";

function Head() {
  return (
    <div className="pr-head">
      <h2 className="pr-h2" id="get-title">
        {GET_TITLE}
      </h2>
      <p className="pr-sub">Included, in beta, or not built yet: each part says which, so you know what you buy today.</p>
    </div>
  );
}

/** 1 · List and panel: numbered parts on the left, each with its status; the big panel on the right swaps to the one picked. On a phone the picked part opens under its own row. */
export function GetPanel() {
  const [i, setI] = useState(0);
  // the visitor picks a part; nothing moves on by itself
  const pick = (n: number) => setI(n);
  const narrow = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia?.(NARROW);
      mq?.addEventListener?.("change", cb);
      return () => mq?.removeEventListener?.("change", cb);
    },
    () => window.matchMedia?.(NARROW).matches ?? false,
    () => false,
  );
  return (
    <section className="pr-sec pr-get is-panel" id="get" aria-labelledby="get-title">
      <div className="wrap">
        <Head />
        <div className="pr-get-grid">
          <ol className="pr-get-list" role={narrow ? undefined : "tablist"} aria-label="What you get" aria-orientation={narrow ? undefined : "vertical"}>
            {GET.map((g, n) => (
              <Fragment key={g.title}>
              {(n === 0 || GET[n - 1]!.group !== g.group) && (
                <li className="pr-get-group" role={narrow ? undefined : "presentation"}>
                  {g.group}
                </li>
              )}
              <li role={narrow ? undefined : "presentation"}>
                {/* phones show each part under its own button, so the list is plain buttons, not tabs */}
                <button
                  type="button"
                  role={narrow ? undefined : "tab"}
                  id={`get-tab-${n}`}
                  aria-selected={narrow ? undefined : n === i}
                  aria-expanded={narrow ? n === i : undefined}
                  aria-controls={narrow ? undefined : "get-panel"}
                  tabIndex={narrow || n === i ? 0 : -1}
                  onClick={() => pick(n)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    const m = (n + (e.key === "ArrowDown" ? 1 : GET.length - 1)) % GET.length;
                    pick(m);
                    document.getElementById(`get-tab-${m}`)?.focus();
                  }}
                >
                  <span className="pr-get-n">{n + 1}</span>
                  <span className="pr-get-t">{g.title}</span>
                  <StatusChip status={g.status} />
                </button>
                {narrow && n === i && (
                  <div className="pr-get-inline">
                    <MediaBox media={g.media} />
                    <p>{g.text}</p>
                  </div>
                )}
              </li>
              </Fragment>
            ))}
          </ol>
          <div className="pr-get-panel" id="get-panel" role={narrow ? undefined : "tabpanel"} aria-labelledby={narrow ? undefined : `get-tab-${i}`}>
            <TransitionPanel active={i}>
              {GET.map((g) => (
                <div key={g.title} className="pr-get-swap">
                  <MediaBox media={g.media} />
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                  <StatusChip status={g.status} />
                </div>
              ))}
            </TransitionPanel>
          </div>
        </div>
      </div>
    </section>
  );
}

const BIG = new Set([0, 6, 7]);

/** 2 · Bento: every part at once on a grid, the three biggest with their recording or picture, each rising out of a blur as you reach it. */
export function GetBento() {
  return (
    <section className="pr-sec pr-get" id="get" aria-labelledby="get-title">
      <div className="wrap">
        <Head />
        <ul className="pr-bento">
          {GET.map((g, n) => (
            <BlurFade key={g.title} as="li" className={BIG.has(n) ? "pr-bento-cell is-big" : "pr-bento-cell"} delay={(n % 3) * 0.06}>
              {(n === 0 || GET[n - 1]!.group !== g.group) && <p className="pr-bento-group">{g.group}</p>}
              {BIG.has(n) && <MediaBox media={g.media} />}
              <div className="pr-bento-text">
                <StatusChip status={g.status} />
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </div>
            </BlurFade>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 3 · Sticky: the parts scroll past one by one while the picture beside them stays put and changes to the part you are reading. */
export function GetSticky() {
  return (
    <section className="pr-sec pr-get" id="get" aria-labelledby="get-title">
      <div className="wrap">
        <Head />
        <StickyScroll
          items={GET}
          media={(n) => <MediaBox media={GET[n]!.media} />}
          renderItem={(n) => (
            <>
              <p className="pr-sticky-n">
                <span>{GET[n]!.group}</span> <StatusChip status={GET[n]!.status} />
              </p>
              <h3>{GET[n]!.title}</h3>
              <p>{GET[n]!.text}</p>
            </>
          )}
        />
      </div>
    </section>
  );
}
