/**
 * The buyer docs. Every page is on this site; nothing links out to the code repository
 * (Chowderr, 2026-11-27; the code is source-available since 2026-11-29). Content is adapted in plain words from the app's own
 * guides (docs/self-hosting.md, docs/desktop-app.md, docs/webhooks.md, docs/install-with-ai.md).
 */

import meta from "../../content/docs/meta.json";

/** Every docs page's address, in the sidebar's order (content/docs/meta.json). */
export const DOC_PATHS: string[] = meta.pages
  .filter((p) => !p.startsWith("---"))
  .map((p) => (p === "index" ? "/docs" : `/docs/${p}`));

/** The computer minimum, from "What to start with" in the app's self hosting guide. */
export const MACHINE: { part: string; smallest: string; team: string }[] = [
  { part: "Processor", smallest: "4 cores", team: "8 cores" },
  { part: "Memory", smallest: "8 GB", team: "16 GB or more" },
  { part: "Disk", smallest: "60 GB SSD free", team: "100 GB SSD or more" },
];
