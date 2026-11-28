import Link from "next/link";

/** The line every docs page uses for setup help. Help is by email; the address is in the buyer's purchase email, never on the site. */
export const HELP_LINE = "Every buyer gets help setting up and making sure everything runs. Your purchase email includes the address to write to.";

/** The closing part of every docs page: where to get help, and the way back to the docs. */
export function DocHelp() {
  return (
    <>
      <h2>Help</h2>
      <p>
        {HELP_LINE} See <Link href="/docs/help">Getting help</Link>.
      </p>
      <p>
        <Link href="/docs">All docs</Link>
      </p>
    </>
  );
}
