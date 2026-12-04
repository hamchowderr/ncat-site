import { llms } from "fumadocs-core/source";
import { getMDXComponents } from "@/components/mdx";
import { source } from "@/lib/source";
import { siteUrl } from "@/lib/site";

/**
 * The docs for AI apps and agents, as Fumadocs serves them: /llms.txt (an index), /llms-full.txt (every page)
 * and /docs/<page>.md (one page). The docs' own blocks render as Markdown (asMarkdown in each component).
 */
export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const withBlocks = source.getPage(page.slugs, { props: { components: getMDXComponents() } }) ?? page;
    return `# ${page.data.title} (${siteUrl}${page.url})\n\n${page.data.description ?? ""}\n\n${await withBlocks.data.getText("processed")}`;
  },
});

/** The Markdown address of a docs page: /docs.md for the index, /docs/self-hosting/install.md for a guide. */
export const markdownUrl = (url: string) => `${url}.md`;
