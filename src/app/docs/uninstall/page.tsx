import Link from "next/link";
import { DocCode } from "@/components/DocCode";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Uninstalling",
  "Stop takewon, delete its data and the downloaded programs, and remove the desktop app from a Mac, Windows or Linux computer.",
  "/docs/uninstall",
);

export default function UninstallPage() {
  return (
    <DocPage
      title="Uninstalling"
      updated={DOCS_UPDATED}
      lead={<>Removing takewon deletes its database and the agent&apos;s memory. Files in your storage bucket stay until you delete them there.</>}
    >
      <h2>1. Back up first</h2>
      <p>
        If you might want your automations back, make a backup. See <Link href="/docs/updating">Updating and backups</Link>.
      </p>

      <h2>2. Stop it and delete its data</h2>
      <p>
        On a server, run this in the folder you cloned. For the desktop app, run it in the app&apos;s <code>stack</code> folder, with{" "}
        <code>compose.yml</code> and <code>.env</code> in place of the <code>deploy/</code> paths. On a Mac that folder is{" "}
        <code>~/Library/Application Support/io.otakusolutions.desktop/stack/</code>.
      </p>
      <DocCode label="Stop and delete the data" code="docker compose -f deploy/compose.yml --env-file deploy/.env down -v" />
      <p>
        This removes the containers and deletes the database, the agent&apos;s memory and the job queue. Without <code>-v</code>, the data stays. To
        only stop it, use <code>stop</code> instead; <code>up -d</code> starts it again.
      </p>

      <h2>3. Remove the downloaded programs</h2>
      <DocCode label="Remove unused programs" code="docker image prune -a" />
      <p>This frees about 9 GB. It removes every Docker image on the computer that no container uses, not only takewon&apos;s.</p>

      <h2>4. Remove the app or the code</h2>
      <ul>
        <li>
          <strong>Mac:</strong> drag Takewon from Applications to the Bin.
        </li>
        <li>
          <strong>Windows:</strong> Settings, Apps, Installed apps, then uninstall Takewon.
        </li>
        <li>
          <strong>Linux:</strong> remove it with your package manager, or delete the AppImage.
        </li>
        <li>
          <strong>On a server:</strong> delete the cloned folder.
        </li>
      </ul>

      <h2>5. Your storage and backups</h2>
      <p>
        Your videos stay in your storage bucket, and backups stay in Documents, Takewon Backups. Delete them there when you no longer need them.
      </p>
      <DocHelp />
    </DocPage>
  );
}
