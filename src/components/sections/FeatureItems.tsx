import type { ReactNode } from "react";
import { Item, ItemDescription, ItemIcon, ItemTitle } from "@/components/ui/item";

export type FeatureItem = { title: string; body: string; icon: ReactNode; extra?: ReactNode };

/**
 * A titled grid of open items (icon, title, words, no box), from Launch UI's Items block.
 * Open items keep text of different lengths from leaving empty box space beside or under it.
 */
export function FeatureItems({ id, label, title, items, clip }: { id: string; label?: string; title: string; items: FeatureItem[]; clip: string }) {
  return (
    <section data-clip={clip} aria-labelledby={`${id}-title`} className="py-[clamp(40px,6vw,80px)]">
      <div className="wrap">
        {label && <p className="fp-label">{label}</p>}
        <h2 id={`${id}-title`} className="text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
          {title}
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <li key={it.title}>
              <Item className="px-0 py-4">
                <ItemIcon className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">{it.icon}</ItemIcon>
                <ItemTitle className="font-display text-[1.05rem] leading-snug">{it.title}</ItemTitle>
                <ItemDescription className="max-w-none text-[15px] leading-relaxed text-pretty text-[var(--soft)]">
                  <p>{it.body}</p>
                  {it.extra}
                </ItemDescription>
              </Item>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
