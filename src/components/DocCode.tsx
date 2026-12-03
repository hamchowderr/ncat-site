import { asMarkdown, md } from "fumadocs-core/server";
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";

/** A block of commands or a prompt in Fumadocs' code block, highlighted on the server, with its title and copy button. */
export function DocCode({ code, label, lang = "text" }: { code: string; label: string; lang?: "text" | "bash" | "json" }) {
  // for AI (llms.txt, Copy Markdown): a fenced block with its title, as written in the MDX files
  if (asMarkdown() === "markdown") return md`\`\`\`${lang} title="${label}"\n${code}\n\`\`\``;
  return <ServerCodeBlock lang={lang} code={code} codeblock={{ title: label }} />;
}
