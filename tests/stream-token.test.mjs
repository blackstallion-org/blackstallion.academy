// Stall-cam playback tokens (founder's engineering directive, Part 04): 15 minutes, one path, RS256, verifiable with the published JWKS;
// a viewer only ever gets their own cadet's assigned stallion's camera, in that cadet's hub.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createPublicKey, generateKeyPairSync, verify } from "node:crypto";
import { loadTs } from "./helpers/load-ts.mjs";

const s = await loadTs("lib/stream/token.ts");
const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const pem = privateKey.export({ type: "pkcs8", format: "pem" });

test("the key loads from env-style PEM (with escaped newlines) and a bad key is refused", () => {
  assert.ok(s.streamKey(pem));
  assert.ok(s.streamKey(String(pem).replace(/\n/g, "\\n")));
  assert.equal(s.streamKey("not a key"), null);
  assert.equal(s.streamKey(undefined), null);
});

test("a token lasts 15 minutes, grants read on one path, and verifies against the JWKS", () => {
  const key = s.streamKey(pem);
  const now = Date.UTC(2026, 10, 30, 6, 0, 0);
  const { token, expiresAt, path } = s.signStreamToken(key, { subject: "parent-1", path: "hub-01a/stall-03", now });
  const [h, p, sig] = token.split(".");
  const header = JSON.parse(Buffer.from(h, "base64url"));
  const payload = JSON.parse(Buffer.from(p, "base64url"));
  assert.equal(header.alg, "RS256");
  assert.equal(payload.exp - payload.iat, 900);
  assert.equal(expiresAt, new Date(now + 900_000).toISOString());
  assert.deepEqual(payload.mediamtx_permissions, [{ action: "read", path: "hub-01a/stall-03" }]);
  assert.equal(path, "hub-01a/stall-03");
  const set = s.jwks(key);
  assert.equal(set.keys[0].kid, header.kid);
  const pub = createPublicKey({ key: set.keys[0], format: "jwk" });
  assert.ok(verify("RSA-SHA256", Buffer.from(`${h}.${p}`), pub, Buffer.from(sig, "base64url")));
  assert.equal(JSON.stringify(set).includes('"d"'), false, "the private exponent is never published");
});

function client({ user, cadets = [], cameras = [] }) {
  return {
    auth: { getUser: async () => ({ data: { user } }) },
    from(table) {
      const f = {};
      const nn = {};
      const c = {
        select: () => c,
        eq: (k, v) => ((f[k] = v), c),
        not: (k) => ((nn[k] = true), c),
        limit: () => c,
        maybeSingle: async () => {
          const rows = table === "cadets" ? cadets : cameras;
          return { data: rows.find((r) => Object.entries(f).every(([k, v]) => r[k] === v) && Object.keys(nn).every((k) => r[k] != null)) ?? null };
        },
      };
      return c;
    },
  };
}

test("a viewer gets only their own cadet's stall, in the same hub; nothing when signed out or mismatched", async () => {
  const cadets = [{ id: "c1", parent_id: "p1", hub_id: "hub-a", assigned_horse_id: "h1" }];
  const cameras = [
    { horse_id: "h1", hub_id: "hub-a", stream_path: "hub-01a/stall-03", is_active: true },
    { horse_id: "h2", hub_id: "hub-b", stream_path: "hub-01b/stall-01", is_active: true },
  ];
  assert.deepEqual(await s.cameraForViewer(client({ user: { id: "p1" }, cadets, cameras })), { userId: "p1", path: "hub-01a/stall-03" });
  assert.deepEqual(await s.cameraForViewer(client({ user: null, cadets, cameras })), { error: "signin" });
  assert.deepEqual(await s.cameraForViewer(client({ user: { id: "p2" }, cadets, cameras })), { error: "none" });
  const crossHub = [{ horse_id: "h1", hub_id: "hub-b", stream_path: "hub-01b/stall-09", is_active: true }];
  assert.deepEqual(await s.cameraForViewer(client({ user: { id: "p1" }, cadets, cameras: crossHub })), { error: "none" });
  const off = [{ ...cameras[0], is_active: false }];
  assert.deepEqual(await s.cameraForViewer(client({ user: { id: "p1" }, cadets, cameras: off })), { error: "none" });
  const siblings = [{ id: "c0", parent_id: "p1", hub_id: "hub-a", assigned_horse_id: null }, ...cadets];
  assert.deepEqual(await s.cameraForViewer(client({ user: { id: "p1" }, cadets: siblings, cameras })), { userId: "p1", path: "hub-01a/stall-03" }, "a sibling without a horse is skipped");
});
