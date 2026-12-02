import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoursePlayer } from "@/components/Academy";
import { COURSES, courseById } from "@/lib/academy";

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ course: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }): Promise<Metadata> {
  const { course } = await params;
  const c = courseById(course);
  if (!c) return {};
  const title = `${c.code} ${c.title} · Academy`;
  const url = `/academy/${c.id}`;
  return {
    title,
    description: c.line,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "takewon", title, description: c.line, url },
  };
}

export default async function Page({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  const c = courseById(course);
  if (!c) notFound();
  return <CoursePlayer course={c} />;
}
