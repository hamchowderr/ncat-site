import { asMarkdown } from "fumadocs-core/server";
import Link from "next/link";

/** The line every docs page uses for setup help. Help is by email; the address is in the buyer's purchase email, never on the site. */
export const HELP_LINE = "Every buyer gets help setting up and making sure everything runs. Your purchase email includes the address to write to.";

/** The closing part of every docs page: where to get help, and the way back to the docs. */
export function DocHelp() {
  // as Markdown for AI (llms.txt, Copy Markdown) the links are plain <a>, which become Markdown links
  const A = asMarkdown() ? "a" : Link;
  return (
    <>
      <h2>Help</h2>
      <p>
        {HELP_LINE} See <A href="/docs/help">Getting help</A>.
      </p>
      <p>
        <A href="/docs">All docs</A>
      </p>
    </>
  );
}
