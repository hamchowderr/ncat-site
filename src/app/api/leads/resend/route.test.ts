import { afterEach, describe, expect, it, vi } from "vitest";
const blob = vi.hoisted(() => ({ put: vi.fn(), get: vi.fn(), list: vi.fn() }));
vi.mock("@vercel/blob", () => blob);
import { GET } from "./route";

const call = (auth?: string) => GET(new Request("http://localhost/api/leads/resend", { headers: auth ? { authorization: auth } : {} }));
const file = (data: unknown) => ({ statusCode: 200, stream: new Response(JSON.stringify(data)).body });

describe("GET /api/leads/resend", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); blob.put.mockReset(); blob.get.mockReset(); blob.list.mockReset(); });

  it("refuses without the cron secret", async () => {
    vi.stubEnv("CRON_SECRET", "cron");
    expect((await call()).status).toBe(401);
    expect((await call("Bearer wrong")).status).toBe(401);
    expect(blob.list).not.toHaveBeenCalled();
  });

  it("sends a missed beta sign-up to the app and marks it", async () => {
    vi.stubEnv("CRON_SECRET", "cron");
    vi.stubEnv("BLOB_READ_WRITE_TOKEN", "token");
    vi.stubEnv("TAKEWON_BETA_URL", "https://app.example/beta/apply");
    vi.stubEnv("BETA_SIGNUP_SECRET", "shared-secret-for-tests");
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ outcome: "ok" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    blob.list.mockResolvedValue({ blobs: [{ pathname: "leads/2026-11-30/early-access-a.json" }, { pathname: "leads/2026-11-30/preview-b.json" }], hasMore: false });
    blob.get.mockResolvedValue(file({ kind: "early-access", name: "Ava", email: "ava@studio.co", role: "agency", teamSize: "6-20", content: ["podcasts"], volume: "5-20", inApp: false }));
    const res = await call("Bearer cron");
    expect(await res.json()).toEqual({ ok: true, sent: 1, waiting: 0 });
    expect(blob.get).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("https://app.example/beta/apply", expect.objectContaining({ method: "POST" }));
    const [path, body] = blob.put.mock.calls[0];
    expect(path).toBe("leads/2026-11-30/early-access-a.json");
    expect(JSON.parse(body)).toMatchObject({ inApp: true, email: "ava@studio.co" });
  });
});
