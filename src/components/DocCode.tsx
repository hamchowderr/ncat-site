import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";

/** A block of commands or a prompt in Fumadocs' code block, highlighted on the server, with its title and copy button. */
export function DocCode({ code, label, lang = "text" }: { code: string; label: string; lang?: "text" | "bash" | "json" }) {
  return <ServerCodeBlock lang={lang} code={code} codeblock={{ title: label }} />;
}
