import { APP_URL, CONTACT_EMAIL, CONTACT_HREF, LEGAL_UPDATED, MCP_URL } from "@/lib/contact";
import Link from "next/link";
import { DocPage, docMetadata } from "@/components/DocPage";
import { MCP_CONNECT, MCP_TOOLS as TOOLS } from "@/lib/mcp-tools";

export const metadata = docMetadata(
  "Use takewon from AI apps",
  "Connect Claude, ChatGPT, Cursor or any app that speaks MCP to takewon, then run automations, check runs and approve work from the chat.",
  "/docs/ai-apps",
);

export default function AiAppsPage() {
  return (
    <DocPage
      title="Use takewon from AI apps"
      updated={LEGAL_UPDATED}
      lead={
        <>
          takewon has a connector for AI chat apps. Connect it once and you can run your team&apos;s automations, follow their runs and approve work by
          asking in Claude, ChatGPT, Cursor or any app that connects to remote MCP servers.
        </>
      }
    >
      <h2 data-clip="Before">Before you start</h2>
      <p>
        You need a takewon account and a team. The app acts as you, in the one team you pick when you allow it, and can do only what your account can do
        there.
      </p>

      <h2 data-clip="Address">The address</h2>
      <p>Every app uses the same address:</p>
      <p>
        <code>{MCP_URL}</code>
      </p>
      <p>
        The dashboard shows it too, with steps for each app, under{" "}
        <a href={`${APP_URL}/settings/integrations?tab=ai-apps`}>Settings, Integrations, AI Apps</a>.
      </p>

      <h2 data-clip="Connect">Connect an app</h2>
      {MCP_CONNECT.map((c) => (
        <div key={c.app}>
          <h3>{c.app}</h3>
          <ol>
            {c.steps.map((st) => (
              <li key={st}>{st}</li>
            ))}
          </ol>
          {c.code && (
            <p>
              For Claude Code, run <code>{c.code(MCP_URL)}</code>.
            </p>
          )}
        </div>
      ))}
      <p>Every app signs in this way. There are no API keys to make or look after.</p>

      <h2 data-clip="Ask">What you can ask</h2>
      <ul>
        <li>&ldquo;Run my captions automation on my latest upload.&rdquo;</li>
        <li>&ldquo;How did that run go?&rdquo; The finished files come back as links, and play in the chat where the app supports it.</li>
        <li>&ldquo;Is anything waiting for my review?&rdquo;</li>
        <li>&ldquo;Build an automation that adds captions and a vertical crop to every new upload.&rdquo;</li>
      </ul>
      <p>Before anything that changes, switches, starts, sends or decides something, the app asks you to confirm. Only adding something new runs without asking: a draft, the lines from a recording on a storyboard, a storyboard&apos;s video or a carousel.</p>

      <h2 data-clip="Tools">Every tool</h2>
      {TOOLS.map((t) => (
        <table className="doc-table" key={t.group} aria-label={t.group}>
          <thead>
            <tr>
              <th scope="col">{t.group}</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {t.items.map(([name, what]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}

      <h2 data-clip="Limits">What it doesn&apos;t do</h2>
      <ul>
        <li>It doesn&apos;t post to social networks. Runs give you files; you post them.</li>
        <li>It doesn&apos;t make videos from a text prompt. It works on your team&apos;s own recordings.</li>
        <li>It can&apos;t reach another team, or anything your account can&apos;t.</li>
      </ul>

      <h2 data-clip="Remove">Remove access</h2>
      <p>
        Under Settings, MCP in the dashboard, every app you allowed is listed. Remove one and it stops working at once. Removing the connector in the app
        does the same from that side.
      </p>

      <h2 data-clip="Help">Help</h2>
      <p>
        Something not working? Email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>, or see <Link href="/support">Support</Link>. How we handle data from AI
        apps is in the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </DocPage>
  );
}
