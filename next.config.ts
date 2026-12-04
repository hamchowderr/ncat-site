import { withBotId } from "botid/next/config";
import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  // The site pages and the docs have their own root layouts, so one 404 page answers for both.
  experimental: { globalNotFound: true },
  // The docs for AI apps and agents (src/lib/llms.ts): each page as Markdown, and the llms.txt files
  // The self-hosting guides moved under /docs/self-hosting when the docs split into two sections.
  async redirects() {
    return ["requirements", "install", "install-server", "install-with-ai", "updating", "uninstall", "help"].flatMap((page) => [
      { source: `/docs/${page}`, destination: `/docs/self-hosting/${page}`, permanent: true },
      { source: `/docs/${page}.md`, destination: `/docs/self-hosting/${page}.md`, permanent: true },
    ]);
  },
  async rewrites() {
    return [
      { source: "/llms.txt", destination: "/llms.mdx/llms.txt" },
      { source: "/llms-full.txt", destination: "/llms.mdx/llms-full.txt" },
      { source: "/docs.md", destination: "/llms.mdx/docs.md" },
      { source: "/docs/:path*.md", destination: "/llms.mdx/docs/:path*.md" },
    ];
  },
};

// Fumadocs: the docs under /docs are MDX files in content/docs (src/lib/source.ts).
const withMDX = createMDX();

// BotID: the invisible bot check on the early-access form (src/lib/guard.ts).
export default withBotId(withMDX(nextConfig));
