import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TalkFrame } from "@/components/TalkFrame";
import { TALKS_LIST, talkById } from "@/lib/talks";

export function generateStaticParams() {
  return TALKS_LIST.map((t) => ({ talk: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ talk: string }> }): Promise<Metadata> {
  const t = talkById((await params).talk);
  if (!t) return {};
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/talks/${t.id}` },
    openGraph: { type: "article", siteName: "takewon", title: t.title, description: t.description, url: `/talks/${t.id}` },
  };
}

export default async function TalkPage({ params }: { params: Promise<{ talk: string }> }) {
  const t = talkById((await params).talk);
  if (!t) notFound();
  return (
    <section data-clip="Talk" className="talk" aria-labelledby="talk-title">
      <h1 id="talk-title" className="sr-only">
        {t.title}
      </h1>
      <TalkFrame id={t.id} title={`${t.title}, ${t.where}`} />
    </section>
  );
}
