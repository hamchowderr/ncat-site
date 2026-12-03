"use client";

import { useState } from "react";
import { FeatureVideo } from "@/components/FeatureVideo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type PartItem = { video: string; title: string; body: string; alt: string };

/**
 * One part of a product page, laid out like n8n's Build, Run and Govern parts: a list of what it
 * does on the left (shadcn Accordion, one item always open), and the screen recording of the one
 * picked on the right. On a phone the recording opens under the item picked instead.
 */
export function FeaturePart({ id, label, title, lede, items, tone }: { id: string; label: string; title: string; lede: string; items: PartItem[]; tone: string }) {
  const [active, setActive] = useState(items[0]!.video);
  const current = items.find((i) => i.video === active) ?? items[0]!;
  return (
    <section data-clip={label} id={id} aria-labelledby={`${id}-title`} className="fp py-[clamp(48px,7vw,96px)]" style={{ "--tone": tone } as React.CSSProperties}>
      <div className="wrap grid grid-cols-1 items-start gap-[clamp(24px,4vw,56px)] min-[861px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="fp-label">{label}</p>
          <h2 id={`${id}-title`} className="text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
            {title}
          </h2>
          <p className="mt-3 text-[var(--soft)]">{lede}</p>
          <Accordion type="single" value={active} onValueChange={(v) => v && setActive(v)} className="fp-list mt-6">
            {items.map((it) => (
              <AccordionItem key={it.video} value={it.video} className="border-border">
                <AccordionTrigger className="cursor-pointer py-4 font-display text-[1.05rem] font-semibold text-[var(--soft)] hover:no-underline data-[state=open]:text-foreground">
                  {it.title}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] text-[var(--soft)]">
                  <p>{it.body}</p>
                  <div className="fp-phone-stage mt-3.5 rounded-[18px] bg-[var(--tone)] p-2.5 min-[861px]:hidden">
                    <FeatureVideo name={it.video} label={it.alt} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="fp-stage sticky top-24 hidden rounded-[28px] bg-[var(--tone)] p-[clamp(14px,2.2vw,28px)] min-[861px]:block">
          <FeatureVideo key={current.video} name={current.video} label={current.alt} />
        </div>
      </div>
    </section>
  );
}
