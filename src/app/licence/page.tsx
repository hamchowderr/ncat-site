import {
  CODE_URL,
  COMPANY,
  CONTACT_EMAIL,
  CONTACT_HREF,
  LICENCE_UPDATED,
} from "@/lib/contact";
import Link from "next/link";
import { DocPage, docMetadata } from "@/components/DocPage";

export const metadata = docMetadata(
  "Licence",
  "takewon is source-available and fair-code: anyone can read the code and run its core for their own business. What the licence allows, in plain words.",
  "/licence",
);

/** The licence in plain words, laid out like n8n's own licence page and FAQ. Facts come from the app repo's LICENSE, LICENSE_PAID.md and docs/licensing.md. */
export default function LicencePage() {
  return (
    <DocPage
      title="Licence"
      updated={LICENCE_UPDATED}
      lead={
        <>
          takewon is source-available. Its code is on{" "}
          <a href={CODE_URL}>GitHub</a> for anyone to read, and you can change
          it and run it for your own business for free. This page explains the
          licence in plain words. The licence files themselves are in the code,
          and they are what counts.
        </>
      }
    >
      <h2 data-clip="Which licence">Which licence does takewon use?</h2>
      <p>
        Two. The core is under the Sustainable Use License, version 1.0, the
        same licence n8n uses. The paid features are under the Takewon License.
        Both follow the fair-code model.
      </p>

      <h2 data-clip="Which code">Which code does each one cover?</h2>
      <p>
        Everything in the code repository is under the Sustainable Use License,
        except files with <code>.paid.</code> in the name, folders with{" "}
        <code>.paid</code> in the name and folders named <code>paid</code>.
        Those are under the Takewon License and need a paid licence key or a
        hosted plan. n8n marks its paid code the same way, with{" "}
        <code>.ee.</code> files.
      </p>

      <h2 data-clip="Allowed">What can I do with it?</h2>
      <ul>
        <li>
          Read every line, change it and run it for your own business, or for
          personal or non-commercial use.
        </li>
        <li>Share it with others for free, for non-commercial purposes.</li>
        <li>Charge for helping someone set up or use their own copy.</li>
      </ul>

      <h2 data-clip="Not allowed">What can&apos;t I do with it?</h2>
      <ul>
        <li>Sell it, or host it for others as a paid service.</li>
        <li>Put your own brand on it and ship it as your product.</li>
        <li>Remove or hide its licence, copyright or other notices.</li>
      </ul>
      <p>
        If you want to do something the licence doesn&apos;t allow, email{" "}
        <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a> and we can talk about a
        separate agreement.
      </p>

      <h2 data-clip="Free and paid">What is free, and what needs a key?</h2>
      <p>
        A copy run without a key is the free Community edition: one person per
        team, without team invitations, approvals or client review. The paid
        licence key, bought once, turns those on in your own copy. See{" "}
        <Link href="/pricing">Pricing</Link>.
      </p>

      <h2 data-clip="Open source">Is takewon open source?</h2>
      <p>
        No. The Open Source Initiative&apos;s definition doesn&apos;t allow
        limits on use, and our licence has some, so we call takewon
        source-available, not open source. For most people it works much the
        same: the code is open to read, change and run.
      </p>

      <h2 data-clip="Fair-code">What is fair-code?</h2>
      <p>
        Fair-code isn&apos;t a licence. It describes software that is generally
        free to use, has its source code openly available, can be extended by
        anybody, and is commercially restricted by its authors. n8n coined the
        term. Read more at <a href="https://faircode.io">faircode.io</a>.
      </p>

      <h2 data-clip="Why">Why not an open source licence?</h2>
      <p>
        We want takewon to be free to read and run, and we also want to keep
        building it. The licence keeps both: anyone can use the core for their
        own business, and nobody can take it and sell it as their own.
      </p>

      <h2 data-clip="Contributing">Can I contribute?</h2>
      <p>
        takewon takes bug reports and ideas as issues on GitHub, not outside
        pull requests, so all of its code is written by {COMPANY}. Use the issue
        forms on the code repository.
      </p>

      <h2 data-clip="Earlier copies">
        What about copies from before this licence?
      </h2>
      <p>
        Releases published before the change keep the licence they were
        published under.
      </p>
    </DocPage>
  );
}
