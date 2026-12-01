"use client";

import { useEffect, useState, type ComponentType } from "react";
import { AgentFolder, AgentHarness, AgentPanel } from "./Agent";
import { CalcBars, CalcSeats, CalcYears } from "./Calc";
import { ClipsDeck, ClipsScroll, ClipsStack } from "./Clips";
import { CompareGrouped, CompareSwitch, CompareTable } from "./Compare";
import { CloseForm, CloseRecap, FaqAccordion, FaqSplit } from "./FaqClose";
import { HeroNumber, HeroSplit, HeroStage } from "./Hero";
import { PlansCards, PlansLadder, PlansTabs } from "./Plans";
import { GetBento, GetPanel, GetSticky } from "./WhatYouGet";
import { RoadBoard, RoadTimeline, RoadUnfold } from "./Roadmap";

type Variant = { name: string; source: string; C: ComponentType };
export type LabPart = { id: string; title: string; pick: number; variants: Variant[] };

/** Every section of the page with its variants. `pick` is the one the real /pricing uses (0-based). */
export const LAB: LabPart[] = [
  {
    id: "hero",
    title: "Hero",
    pick: 0,
    variants: [
      { name: "Price stage", source: "Motion Primitives Text Effect, Sliding Number; Magic UI Blur Fade, Border Beam", C: HeroStage },
      { name: "Copy and the real run", source: "Motion Primitives Text Effect; Magic UI Border Beam; the site’s live-run recording", C: HeroSplit },
      { name: "The number", source: "Magic UI Number Ticker, Word Rotate; Motion Primitives Sliding Number", C: HeroNumber },
    ],
  },
  {
    id: "plans",
    title: "Plans and free options",
    pick: 0,
    variants: [
      { name: "Two cards", source: "Magic UI Magic Card, Blur Fade; Motion Primitives Animated Group; React Bits Spotlight Card", C: PlansCards },
      { name: "Tabs", source: "Cult UI Direction Aware Tabs; Motion Primitives Animated Group", C: PlansTabs },
      { name: "Ladder", source: "Magic UI Border Beam, Blur Fade; React Bits Spotlight Card", C: PlansLadder },
    ],
  },
  {
    id: "clips",
    title: "One recording in",
    pick: 0,
    variants: [
      { name: "Stack", source: "Board direction C, ported; Motion Primitives Text Effect; motion springs; the LA Tech Week clips", C: ClipsStack },
      { name: "Deck", source: "Aceternity Card Stack; Motion Primitives Text Effect; the LA Tech Week clips", C: ClipsDeck },
      { name: "Scroll scene", source: "The site’s SplitScene, as on the home page", C: ClipsScroll },
    ],
  },
  {
    id: "agent",
    title: "Your own agent",
    pick: 0,
    variants: [
      { name: "Harness", source: "Magic UI Animated Beam (as SVG); Motion Primitives Text Effect, Animated Group", C: AgentHarness },
      { name: "Skills folder", source: "Motion Primitives Animated Group, Text Effect", C: AgentFolder },
      { name: "Control panel", source: "Illustration of Settings, Agent; Magic UI Blur Fade", C: AgentPanel },
    ],
  },
  {
    id: "calc",
    title: "People editing vs takewon",
    pick: 0,
    variants: [
      { name: "Bars", source: "Board direction B, ported; Origin UI slider with reference labels; Magic UI Number Ticker", C: CalcBars },
      { name: "Seats", source: "Origin UI slider; motion layout animation; Magic UI Number Ticker", C: CalcSeats },
      { name: "Years", source: "Origin UI slider; motion path drawing; Magic UI Number Ticker", C: CalcYears },
    ],
  },
  {
    id: "get",
    title: "What you get",
    pick: 0,
    variants: [
      { name: "List and panel", source: "Board direction B, ported; Motion Primitives Transition Panel", C: GetPanel },
      { name: "Bento", source: "Magic UI Bento Grid, Blur Fade", C: GetBento },
      { name: "Sticky", source: "Aceternity Sticky Scroll Reveal", C: GetSticky },
    ],
  },
  {
    id: "roadmap",
    title: "Roadmap",
    pick: 0,
    variants: [
      { name: "Timeline", source: "Aceternity UI Timeline; Magic UI Blur Fade", C: RoadTimeline },
      { name: "Board", source: "Magic UI Blur Fade; Now, Next and Later lanes", C: RoadBoard },
      { name: "Unfold", source: "Motion Primitives Disclosure; motion layout", C: RoadUnfold },
    ],
  },
  {
    id: "compare",
    title: "Comparison",
    pick: 0,
    variants: [
      { name: "Table", source: "The live table; CSS clip-path wash and row stagger", C: CompareTable },
      { name: "Switch", source: "Origin UI Switch; Kokonut UI Card Flip", C: CompareSwitch },
      { name: "Grouped", source: "Magic UI Blur Fade", C: CompareGrouped },
    ],
  },
  {
    id: "faq",
    title: "Questions",
    pick: 0,
    variants: [
      { name: "Accordion", source: "The site’s FAQ list; motion height animation", C: FaqAccordion },
      { name: "Split", source: "Motion Primitives Transition Panel", C: FaqSplit },
    ],
  },
  {
    id: "close",
    title: "Beta form",
    pick: 0,
    variants: [
      { name: "Form as it is", source: "The site’s EarlyAccess section", C: CloseForm },
      { name: "Price recap, then form", source: "Magic UI Border Beam; Motion Primitives Sliding Number; EarlyAccess", C: CloseRecap },
    ],
  },
];

