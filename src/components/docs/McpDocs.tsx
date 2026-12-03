import { asMarkdown } from "fumadocs-core/server";
import { APP_URL, CONTACT_EMAIL, CONTACT_HREF, MCP_URL } from "@/lib/contact";
import { MCP_CONNECT, MCP_TOOLS } from "@/lib/mcp-tools";

/** The address every AI app connects to. */
export function McpAddress() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return (
    <p>
      <code>{MCP_URL}</code>
    </p>
  );
}

/** The dashboard's AI Apps tab, where the address and each app's steps are shown. */
export function AiAppsSettingsLink() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return <a href={`${APP_URL}/settings/integrations?tab=ai-apps`}>Settings, Integrations, AI Apps</a>;
}

/** How to connect each app, one heading and numbered list per app. */
export function McpConnectSteps() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return (
    <>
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
    </>
  );
}

/** Every tool the MCP server offers, one table per group. */
export function McpToolTables() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return (
    <>
      {MCP_TOOLS.map((t) => (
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
    </>
  );
}

/** The support address as a mail link. */
export function ContactEmailLink() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>;
}
