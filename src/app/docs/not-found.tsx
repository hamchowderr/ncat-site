import Link from "next/link";

/** A docs address with no guide: said inside the docs, with the way back to every guide. */
export default function DocsNotFound() {
  return (
    <main className="flex flex-1 flex-col items-start gap-4 px-6 py-16 [grid-area:main] md:px-12">
      <h1 className="text-3xl font-semibold">That page isn’t here.</h1>
      <p className="text-fd-muted-foreground">It may have moved while the docs are being written.</p>
      <Link className="font-medium text-fd-primary underline underline-offset-4" href="/docs">
        All docs
      </Link>
    </main>
  );
}
