import { loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";

/** The buyer docs: one MDX file per page in content/docs, ordered and grouped by content/docs/meta.json. */
const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema.extend({ updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), metaDescription: z.string().optional() }),
    // Search reads headings, text and tables only. The docs' blocks (<WebhookCallCode /> and the rest) are
    // self-closing, so indexing them would only put their names in the results.
    // the page as Markdown for AI apps and agents (src/lib/llms.ts)
    postprocess: { includeProcessedMarkdown: true },
    mdxOptions: applyMdxPreset({ remarkStructureOptions: { types: ["heading", "paragraph", "blockquote", "table"] } }),
  },
  meta: { schema: metaSchema },
});

export const source = loader({ baseUrl: "/docs", source: docs.toFumadocsSource() });
