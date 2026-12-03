import Link from "next/link";
import { DOC_GROUPS } from "@/lib/docs";

/** The docs home: every guide, grouped in the order a buyer meets them. */
export function DocIndex() {
  return (
    <>
      {DOC_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`docs-${group.id}`}>
          <h2 id={`docs-${group.id}`}>{group.title}</h2>
          <ul className="doc-list">
            {group.docs.map((doc) => (
              <li key={doc.path}>
                <Link href={doc.path}>{doc.title}</Link> <span>{doc.what}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