/** The recommended page: each section's picked variant, in order, leaving out any named in `skip`. */
export function PricingSections({ skip = [] }: { skip?: string[] }) {
  return (
    <>
      {LAB.filter((p) => !skip.includes(p.id)).map((p) => {
        const C = p.variants[p.pick]!.C;
        return <C key={p.id} />;
      })}
    </>
  );
}

const read = () => {
  const out: Record<string, number> = {};
  try {
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (LAB.some((p) => p.id === k)) out[k] = Math.max(0, Number(v) - 1);
    });
  } catch {}
  return out;
};

/** /pricing/lab: every section with a small switcher for its variants. The choice is kept in the address, so a link shows the same mix. */
export function PricingLab() {
  const [chosen, setChosen] = useState<Record<string, number>>({});
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChosen(read());
  }, []);
  const set = (id: string, n: number) => {
    const next = { ...chosen, [id]: n };
    setChosen(next);
    try {
      const q = new URLSearchParams(window.location.search);
      q.set(id, String(n + 1));
      window.history.replaceState(null, "", `?${q.toString()}${window.location.hash}`);
    } catch {}
  };
  return (
    <div className="pr-lab">
      <div className="wrap pr-lab-note">
        <p>
          Review page, not linked from the site. Each section has its variants; the switcher sits at the top of its section. <a href="/pricing">The recommended mix is /pricing</a>.
        </p>
      </div>
      {LAB.map((p) => {
        const n = chosen[p.id] ?? p.pick;
        const v = p.variants[Math.min(n, p.variants.length - 1)]!;
        return (
          <div key={p.id} className="pr-lab-part" data-part={p.id}>
            <div className="pr-lab-bar" role="group" aria-label={`${p.title} variants`}>
              <span className="pr-lab-name">{p.title}</span>
              {p.variants.map((x, i) => (
                <button key={x.name} type="button" aria-pressed={i === n} onClick={() => set(p.id, i)} title={x.source}>
                  {i + 1}
                  <span className="pr-lab-vname">{x.name}</span>
                </button>
              ))}
              {n === p.pick && <span className="pr-lab-pick">On /pricing</span>}
            </div>
            <p className="pr-lab-src">
              {n + 1} · {v.name}: {v.source}
            </p>
            <v.C key={`${p.id}-${n}`} />
          </div>
        );
      })}
    </div>
  );
}
