import { notFound } from "next/navigation";
import { docsLlms } from "@/lib/llms";

export const revalidate = false;

/** Serves Fumadocs' files for AI. next.config.ts rewrites /llms.txt, /llms-full.txt and /docs/<page>.md here. */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const res = await docsLlms.serve(`/${path.join("/")}`);
  if (!res) notFound();
  return res;
}

export async function generateStaticParams() {
  return (await docsLlms.files()).map((file) => ({ path: file.split("/").filter(Boolean) }));
}
