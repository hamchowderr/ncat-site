import { SiteChrome } from "@/components/SiteChrome";
import { fontClasses, siteMetadata, siteViewport } from "@/lib/root";

export const metadata = siteMetadata;
export const viewport = siteViewport;

/** Root layout of the site pages: the banner, header, footer and timeline. The docs have their own. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontClasses}>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
