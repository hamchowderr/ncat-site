import { asMarkdown } from "fumadocs-core/server";
import { APP_URL } from "@/lib/contact";

/** The hosted dashboard's link, as the editions page names it. */
export function HostedAppLink() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return <a href={APP_URL}>app.takewon.com</a>;
}
