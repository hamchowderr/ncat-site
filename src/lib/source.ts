import { loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";

/** The buyer docs: one MDX file per page in content/docs, ordered and grouped by content/docs/meta.json. */
const docs = defineDocs({
  dir: "content/docs",
  docs: { schema: pageSchema.extend({ updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), metaDescription: z.string().optional() }) },
  meta: { schema: metaSchema },
});

export const source = loader({ baseUrl: "/docs", source: docs.toFumadocsSource() });
