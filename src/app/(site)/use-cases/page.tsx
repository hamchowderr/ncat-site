import type { Metadata } from "next";
import { UseCaseHub } from "@/components/sections/UseCasePage";

const description = "What takewon makes from one recording for creators, editing agencies, podcast teams, music video teams, coaches, webinars and people editing with AI.";

export const metadata: Metadata = {
  title: "Use Cases",
  description,
  alternates: { canonical: "/use-cases" },
  openGraph: { type: "website", siteName: "takewon", title: "takewon use cases", description, url: "/use-cases" },
};

export default function UseCasesPage() {
  return <UseCaseHub />;
}
