import Link from "next/link";
import { DocCode } from "@/components/DocCode";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Install on a server you own",
  "Set up takewon on a server you own with Docker Compose: the settings file, the addresses, the backend and the first sign up.",
  "/docs/install-server",
);

const COMPOSE = "docker compose -f deploy/compose.yml --env-file deploy/.env";

const PORTS: [string, string][] = [
  ["Dashboard, such as https://app.example.com", "3000"],
  ["Editing engine, such as https://engine.example.com", "8080"],
  ["Backend API (CONVEX_URL)", "3210"],
  ["Backend web address (CONVEX_SITE_URL)", "3211"],
  ["Agent server, such as https://agent.example.com", "4111"],
  ["Database admin page (optional, keep it private)", "6791"],
];

export default function InstallServerPage() {
  return (
    <DocPage
      title="Install on a server you own"
      updated={DOCS_UPDATED}
      lead={
        <>
          takewon runs on your own computer, or on a server you own. A server is optional: a Linux server you rent keeps automations running while your
          own computer is off. Every program is pulled ready made, so the server needs only Docker.
        </>
      }
    >
      <h2>What the server needs</h2>
      <ul>
        <li>
          The same minimum as a computer: 4 cores, 8 GB of memory and 60 GB of free SSD disk. See <Link href="/docs/requirements">What you need</Link>.
        </li>
        <li>Any Linux server, Intel, AMD or ARM, with SSH access and sudo. Nothing else runs there, so takewon can use every core.</li>
        <li>Docker Engine with the Compose plugin, started at boot, plus git, curl, openssl and the GitHub CLI.</li>
        <li>HTTPS in front of it: Coolify, Caddy, Traefik or nginx, or a Cloudflare Tunnel with no ports opened.</li>
        <li>A domain where you can add DNS records, your storage bucket and an Anthropic key.</li>
      </ul>

      <h2>1. Open only the ports you need</h2>
      <p>
        Every service listens on 127.0.0.1 only, so nothing is reachable from the internet until a tunnel or reverse proxy forwards to it. With a
        Cloudflare Tunnel, open nothing but SSH. With a reverse proxy, open SSH, 80 and 443 only, and allow SSH before you turn the firewall on. Never
        publish ports 3210, 3211, 4111, 6791 or 8080 directly.
      </p>
      <DocCode label="Firewall on Ubuntu" code={"sudo ufw allow OpenSSH\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable"} />

      <h2>2. Get the code</h2>
      <p>
        Sign in to the GitHub CLI with the account that has your invitation, then clone the repository. On a server without a browser, the sign in shows
        a one time code to enter at github.com/login/device.
      </p>
      <DocCode label="Get the code" code={"gh auth login --hostname github.com --git-protocol https\ncd ~ && gh repo clone hamchowderr/takewon && cd takewon"} />

      <h2>3. Fill in the settings file</h2>
      <p>
        Copy the example settings file, then fill it in: your storage bucket, your Anthropic key and the public addresses. Make each secret it asks for
        with <code>openssl rand -hex 32</code>. Keep a copy of the file in your password manager, and never commit it.
      </p>
      <DocCode label="Settings file" code={"cp deploy/.env.example deploy/.env\nchmod 600 deploy/.env"} />

      <h2>4. Start the services</h2>
      <DocCode label="Start the services" code={`${COMPOSE} up -d`} />
      <p>The first start downloads about 9 GB. Every service listens on 127.0.0.1 only. Point your reverse proxy at them:</p>
      <table className="doc-table" aria-label="Addresses and ports">
        <thead>
          <tr>
            <th scope="col">Address</th>
            <th scope="col">Port</th>
          </tr>
        </thead>
        <tbody>
          {PORTS.map(([what, port]) => (
            <tr key={port}>
              <td>{what}</td>
              <td data-label="Port">{port}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        On Coolify, make each part its own resource so one can restart without the others, and set the backend&apos;s <code>CONVEX_CLOUD_ORIGIN</code>{" "}
        and <code>CONVEX_SITE_ORIGIN</code> as literal addresses.
      </p>

      <h2>5. Make the admin key</h2>
      <DocCode label="Admin key" code={`${COMPOSE} exec convex ./generate_admin_key.sh`} />
      <p>
        Put the key in <code>CONVEX_ADMIN_KEY</code> in <code>deploy/.env</code> and keep a copy in your password manager. It opens the whole database.
      </p>

      <h2>6. Set up the backend</h2>
      <DocCode label="Set up the backend" code={`${COMPOSE} run --rm setup`} />
      <p>
        It ends with &ldquo;The backend is up to date&rdquo;. It makes the secrets that lock your saved keys once and never replaces them, and sets sign
        ups to invite only, so only you can sign up until you invite people. Run it again after every update.
      </p>

      <h2>7. Let browsers reach the bucket</h2>
      <p>Uploads go straight from the browser to your storage, so add a CORS rule for the dashboard&apos;s address in your storage provider (for R2: the bucket, Settings, CORS Policy):</p>
      <DocCode
        label="CORS rule"
        code={`[
  {
    "AllowedOrigins": ["https://app.example.com"],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"]
  }
]`}
      />
      <p>
        <code>ETag</code> must be exposed: uploads of 100 MiB or more go up in parts and need it.
      </p>

      <h2>8. Sign up and test</h2>
      <ol>
        <li>Open the dashboard&apos;s address, create your account and name your team.</li>
        <li>
          When asked &ldquo;Do you have a toolkit?&rdquo;, choose Yes and enter the editing engine&apos;s public address and the{" "}
          <code>TOOLKIT_API_KEY</code> from <code>deploy/.env</code>.
        </li>
        <li>Under Builder, Steps, open Video Thumbnail, give it a link to a short video and press Run step. Jobs shows it Done within seconds.</li>
      </ol>
      <p>
        Something not working? See the common problems in <Link href="/docs/help">Getting help</Link>.
      </p>
      <DocHelp />
    </DocPage>
  );
}
