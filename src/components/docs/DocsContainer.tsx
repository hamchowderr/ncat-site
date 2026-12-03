"use client";

import type { ComponentProps } from "react";

/**
 * Fumadocs' page container with a <div> in place of its <main>: the site's root layout already wraps
 * every page in <main id="main">, and a page has one main landmark. Classes are Fumadocs' own.
 */
export function DocsContainer({ className, children, ...props }: ComponentProps<"article">) {
  return (
    <div className="grid [grid-area:main] justify-items-center" data-layout-main="">
      <article
        data-layout-content=""
        {...props}
        id="nd-page"
        className={`flex w-full max-w-[900px] min-w-0 flex-col gap-4 px-4 py-6 md:px-6 md:pt-8 xl:px-8 xl:pt-14 ${className ?? ""}`}
      >
        {children}
      </article>
    </div>
  );
}
