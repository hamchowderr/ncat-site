import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, CASE_LINES } from "@/components/sections/use-case-data";
import { UseCasePage, caseById } from "@/components/sections/UseCasePage";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = caseById(id);
  if (!c) return {};
  const description = `${CASE_LINES[c.id]}. ${c.body}`;
  const url = `/use-cases/${c.id}`;
  return {
    title: `takewon for ${c.tab}`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "takewon", title: `takewon for ${c.tab}`, description, url },
    twitter: { card: "summary_large_image", title: `takewon for ${c.tab}`, description },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!caseById(id)) notFound();
  return <UseCasePage id={id} />;
}
