import Link from "next/link";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Install on your own computer",
  "Install the takewon desktop app on a Mac, Windows or Linux computer, and let it set up and run takewon there.",
  "/docs/install",
);

export default function InstallPage() {
  return (
    <DocPage
      title="Install on your own computer"
      updated={DOCS_UPDATED}
      lead={
        <>
          The desktop app checks your computer, takes your storage and model key in its own screens, starts takewon and opens the dashboard. You type
          every key into the app.
        </>
      }
    >
      <h2>1. Check what you need</h2>
      <p>
        Your computer needs at least 4 cores, 8 GB of memory and 60 GB of free SSD disk. Have your storage bucket, an Anthropic key and a Cloudflare
        token ready. See <Link href="/docs/requirements">What you need</Link>.
      </p>

      <h2>2. Install Docker</h2>
      <ul>
        <li>
          <strong>Mac:</strong> install Docker Desktop and open it once. In its Settings, Resources, give it 8 GB of memory or more, and turn on Start
          Docker Desktop when you sign in. In System Settings, Energy, turn on Prevent automatic sleeping.
        </li>
        <li>
          <strong>Windows 10 or 11:</strong> install WSL 2 and Docker Desktop, keeping WSL 2, its default. Docker&apos;s memory comes from WSL&apos;s
          limit: set <code>memory=8GB</code> or more under <code>[wsl2]</code> in <code>.wslconfig</code> in your user folder. Set the PC never to sleep.
        </li>
        <li>
          <strong>Linux:</strong> install Docker Engine with the Compose plugin and start it at boot.
        </li>
      </ul>

      <h2>3. Install the desktop app</h2>
      <p>
        Download the installer for your computer from the Releases page of the takewon repository you were invited to: a <code>.dmg</code> for a Mac,
        an <code>.exe</code> or <code>.msi</code> for Windows, and an <code>.AppImage</code>, <code>.deb</code> or <code>.rpm</code> for Linux.
      </p>
      <p>The installers are not signed yet, so the first open needs one extra step:</p>
      <ul>
        <li>
          <strong>Mac:</strong> Control click the app, choose Open, then Open again. If macOS still refuses, open System Settings, Privacy &amp;
          Security, and choose Open Anyway beside the message about takewon.
        </li>
        <li>
          <strong>Windows:</strong> on the SmartScreen warning, choose More info, then Run anyway.
        </li>
        <li>
          <strong>Linux:</strong> make the AppImage executable, or install the <code>.deb</code> or <code>.rpm</code>.
        </li>
      </ul>
      <p>After that, the app keeps itself up to date.</p>

      <h2>4. Run takewon on this computer</h2>
      <ol>
        <li>On the Connect screen, choose Run one on this computer. The app checks the cores, memory, free disk and Docker, and says how to fix whatever falls short.</li>
        <li>Enter your storage bucket (endpoint, name, access key, secret key; region auto for R2) and your Anthropic key.</li>
        <li>
          For the addresses, give a Cloudflare token with Zone: Read, DNS: Edit and Cloudflare Tunnel: Edit, made at dash.cloudflare.com. Pick your
          domain and a name. The app makes a free Cloudflare Tunnel, with nothing opened on your router, and uses the token once without keeping it.
          Already have a tunnel or a reverse proxy? Choose I have my own and type the five addresses.
        </li>
        <li>The app downloads the programs (about 9 GB the first time), starts them, sets up the backend and opens the dashboard.</li>
      </ol>

      <h2>5. Sign up and test</h2>
      <ol>
        <li>Create the first account, which is yours, and name your team. Only you can sign up until you invite people from Settings, Team.</li>
        <li>Under Builder, Steps, open Video Thumbnail, give it a link to a short video and press Run step. Jobs shows it Done within seconds.</li>
      </ol>

      <h2>While it runs</h2>
      <ul>
        <li>The app keeps the computer awake and opens when you sign in, so automations keep running overnight. Both can be turned off from its icon in the menu bar or taskbar.</li>
        <li>A laptop with its lid closed still sleeps, and automations stop until it wakes.</li>
        <li>Closing the window keeps the app in the tray, so alerts for failed runs, approvals and mentions keep coming.</li>
        <li>The app backs up once a day by itself. See <Link href="/docs/updating">Updating and backups</Link>.</li>
      </ul>
      <DocHelp />
    </DocPage>
  );
}
