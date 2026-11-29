import assert from "node:assert/strict";
import { test } from "node:test";
import { credsFile, looksLikeJwk, remoteUrl } from "./setup-beads.mjs";

test("the key file is named after the key id under ~/.dolt/creds", () => {
  assert.equal(credsFile("/home/me", "m43m5420e9pd"), "/home/me/.dolt/creds/m43m5420e9pd.jwk");
});

test("a missing or odd key id is refused", () => {
  assert.throws(() => credsFile("/home/me", ""));
  assert.throws(() => credsFile("/home/me", undefined));
  assert.throws(() => credsFile("/home/me", "../../etc/passwd"));
});

test("only a JWK with a private part counts as a Dolt key", () => {
  assert.equal(looksLikeJwk('{"kty":"OKP","crv":"Ed25519","x":"a","d":"b"}'), true);
  assert.equal(looksLikeJwk('{"kty":"OKP","x":"a"}'), false);
  assert.equal(looksLikeJwk("dhat.v1.abcdef"), false);
  assert.equal(looksLikeJwk(""), false);
});

test("Beads syncs with the site's database on DoltHub", async () => {
  const { readFileSync } = await import("node:fs");
  const config = readFileSync(new URL("../.beads/config.yaml", import.meta.url), "utf8");
  assert.match(config, /^ {4}remote: "https:\/\/doltremoteapi\.dolthub\.com\/chowderr\/ncat-site"$/m);
});

test("every Claude session starts by getting the issues from DoltHub", async () => {
  const { readFileSync } = await import("node:fs");
  const settings = JSON.parse(readFileSync(new URL("../.claude/settings.json", import.meta.url), "utf8"));
  const start = settings.hooks.SessionStart.flatMap((h) => h.hooks.map((x) => x.command));
  assert.ok(start.some((c) => /scripts\/setup-beads\.mjs"? --hook$/.test(c)));
});

test("the clone address is read from sync.remote, and only a DoltHub one is used", () => {
  assert.equal(remoteUrl('sync:\n    remote: "https://doltremoteapi.dolthub.com/chowderr/ncat-site"\n'), "https://doltremoteapi.dolthub.com/chowderr/ncat-site");
  assert.throws(() => remoteUrl("sync:\n    remote: chowderr/ncat-site\n"));
  assert.throws(() => remoteUrl(""));
});
