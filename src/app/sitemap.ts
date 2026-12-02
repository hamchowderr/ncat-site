import type { MetadataRoute } from "next";
import { DOC_PATHS } from "@/lib/docs";
import { siteUrl } from "@/lib/site";
import { CASES } from "@/components/sections/use-case-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/features", "/how-it-works", "/ai-apps", "/install", "/pricing", "/beta", "/about", "/use-cases", "/academy", ...CASES.map((c) => `/use-cases/${c.id}`), ...DOC_PATHS, "/talks/summit", "/talks/kinn", "/support", "/privacy", "/terms", "/licence"].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly", priority: path ? 0.8 : 1 }));
}
