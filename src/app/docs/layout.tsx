import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { CSSProperties, ReactNode } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { fontClasses, siteMetadata, siteViewport } from "@/lib/root";
import { source } from "@/lib/source";
import "./docs.css";

/**
 * Fumadocs' grid without its 1fr centring gutters, which on wide screens stretch the sidebar across the
 * left gutter. var(--fd-sidebar-col) keeps the sidebar's collapse working.
 */
const DOCS_GRID: CSSProperties = {
  gridTemplate: `"sidebar sidebar header toc toc"
"sidebar sidebar toc-popover toc toc"
"sidebar sidebar main toc toc" 1fr / 0 var(--fd-sidebar-col) minmax(0,1fr) var(--fd-toc-width) 0`,
};

function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <BrandMark size={22} /> takewon
    </span>
  );
}

export const metadata = siteMetadata;
export const viewport = siteViewport;

/** The docs as Fumadocs lays them out: its own nav, sidebar, search and page outline. Light theme only. Its own root layout:
 * moving between the docs and the site loads the page fresh, so neither one's styles reach the other. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <RootProvider
          theme={{ enabled: false, forcedTheme: "light" }}
          search={{ options: { api: "/api/search" } }}
        >
          <DocsLayout
            tree={source.getPageTree()}
            nav={{ title: <Logo />, url: "/" }}
            links={[
              { text: "Home", url: "/" },
              { text: "Pricing", url: "/pricing" },
              { text: "Join the Beta", url: "/beta" },
            ]}
            themeSwitch={{ enabled: false }}
            containerProps={{ style: DOCS_GRID }}
          >
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
