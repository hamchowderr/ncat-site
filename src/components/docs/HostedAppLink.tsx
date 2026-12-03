import { APP_URL } from "@/lib/contact";

/** The hosted dashboard's link, as the editions page names it. */
export function HostedAppLink() {
  return <a href={APP_URL}>app.takewon.com</a>;
}
