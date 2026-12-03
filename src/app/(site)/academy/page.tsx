import type { Metadata } from "next";
import { AcademySoon } from "@/components/Academy";
import { EarlyAccess } from "@/components/sections/EarlyAccess";

const description = "Step-by-step lessons on using takewon are coming soon.";

export const metadata: Metadata = {
  title: "Academy",
  description,
  alternates: { canonical: "/academy" },
  openGraph: { type: "website", siteName: "takewon", title: "takewon Academy", description, url: "/academy" },
};

export default function AcademyPage() {
  return (
    <>
      <AcademySoon />
      <EarlyAccess />
    </>
  );
}
