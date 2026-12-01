import { CODE_URL, CONTACT_EMAIL, CONTACT_HREF, LICENCE_UPDATED } from "@/lib/contact";
import Link from "next/link";
import { DocPage, docMetadata } from "@/components/DocPage";

export const metadata = docMetadata(
  "Licence",
  "takewon's code is available on GitHub. The core is free to use under the Sustainable Use License; paid features need a licence key.",
  "/licence",
);

/** Summary of the licences. Facts come from the app repo's LICENSE, LICENSE_PAID.md and docs/licensing.md. */
export default function LicencePage() {
  return (
    <DocPage
      title="Licence"
      updated={LICENCE_UPDATED}
      lead={
        <>
          takewon&apos;s code is available on <a href={CODE_URL}>GitHub</a>. This page summarises the licences. If anything here differs from the
          licence files in the code, the licence files apply.
        </>
      }
    >
      <h2 data-clip="Licences">Which licences apply?</h2>
      <ul>
        <li>
          <strong>Sustainable Use License 1.0</strong> covers the core.
        </li>
        <li>
          <strong>Takewon License</strong> covers the paid features: files and folders marked <code>.paid</code>. Using them requires a licence key or
          a hosted plan.
        </li>
      </ul>

      <h2 data-clip="Allowed">What can I do?</h2>
      <ul>
        <li>Use, change and run takewon for your own business, or for personal use.</li>
        <li>Share it free of charge for non-commercial purposes.</li>
      </ul>

      <h2 data-clip="Not allowed">What can&apos;t I do?</h2>
      <ul>
        <li>Sell takewon, or offer it to others as a hosted service.</li>
        <li>Remove or change its licence or copyright notices.</li>
      </ul>
      <p>
        For any other use, contact <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
      </p>

      <h2 data-clip="Licence key">What does the licence key add?</h2>
      <p>
        Without a key, takewon runs as the free Community edition. The licence key adds team members, more than one team, approvals and client review.
        See <Link href="/docs/editions">Choose how to use takewon</Link> and <Link href="/pricing">Pricing</Link>.
      </p>

      <h2 data-clip="Open source">Is takewon open source?</h2>
      <p>
        No. takewon is source-available under a <a href="https://faircode.io">fair-code</a> licence: the code is public, and its commercial use is
        restricted.
      </p>

      <h2 data-clip="Contributing">Can I contribute?</h2>
      <p>We take bug reports and feature requests as issues on GitHub. We don&apos;t accept pull requests.</p>
    </DocPage>
  );
}
