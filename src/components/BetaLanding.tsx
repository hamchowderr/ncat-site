"use client";

import { useEffect } from "react";

/**
 * Arriving on /beta#early (the app's closed-beta sign-up screen and every Join the beta link
 * send people there) lands on the form. The browser's own jump happens before the page above
 * has its final height, so it can stop short; this jumps again once the page has settled.
 */
export function BetaLanding() {
  useEffect(() => {
    if (location.hash !== "#early") return;
    const go = () => document.getElementById("early")?.scrollIntoView({ block: "start" });
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);
  return null;
}
