import type { Metadata } from "next";
import { AcademyHub } from "@/components/Academy";
import { EarlyAccess } from "@/components/sections/EarlyAccess";

const description = "Short video lessons on how takewon works, from your first upload to a team running automations for clients.";

export const metadata: Metadata = {
  title: "Academy",
  description,
  alternates: { canonical: "/academy" },
  openGraph: { type: "website", siteName: "takewon", title: "takewon Academy", description, url: "/academy" },
};

export default function AcademyPage() {
  return (
    <>
      <AcademyHub />
      <EarlyAccess />
    </>
  );
}
