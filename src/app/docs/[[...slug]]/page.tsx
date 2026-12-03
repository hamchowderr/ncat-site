import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsContainer } from "@/components/docs/DocsContainer";
import { getMDXComponents } from "@/components/mdx";
import { docMetadata, formatDate } from "@/components/DocPage";
import { source } from "@/lib/source";

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;
  return (
    <DocsPage toc={page.data.toc} slots={{ container: DocsContainer }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <p className="doc-updated text-sm text-fd-muted-foreground">
        Last updated <time dateTime={page.data.updated}>{formatDate(page.data.updated)}</time>
      </p>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  return docMetadata(page.data.title, page.data.metaDescription ?? page.data.description ?? "", page.url);
}
