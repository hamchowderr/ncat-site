import Link from "next/link";
import type { ReactNode } from "react";
import { MENU } from "@/components/menu";

/** The Product group of the header menu: each item has its own page. */
export const PRODUCT_ITEMS = MENU.find((g) => g.label === "Product")!.items;

function item(href: string) {
  return PRODUCT_ITEMS.find((i) => i.href === href)!;
}

/** The top of a product page: where it sits in the menu, its headline, one line, and the two next steps. */
export function ProductHero({ href, title, lede, second = { label: "See Pricing", href: "/pricing" } }: { href: string; title: ReactNode; lede: ReactNode; second?: { label: string; href: string } }) {
  const it = item(href);
  return (
    <section data-clip="Intro" className="uc-hero" aria-labelledby="pp-title">
      <div className="wrap">
        <p className="uc-eyebrow">
          <span className="uc-eyebrow-icon" aria-hidden="true" inert>
            {it.icon}
          </span>
          Product
          <span aria-hidden="true">/</span>
          {it.label}
        </p>
        <h1 id="pp-title">{title}</h1>
        <p className="uc-lede">{lede}</p>
        <div className="uc-ctas">
          <Link className="btn dark" href="#early">
            Join the Beta
          </Link>
          <Link className="btn" href={second.href}>
            {second.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Cards for the other product pages, at the foot of each one. */
export function ProductMore({ href }: { href: string }) {
  return (
    <section data-clip="More" className="uc-more" aria-labelledby="pp-more-title">
      <div className="wrap">
        <h2 id="pp-more-title">More about takewon</h2>
        <ul className="mm-grid pp-more-grid">
          {PRODUCT_ITEMS.filter((i) => i.href !== href).map((o) => (
            <li key={o.href}>
              <Link className="mm-card" href={o.href}>
                <span className="mm-icon" aria-hidden="true" inert>
                  {o.icon}
                </span>
                <span className="mm-name">{o.label}</span>
                <span className="mm-line">{o.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Metadata for a product page. */
export function productMetadata(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName: "takewon", title: `takewon: ${title}`, description, url: path },
    twitter: { card: "summary_large_image" as const, title: `takewon: ${title}`, description },
  };
}
