import Link from "next/link";
import { DocPage, docMetadata } from "@/components/DocPage";
import { HELP_LINE } from "@/components/DocHelp";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Getting help",
  "Every takewon buyer gets help by email with setting up and making sure everything runs, on a computer or a server they own. Fixes for common problems.",
  "/docs/help",
);

const PROBLEMS: [string, string][] = [
  ["Sign up hangs on a spinner", "The backend's CONVEX_CLOUD_ORIGIN or CONVEX_SITE_ORIGIN is wrong or not a literal address. Fix it, restart the backend and set it up again."],
  ["“Invalid origin” at sign in", "The page's address is not SITE_URL or in TRUSTED_ORIGINS."],
  ["“Could not find public function”", "The dashboard is newer than the backend. Set up the backend again from the same version."],
  ["Pages time out on a busy computer", "Give the computer more processor cores, or cap the editing engine's share."],
  ["Uploads fail with a CORS error", "The dashboard's address is missing from the bucket's CORS rule, or ETag is not exposed."],
  ["Jobs stay Running", "The editing engine cannot reach the backend's web address. From the computer it runs on, check that the address answers."],
  ["The agent says it is not connected", "CONVEX_URL, CONVEX_SITE_URL or MASTRA_JWT_SECRET is missing, or different in one of the places it must match."],
];

export default function HelpPage() {
  return (
    <DocPage
      title="Getting help"
      updated={DOCS_UPDATED}
      lead={<>{HELP_LINE} That covers a computer or a server you own.</>}
    >
      <h2>Ask us</h2>
      <p>
        Help is by email. Write to the address in your purchase email, from the email address you bought with. Say whether takewon runs on your own
        computer or on a server, what you were doing, and what you see. Never send keys, tokens or your settings file.
      </p>
      <p>
        More on how support works is on the <Link href="/support">Support</Link> page.
      </p>

      <h2>Common problems</h2>
      <table className="doc-table" aria-label="Common problems">
        <thead>
          <tr>
            <th scope="col">What you see</th>
            <th scope="col">Why, and what to do</th>
          </tr>
        </thead>
        <tbody>
          {PROBLEMS.map(([what, fix]) => (
            <tr key={what}>
              <td>{what}</td>
              <td>{fix}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <Link href="/docs">All docs</Link>
      </p>
    </DocPage>
  );
}
