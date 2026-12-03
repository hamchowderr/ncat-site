import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { fontClasses, siteMetadata, siteViewport } from "@/lib/root";

export const metadata: Metadata = { ...siteMetadata, title: "Page not found · takewon", robots: { index: false } };
export const viewport = siteViewport;

/** Any address that matches no page, on the site or in the docs: the site's own 404 in its chrome. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <SiteChrome>
          <section className="p-hero">
            <div className="wrap">
              <h1>That page isn’t here.</h1>
              <p className="hero-sub">It may have moved while the site is being built.</p>
              <Link className="btn primary" href="/">
                Back to the home page
              </Link>
            </div>
          </section>
        </SiteChrome>
      </body>
    </html>
  );
}
