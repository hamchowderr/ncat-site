import { describe, expect, it, vi } from "vitest";
vi.mock("@vercel/blob", () => ({ put: vi.fn(), get: vi.fn(), list: vi.fn() }));
import { resendMissed, type LeadFiles } from "./leads";

const answers = { name: "Ava", email: "ava@studio.co", role: "agency", teamSize: "6-20", content: ["podcasts"], volume: "5-20", newsletter: true };

function memory(files: Record<string, Record<string, unknown>>): LeadFiles & { files: typeof files } {
  return {
    files,
    paths: async () => Object.keys(files),
    read: async (p) => files[p] ?? null,
    write: async (p, d) => { files[p] = d; },
  };
}

describe("resendMissed", () => {
  it("sends a sign-up the app missed and marks it sent", async () => {
    const store = memory({ "leads/2026-11-30/early-access-a.json": { kind: "early-access", at: "2026-11-30T07:42:44Z", ...answers, inApp: false } });
    const send = vi.fn(async () => true);
    const now = new Date("2026-12-01T09:30:00Z");
    expect(await resendMissed(store, send, now)).toEqual({ sent: 1, waiting: 0 });
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ email: "ava@studio.co", name: "Ava", newsletter: true }));
    expect(store.files["leads/2026-11-30/early-access-a.json"]).toMatchObject({ inApp: true, sentAt: now.toISOString(), at: "2026-11-30T07:42:44Z" });
  });

  it("sends nothing on a second run", async () => {
    const store = memory({ "leads/x/early-access-a.json": { ...answers, inApp: false } });
    const send = vi.fn(async () => true);
    await resendMissed(store, send);
    await resendMissed(store, send);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("keeps waiting while the app is still unreachable", async () => {
    const store = memory({ "leads/x/early-access-a.json": { ...answers, inApp: false } });
    expect(await resendMissed(store, async () => false)).toEqual({ sent: 0, waiting: 1 });
    expect(store.files["leads/x/early-access-a.json"].inApp).toBe(false);
  });

  it("leaves alone sign-ups the app took and older files that never recorded it", async () => {
    const store = memory({
      "leads/x/early-access-a.json": { ...answers, inApp: true },
      "leads/x/early-access-b.json": { ...answers },
    });
    const send = vi.fn(async () => true);
    expect(await resendMissed(store, send)).toEqual({ sent: 0, waiting: 0 });
    expect(send).not.toHaveBeenCalled();
  });
});
