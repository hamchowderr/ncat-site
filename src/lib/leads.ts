import { get, list, put } from "@vercel/blob";
import { checkEarlyAccess, type EarlyAccessInput } from "@/lib/early-access";

/**
 * Keeps every sign-up as its own private file in the site's Vercel Blob store
 * (leads/YYYY-MM-DD/<kind>-<id>.json), so none is lost when email is not set up yet or a
 * send fails, and they can be followed up in bulk later. Needs BLOB_READ_WRITE_TOKEN,
 * which Vercel sets once a Blob store is connected to the project. Without it, nothing is
 * kept and this answers false.
 *
 * A beta sign-up's file also says whether the app took it (`inApp`). One the app missed
 * (`inApp: false`) is sent again by /api/leads/resend until it gets through.
 */
export type LeadKind = "early-access" | "preview";

const write = (pathname: string, data: Record<string, unknown>) =>
  put(pathname, JSON.stringify(data, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });

export async function saveLead(kind: LeadKind, data: Record<string, unknown>, now = new Date()): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  const day = now.toISOString().slice(0, 10);
  const id = crypto.randomUUID();
  try {
    await write(`leads/${day}/${kind}-${id}.json`, { kind, at: now.toISOString(), ...data });
    return true;
  } catch (error) {
    console.error("leads: could not keep the sign-up", error instanceof Error ? error.message : error);
    return false;
  }
}

export type LeadFiles = {
  /** Paths of every beta sign-up file. */
  paths(): Promise<string[]>;
  read(pathname: string): Promise<Record<string, unknown> | null>;
  write(pathname: string, data: Record<string, unknown>): Promise<void>;
};

export const blobLeads: LeadFiles = {
  async paths() {
    const out: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: "leads/", cursor, limit: 1000 });
      out.push(...page.blobs.map((b) => b.pathname).filter((p) => p.split("/").pop()!.startsWith("early-access-")));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return out;
  },
  async read(pathname) {
    const file = await get(pathname, { access: "private" });
    if (!file || file.statusCode !== 200) return null;
    return JSON.parse(await new Response(file.stream).text());
  },
  async write(pathname, data) {
    await write(pathname, data);
  },
};

/**
 * Sends every beta sign-up the app missed to the app again, and marks each one that gets
 * through. Files without `inApp` (kept before the site recorded it) are left alone.
 * Returns how many were sent and how many are still waiting.
 */
export async function resendMissed(
  files: LeadFiles,
  send: (v: EarlyAccessInput) => Promise<boolean>,
  now = new Date(),
): Promise<{ sent: number; waiting: number }> {
  let sent = 0, waiting = 0;
  for (const pathname of await files.paths()) {
    const data = await files.read(pathname);
    if (!data || data.inApp !== false) continue;
    const checked = checkEarlyAccess(data);
    if (!checked.ok) continue;
    if (await send(checked.value)) {
      await files.write(pathname, { ...data, inApp: true, sentAt: now.toISOString() });
      sent++;
    } else {
      waiting++;
    }
  }
  return { sent, waiting };
}
