"use client";

import { useEffect } from "react";

/**
 * Gets people to the right place on the beta page.
 * - Arriving on /beta#early (the app's closed-beta sign-up screen and every Join the beta link send people
 *   there) lands on the form. The browser's own jump happens before the page above has its final height,
 *   so it can stop short; this jumps again once the page has settled.
 * - In-page links (Apply, See the roadmap) glide there. The scroll effects above change the page while it
 *   moves, which can stop the browser's glide part way, so it finishes the trip when the glide ends.
 */
export function BetaLanding() {
  useEffect(() => {
    const land = (id: string, smooth: boolean) => {
      const el = document.getElementById(id);
      if (!el) return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "start", behavior: smooth && !reduce ? "smooth" : "instant" });
      if (!smooth || reduce) return;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        window.removeEventListener("scrollend", finish);
        if (Math.abs(el.getBoundingClientRect().top) > 120) el.scrollIntoView({ block: "start", behavior: "instant" });
      };
      window.addEventListener("scrollend", finish);
      window.setTimeout(finish, 2500);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      const id = a?.getAttribute("href")?.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      land(id, true);
    };
    document.addEventListener("click", onClick);

    let onLoad: (() => void) | undefined;
    if (location.hash === "#early") {
      onLoad = () => {
        land("early", false);
        // the sideways steps and recordings settle their height just after load; land again once they have
        window.setTimeout(() => land("early", false), 400);
      };
      if (document.readyState === "complete") onLoad();
      else window.addEventListener("load", onLoad, { once: true });
    }
    return () => {
      document.removeEventListener("click", onClick);
      if (onLoad) window.removeEventListener("load", onLoad);
    };
  }, []);
  return null;
}
