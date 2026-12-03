import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

/** Search over the docs, for the search box in the docs sidebar. */
export const { GET } = createFromSource(source);
