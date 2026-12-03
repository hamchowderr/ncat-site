import type { ReactNode } from "react";
import { Announce } from "@/components/sections/Announce";
import { Footer } from "@/components/sections/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { TimelineBar } from "@/components/TimelineBar";
import "@/app/tailwind.css";
import "@/app/globals.css";

/** The site's banner, header, footer and timeline around a page. The docs have their own layout. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Announce />
      <SiteHeader />
      <main id="main">{children}</main>
      <Footer />
      <TimelineBar />
    </>
  );
}
