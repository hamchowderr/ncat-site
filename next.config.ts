import { withBotId } from "botid/next/config";
import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90] },
};

// Fumadocs: the docs under /docs are MDX files in content/docs (src/lib/source.ts).
const withMDX = createMDX();

// BotID: the invisible bot check on the early-access form (src/lib/guard.ts).
export default withBotId(withMDX(nextConfig));
