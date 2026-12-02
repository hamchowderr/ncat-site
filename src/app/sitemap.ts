import type { MetadataRoute } from "next";
import { DOC_PATHS } from "@/lib/docs";
import { COURSES } from "@/lib/academy";
import { siteUrl } from "@/lib/site";
import { CASES } from "@/components/sections/use-case-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/beta", "/about", "/use-cases", "/academy", ...COURSES.map((c) => `/academy/${c.id}`), ...CASES.map((c) => `/use-cases/${c.id}`), ...DOC_PATHS, "/support", "/privacy", "/terms", "/licence"].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly", priority: path ? 0.8 : 1 }));
}
