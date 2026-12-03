import { findNeighbour } from "fumadocs-core/page-tree";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import { docMetadata, formatDate } from "@/components/DocPage";
import { markdownUrl } from "@/lib/llms";
import { source } from "@/lib/source";

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;
  // Previous and next show the page names only: their descriptions differ in length, which left one
  // card of the pair half empty.
  const { previous, next } = findNeighbour(source.pageTree, page.url);
  const bare = (item?: { name: React.ReactNode; url: string }) => item && { name: item.name, url: item.url, description: item === previous ? "Previous" : "Next" };
  return (
    <DocsPage toc={page.data.toc} footer={{ items: { previous: bare(previous), next: bare(next) } }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <p className="doc-updated text-sm text-fd-muted-foreground">
        Last updated <time dateTime={page.data.updated}>{formatDate(page.data.updated)}</time>
      </p>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      {/* Copy the page as Markdown, or open it in an AI chat: Fumadocs' page actions */}
      <div className="flex flex-row flex-wrap items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl(page.url)} />
        <ViewOptionsPopover markdownUrl={markdownUrl(page.url)} />
      </div>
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
