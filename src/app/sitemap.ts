import type { MetadataRoute } from "next";
import { DOC_PATHS } from "@/lib/docs";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/beta", "/about", ...DOC_PATHS, "/support", "/privacy", "/terms", "/licence"].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly", priority: path ? 0.8 : 1 }));
}
