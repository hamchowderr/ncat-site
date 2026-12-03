import type { ReactNode } from "react";
import { ItemDescription, ItemIcon, ItemTitle } from "@/components/ui/item";

export type FeatureItem = { title: string; body: string; icon: ReactNode; extra?: ReactNode };

/**
 * A titled grid of open items (icon, title, words, no box), from Launch UI's Items block.
 * Open items keep text of different lengths from leaving empty box space beside or under it.
 */
const COLS = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" } as const;

export function FeatureItems({ id, label, title, items, clip, tone, cols = 4 }: { id: string; label?: string; title: string; items: FeatureItem[]; clip: string; tone?: string; cols?: keyof typeof COLS }) {
  return (
    <section data-clip={clip} id={id} aria-labelledby={`${id}-title`} className="py-[clamp(40px,6vw,80px)]" style={tone ? { background: tone } : undefined}>
      <div className="wrap">
        {label && <p className="fp-label">{label}</p>}
        <h2 id={`${id}-title`} className="text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
          {title}
        </h2>
        {/* Each item is a subgrid of four rows (icon, title, words, extras), so titles, words and the
            logo rows under them line up across a row however long each item's words are. */}
        <ul className={`mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 ${COLS[cols]}`}>
          {items.map((it) => (
            <li key={it.title} className="row-span-4 grid grid-rows-subgrid pt-4 pb-6" data-feature-item>
              <ItemIcon className={`flex size-10 items-center justify-center rounded-xl text-accent-foreground ${tone ? "bg-white" : "bg-accent"}`}>{it.icon}</ItemIcon>
              <ItemTitle className="self-end font-display text-[1.05rem] leading-snug">{it.title}</ItemTitle>
              <ItemDescription className="max-w-none text-[15px] leading-relaxed text-pretty text-[var(--soft)]">
                <p>{it.body}</p>
              </ItemDescription>
              {it.extra && <div data-feature-extra className="flex min-h-8 items-center">{it.extra}</div>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
