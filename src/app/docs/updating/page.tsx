import { DocCode } from "@/components/DocCode";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Updating and backups",
  "Update takewon from the desktop app or on a server, and back up the database, the agent's memory and the secrets.",
  "/docs/updating",
);

const COMPOSE = "docker compose -f deploy/compose.yml --env-file deploy/.env";

export default function UpdatingPage() {
  return (
    <DocPage
      title="Updating and backups"
      updated={DOCS_UPDATED}
      lead={<>Updates keep your settings and data. Back up before a big change, and keep the secrets somewhere safe.</>}
    >
      <h2>On your own computer</h2>
      <ul>
        <li>
          <strong>The app updates itself.</strong> About half a minute after it opens, and every six hours after, it looks for a newer version and
          downloads it. The tray then offers Restart to update; nothing installs until you choose it.
        </li>
        <li>
          <strong>Update takewon itself.</strong> Open Run one on this computer again and choose Update. It downloads the newest programs, restarts them
          and sets up the backend again. Your settings and data stay.
        </li>
      </ul>

      <h2>On a server</h2>
      <ol>
        <li>
          Get the new version with <code>git pull</code>. On a server you rely on, pin the images to a <code>sha-&lt;commit&gt;</code> tag in{" "}
          <code>deploy/.env</code> and move the tags on purpose.
        </li>
        <li>Pull the new programs and restart only what changed.</li>
        <li>Set up the backend from the same version. Skipping this leaves pages failing with &ldquo;Could not find public function&rdquo;.</li>
      </ol>
      <DocCode label="Update on a server" code={`git pull\n${COMPOSE} pull\n${COMPOSE} up -d\n${COMPOSE} run --rm setup`} />

      <h2>Backups on your own computer</h2>
      <p>
        While the app is open it backs up once a day, and the tray has Back up now. Each backup is a folder in Documents, Takewon Backups, holding the
        database, its settings, the agent&apos;s memory and the app&apos;s settings. The newest 14 are kept. Keep that folder somewhere safe: it holds
        secrets. Bring back a backup is in Run one on this computer.
      </p>

      <h2>Backups on a server</h2>
      <ul>
        <li>
          <strong>The database</strong> holds everything except files: <code>npx convex export --path backup.zip</code> saves it, and{" "}
          <code>npx convex import</code> brings one back. Or back up the <code>convex-data</code> volume while it is stopped.
        </li>
        <li>
          <strong>The agent&apos;s memory</strong> is the <code>agent-data</code> volume.
        </li>
        <li>
          <strong>The secrets</strong> in <code>deploy/.env</code> go in a password manager. Without <code>CONNECTIONS_SECRET</code>, a restored
          database cannot read its saved keys.
        </li>
      </ul>

      <h2>Your videos</h2>
      <p>Videos live in your storage bucket, not in backups. Use your storage provider&apos;s versioning or replication.</p>
      <DocHelp />
    </DocPage>
  );
}
