import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { CSSProperties, ReactNode } from "react";
import { source } from "@/lib/source";
import "./docs.css";

/** The site's sticky header (.nav-in in globals.css). Fumadocs' sticky sidebar and outline sit under it. */
const SITE_HEADER = 68;

/**
 * Fumadocs' grid without its 1fr centring gutters, which on wide screens stretch the sidebar across the
 * left gutter. var(--fd-sidebar-col) keeps the sidebar's collapse working.
 */
const DOCS_GRID = {
  gridTemplate: `"sidebar sidebar header toc toc"
"sidebar sidebar toc-popover toc toc"
"sidebar sidebar main toc toc" 1fr / 0 var(--fd-sidebar-col) minmax(0,1fr) var(--fd-toc-width) 0`,
  "--fd-banner-height": `${SITE_HEADER}px`,
  "--fd-docs-height": `calc(100dvh - ${SITE_HEADER}px)`,
} as CSSProperties;

/**
 * The docs: Fumadocs' sidebar, search and page outline, under the site's own header and above its footer
 * so the docs look like the rest of takewon.com. Fumadocs' own top bar is off. No dark mode on the site.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }} search={{ options: { api: "/api/search" } }}>
      <DocsLayout
        tree={source.getPageTree()}
        nav={{ enabled: false, title: "Docs", url: "/docs" }}
        themeSwitch={{ enabled: false }}
        containerProps={{ className: "takewon-docs", style: DOCS_GRID }}
      >
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
