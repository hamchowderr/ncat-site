import Link from "next/link";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOC_GROUPS, DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "takewon docs",
  "Every takewon guide in one place: what you need, install on your own computer or a server, install with your AI agent, webhooks, AI apps, updates and help.",
  "/docs",
);

export default function DocsPage() {
  return (
    <DocPage
      title="takewon docs"
      updated={DOCS_UPDATED}
      lead={
        <>
          How to install, run and look after your own takewon. It runs on your own computer, or on a server you own; a server is optional. The machine
          running it must be on for automations to run.
        </>
      }
    >
      {DOC_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`docs-${group.id}`}>
          <h2 id={`docs-${group.id}`}>{group.title}</h2>
          <ul className="doc-list">
            {group.docs.map((doc) => (
              <li key={doc.path}>
                <Link href={doc.path}>{doc.title}</Link>
                <span>{doc.what}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <DocHelp />
    </DocPage>
  );
}
