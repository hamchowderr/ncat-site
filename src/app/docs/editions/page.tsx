import Link from "next/link";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { APP_URL } from "@/lib/contact";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Choose how to use takewon",
  "Hosted or your own copy, and which edition: the free Community edition or a copy with the paid licence key.",
  "/docs/editions",
);

const EDITIONS: [string, string, string][] = [
  ["Price", "Free", "One-time purchase"],
  ["Licence key", "None", "The paid licence key"],
  ["Every editing step, automations, webhooks and the agent", "Yes", "Yes"],
  ["Use from AI apps", "Yes", "Yes"],
  ["An approval step before a run goes on", "Yes", "Yes"],
  ["People per team", "One", "As many as you like"],
  ["More than one team", "No", "Yes"],
  ["Asking named teammates to approve, with a time limit", "No", "Yes"],
  ["Client review", "No", "Yes"],
];

/** Laid out like n8n's "Choose how to use n8n" and "Compare editions" docs (Chowderr, 2026-12-01). Facts from the app's docs/paid-code.md and the terms. */
export default function EditionsPage() {
  return (
    <DocPage
      title="Choose how to use takewon"
      updated={DOCS_UPDATED}
      lead={
        <>
          Two choices: whether we run takewon for you or you run your own copy, and, for your own copy, whether you add the paid licence key. Every copy
          runs the same code; the key only turns paid features on.
        </>
      }
    >
      <h2>Hosted or your own copy</h2>
      <ul>
        <li>
          <strong>Hosted.</strong> We run it for you at <a href={APP_URL}>app.takewon.com</a>, with nothing to install. It&apos;s what beta testers use
          today.
        </li>
        <li>
          <strong>Your own copy.</strong> Runs on your own computer, or on a server you own. You keep your files in your own storage and choose where
          everything runs. See <Link href="/docs/requirements">What you need</Link>.
        </li>
      </ul>

      <h2>Which edition</h2>
      <p>
        A copy without a key is the free Community edition. Buying takewon gets you the licence key, which turns on the team features. What each can do:
      </p>
      <table className="doc-table" aria-label="Community edition and the licence key compared">
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">Community edition</th>
            <th scope="col">With the licence key</th>
          </tr>
        </thead>
        <tbody>
          {EDITIONS.map(([what, free, paid]) => (
            <tr key={what}>
              <th scope="row">{what}</th>
              <td>{free}</td>
              <td>{paid}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>A free registration key is coming next. It will add automation folders and searching your run history to the Community edition.</p>
      <p>
        What the licence allows, in plain words: <Link href="/licence">Licence</Link>. Prices: <Link href="/pricing">Pricing</Link>.
      </p>
      <DocHelp />
    </DocPage>
  );
}
