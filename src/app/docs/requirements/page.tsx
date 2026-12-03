import Link from "next/link";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED, MACHINE } from "@/lib/docs";

export const metadata = docMetadata(
  "What you need",
  "The computer takewon needs (4 cores, 8 GB of memory, 60 GB of free SSD disk), plus a storage bucket, a model key and web addresses.",
  "/docs/requirements",
);

export default function RequirementsPage() {
  return (
    <DocPage
      title="What you need"
      updated={DOCS_UPDATED}
      lead={<>Have these ready before you install. The desktop app, or your AI agent, asks for each one when it is needed.</>}
    >
      <h2>The computer it needs</h2>
      <table className="doc-table" aria-label="The computer it needs">
        <thead>
          <tr>
            <th scope="col">Part</th>
            <th scope="col">Smallest</th>
            <th scope="col">Comfortable for a team</th>
          </tr>
        </thead>
        <tbody>
          {MACHINE.map((row) => (
            <tr key={row.part}>
              <td>{row.part}</td>
              <td data-label="Smallest">{row.smallest}</td>
              <td data-label="Comfortable for a team">{row.team}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul>
        <li>A Mac with an Apple chip or Intel, a Windows 10 or 11 PC, or Linux. Any computer that runs Docker works.</li>
        <li>Video work is limited by the processor: more cores mean more jobs at once and faster videos.</li>
        <li>Finished files go to your storage, so the disk only holds work in progress.</li>
        <li>A Mac or Windows PC also needs the memory for whatever else it runs.</li>
      </ul>

      <h2>Your computer or a server</h2>
      <p>
        takewon runs on your own computer, or on a server you own. On your own computer, the default, everything runs there in Docker once the
        computer meets the minimum above. The machine running it must be on for automations to run: they run while it is on and awake, even when
        nobody is signed in, so a computer that stays on, such as a Mac Mini, suits it best. The desktop app keeps the computer awake for you.
      </p>
      <p>
        A server is optional: any Linux server you rent, so automations keep running while your own computer is off. See{" "}
        <Link href="/docs/install-server">Install on a server you own</Link>.
      </p>

      <h2>Accounts and keys</h2>
      <ul>
        <li>
          <strong>Your licence key.</strong> takewon is source-available, so anyone can get the code. The licence key you get when you buy unlocks
          the paid features.
        </li>
        <li>
          <strong>A storage bucket and an access key for it.</strong> Cloudflare R2, AWS S3, DigitalOcean Spaces, Backblaze B2 or MinIO. For R2, create
          the bucket, then an R2 API token with Object Read &amp; Write on it. Write down the endpoint, the bucket name, the access key and the secret
          key.
        </li>
        <li>
          <strong>A key for the agent&apos;s model.</strong> Anthropic is the default. An OpenAI or Google key works too. On a copy you run yourself, you can instead sign in with your ChatGPT plan in Settings, Agent, once it is running.
        </li>
        <li>
          <strong>A domain on Cloudflare, or web addresses of your own.</strong> Browsers send uploads straight to your storage, and finished jobs report
          back over the web, so each part needs an https address. With a Cloudflare token, the desktop app makes these addresses through a free
          Cloudflare Tunnel, with nothing opened on your router.
        </li>
      </ul>
      <DocHelp />
    </DocPage>
  );
}
