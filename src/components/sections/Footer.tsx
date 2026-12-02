import { CODE_URL, CONTACT_HREF, DISCORD_URL, TALKS } from "@/lib/contact";
import Link from "next/link";
import { siDiscord, siGithub } from "simple-icons";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandIcon } from "@/components/brand/Logo";
import { FooterWordmark } from "@/components/FooterWordmark";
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
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Licence", href: "/licence" },
      { label: "Report a vulnerability", href: `${CODE_URL}/security/advisories/new` },
    ],
  },
];

/** Only takewon's own places: its Discord and its code. No personal accounts (Chowderr, 2026-12-02). */
const SOCIAL = [
  { label: "Join the takewon Discord", href: DISCORD_URL, mark: <BrandIcon icon={siDiscord} /> },
  { label: "takewon on GitHub", href: CODE_URL, mark: <BrandIcon icon={siGithub} mono /> },
]

/**
 * The mark and motto on the left with product news on the right, four link columns under them,
 * a bottom line with the copyright and the Discord and GitHub icons, then the name set huge, rising into view. On a phone the news box comes right after the mark.
 */
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-about">
            <Link className="brand" href="/">
              <BrandMark /> takewon
            </Link>
            <p>Your content, social media ready.</p>
          </div>
          <NewsletterBox />
        </div>
        <div className="foot-cols">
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
        <div className="foot-bottom">
          <p className="foot-copy">
            © {new Date().getFullYear()} takewon
          </p>
          <ul className="foot-social" aria-label="Community">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label}>
                  {s.mark}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
