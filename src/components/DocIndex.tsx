import { asMarkdown } from "fumadocs-core/server";
import Link from "next/link";
import { DOC_GROUPS } from "@/lib/docs";

/** The docs home: every guide, grouped in the order a buyer meets them. */
export function DocIndex() {
  // as Markdown for AI (llms.txt, Copy Markdown) the links are plain <a>, which become Markdown links
  const A = asMarkdown() ? "a" : Link;
  return (
    <>
      {DOC_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`docs-${group.id}`}>
          <h2 id={`docs-${group.id}`}>{group.title}</h2>
          <ul className="doc-list">
            {group.docs.map((doc) => (
              <li key={doc.path}>
                <A href={doc.path}>{doc.title}</A>: {doc.what}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
