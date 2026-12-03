"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { MENU, MENU_LINKS, type MenuItem } from "@/components/menu";
import { trialUrl } from "@/lib/trial";

const TRIAL = trialUrl();

function ItemLink({ item, onPick, children, className }: { item: MenuItem; onPick: () => void; children: ReactNode; className: string }) {
  return item.href.startsWith("/") ? (
    <Link className={className} href={item.href} onClick={onPick}>
      {children}
    </Link>
  ) : (
    <a className={className} href={item.href} onClick={onPick}>
      {children}
    </a>
  );
}

/**
 * The site header. On a computer, Product, Use cases and Resources open a panel of cards under the bar
 * (hover with a mouse, or click, Enter and Space); Escape or a click elsewhere closes it. On a phone the
 * menu button opens every group as its own section, each one opening in place.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<number | null>(null);
  const [section, setSection] = useState<number | null>(null);
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    setPanel(null);
    setOpen(false);
  };

  useEffect(() => {
    if (panel === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      triggers.current[panel]?.focus();
      setPanel(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [panel]);

  const g = panel === null ? null : MENU[panel];

  return (
    <header
      ref={header}
      className={`nav${open ? " open" : ""}${panel !== null ? " has-panel" : ""}`}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setPanel(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPanel(null);
      }}
    >
      <div className="wrap nav-in">
        <Link className="brand" href="/" onClick={close}>
          <BrandMark /> takewon
        </Link>
        <nav className="nav-links" aria-label="Main">
          <ul>
            {MENU.map((m, i) => (
              <li key={m.label}>
                <button
                  ref={(el) => {
                    triggers.current[i] = el;
                  }}
                  type="button"
                  className="nav-trigger"
                  aria-expanded={panel === i}
                  aria-controls="nav-panel"
                  onClick={() => setPanel(panel === i ? null : i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setPanel(i);
                  }}
                >
                  {m.label}
                  <ChevronDown size={15} aria-hidden="true" />
                </button>
              </li>
            ))}
            {MENU_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={l.href === pathname ? "page" : undefined} onClick={close} onPointerEnter={() => setPanel(null)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-r">
          {TRIAL ? (
            <a className="btn dark sm" href={TRIAL}>
              Start free trial
            </a>
          ) : (
            <Link className="btn dark sm" href="#early" onClick={close}>
              Join the Beta
            </Link>
          )}
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="mnav" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <div className="nav-panel" id="nav-panel" hidden={!g}>
        {g && (
          <div className="wrap">
            <ul className={`mm-grid n-${g.items.length}`} aria-label={g.label}>
              {g.items.map((it) => (
                <li key={it.label}>
                  <ItemLink item={it} onPick={close} className="mm-card">
                    <span className="mm-icon" aria-hidden="true" inert>
                      {it.icon}
                    </span>
                    <span className="mm-name">{it.label}</span>
                    <span className="mm-line">{it.line}</span>
                  </ItemLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <nav className="mnav" id="mnav" aria-label="Menu" hidden={!open}>
        {MENU.map((m, i) => (
          <div className="mnav-group" key={m.label}>
            <button type="button" className="mnav-trigger" aria-expanded={section === i} aria-controls={`mnav-${i}`} onClick={() => setSection(section === i ? null : i)}>
              {m.label}
              <ChevronDown size={18} aria-hidden="true" />
            </button>
            <ul id={`mnav-${i}`} hidden={section !== i}>
              {m.items.map((it) => (
                <li key={it.label}>
                  <ItemLink item={it} onPick={close} className="mnav-item">
                    <span className="mm-icon" aria-hidden="true" inert>
                      {it.icon}
                    </span>
                    <span>
                      <span className="mm-name">{it.label}</span>
                      <span className="mm-line">{it.line}</span>
                    </span>
                  </ItemLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {MENU_LINKS.map((l) => (
          <Link key={l.href} className="mnav-link" href={l.href} aria-current={l.href === pathname ? "page" : undefined} onClick={close}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
