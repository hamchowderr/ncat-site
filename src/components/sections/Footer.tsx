import { CODE_URL, CONTACT_HREF, DISCORD_URL, TALKS } from "@/lib/contact";
import Link from "next/link";
import { siDiscord, siInstagram, siX } from "simple-icons";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { NewsletterBox } from "@/components/NewsletterBox";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Beta", href: "/beta" },
      { label: "Questions", href: "/#faq" },
      { label: "Docs", href: "/docs" },
      { label: "Use from AI apps", href: "/docs/ai-apps" },
      { label: "Code on GitHub", href: CODE_URL },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Claude Code Creators Summit Talk", href: TALKS.summit },
      { label: "The KINN Talk", href: TALKS.kinn },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Support", href: "/support" },
      { label: "Discord community", href: DISCORD_URL },
      { label: "Contact", href: CONTACT_HREF },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Licence", href: "/licence" },
      { label: "Report a vulnerability", href: `${CODE_URL}/security/advisories/new` },
    ],
  },
];

const SOCIAL = [
  { label: "Join the takewon Discord", href: DISCORD_URL, mark: <BrandIcon icon={siDiscord} /> },
  { label: "Instagram", href: "https://www.instagram.com/hamchowderr", mark: <BrandIcon icon={siInstagram} /> },
  { label: "X", href: "https://x.com/hamchowderr", mark: <BrandIcon icon={siX} /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tylanmiller", mark: <FileLogo name="linkedin" size={18} /> },
];

/** A light footer in the manner of Linear's: the mark and a line on the left, short link columns on the right, nothing underneath. */
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <div className="foot-about">
          <Link className="brand" href="/">
            <BrandMark /> takewon
          </Link>
          <p>Your content, social media ready.</p>
          <ul className="foot-social" aria-label="Follow">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label}>
                  {s.mark}
                </a>
              </li>
            ))}
          </ul>
          <NewsletterBox />
        </div>
        {COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>{l.href.startsWith("/") ? <Link href={l.href}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
