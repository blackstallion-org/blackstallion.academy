// /p/[token] (founder's engineering directive, 30 Nov 2026): what each viewer sees, decided on the server. Unclaimed → activation;
// an INSTRUCTOR of the cadet's hub → the arena action sheet; anyone else once claimed → the read-only seal. Private fields are never
// selected, and the instructor view depends on Row Level Security (an instructor of another hub gets no rows back).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadTs, loadTsWith, root } from "./helpers/load-ts.mjs";

const TOKEN = "BSAH-HYD-26-8K4M9P";
const PRIVATE = /phone|email|address|date_of_birth|dob|medical|payment|razorpay/i;

/** A chainable stand-in for the Supabase client: tables answer from `rows` (already filtered as RLS would), RPCs from `rpc`. */
function fakeClient({ user = null, rows = {}, rpc = {} } = {}) {
  const selects = [];
  const client = {
    selects,
    auth: { getUser: async () => ({ data: { user } }) },
    from(table) {
      const q = { table, filters: {} };
      const chain = {
        select(cols) {
          selects.push(`${table}:${cols}`);
          return chain;
        },
        eq(col, val) {
          q.filters[col] = val;
          return chain;
        },
        async maybeSingle() {
          const list = rows[table] ?? [];
          return { data: list.find((r) => Object.entries(q.filters).every(([k, v]) => r[k] === v)) ?? null };
        },
      };
      return chain;
    },
    async rpc(name, args) {
      const fn = rpc[name];
      return fn ? { data: fn(args), error: null } : { data: null, error: { message: "missing" } };
    },
  };
  return client;
}

async function view(client, token = TOKEN) {
  globalThis.__bsahTest = { supabase: client };
  const m = await loadTsWith("lib/passport/server.ts", { "@/lib/supabase/server": "tests/helpers/fake-supabase-server.mjs" });
  return m.resolvePassportView(token);
}

test("token format: the 31-character unambiguous set, cadet and demo shapes", async () => {
  const t = await loadTs("lib/passport/token.ts");
  assert.equal(t.TOKEN_CHARSET.length, 31);
  for (const ch of "0O1IL") assert.ok(!t.TOKEN_CHARSET.includes(ch), ch);
  assert.equal(t.normalizeToken(" bsah-hyd-26-8k4m9p "), TOKEN);
  assert.equal(t.normalizeToken("BSAH-DEMO-26-7M2K"), "BSAH-DEMO-26-7M2K");
  for (const bad of ["BSAH-HYD-26-8K4M9O", "BSAH-HYD-26-8K4M9", "BSAH-HYD-2026-8K4M9P", "BSAH-2026-HYD-042", "BSAH-DEMO-26-7M2KL"]) assert.equal(t.normalizeToken(bad), null, bad);
  assert.equal(t.passportUrl(TOKEN), "https://blackstallion.academy/p/BSAH-HYD-26-8K4M9P");
  for (const broken of ["%", "%E0", "BSAH-%ZZ"]) assert.equal(t.normalizeToken(broken), null, `"${broken}" must not throw (review, 30 Nov 2026)`);
});

test("no database: an honest 'not connected' page; a malformed code: not recognised", async () => {
  assert.deepEqual(await view(null), { kind: "unconfigured", token: TOKEN });
  assert.deepEqual(await view(null, "not-a-token"), { kind: "invalid" });
});

test("unclaimed cadet token: activation (sign-in first when signed out); demo specimens cannot be activated", async () => {
  const rpc = { passport_token_status: () => ({ status: "UNCLAIMED", kind: "CADET" }) };
  assert.deepEqual(await view(fakeClient({ rpc })), { kind: "activate", token: TOKEN, signedIn: false });
  assert.deepEqual(await view(fakeClient({ rpc, user: { id: "parent-1" }, rows: { users: [{ id: "parent-1", role: "PARENT", hub_id: null }] } })), { kind: "activate", token: TOKEN, signedIn: true });
  const demo = { passport_token_status: () => ({ status: "UNCLAIMED", kind: "DEMO" }) };
  assert.equal((await view(fakeClient({ rpc: demo }), "BSAH-DEMO-26-7M2K")).kind, "demo");
  assert.equal((await view(fakeClient({ rpc: { passport_token_status: () => ({ status: "REVOKED" }) } }))).kind, "revoked");
  assert.equal((await view(fakeClient({ rpc: { passport_token_status: () => ({ status: "UNKNOWN" }) } }))).kind, "unknown");
  assert.equal((await view(fakeClient({ rpc: { passport_token_status: () => ({ status: "RATE_LIMITED" }) } }))).kind, "busy");
  assert.equal((await view(fakeClient({ rpc: { passport_token_status: () => ({ status: "UNAVAILABLE" }) } }))).kind, "unconfigured");
});

test("claimed, public viewer: the seal with name, rank, hours, hub and EFI status only", async () => {
  const client = fakeClient({
    rpc: { passport_token_status: () => ({ status: "CLAIMED", kind: "CADET", first_name: "Aarav", last_initial: "S", rank: "CADET_RIDER", hub_slug: "zone-01a-financial-district", riding_hours: 12, efi_registered: false }) },
  });
  const v = await view(client);
  assert.deepEqual(v, { kind: "seal", token: TOKEN, seal: { name: "Aarav S.", rank: "Outrider", ridingHours: 12, hub: "Zone 01A · Narsingi", efiRegistered: false } });
});

const claimedRows = {
  users: [
    { id: "inst-a", role: "INSTRUCTOR", hub_id: "hub-a" },
    { id: "inst-b", role: "INSTRUCTOR", hub_id: "hub-b" },
  ],
  passport_tokens: [{ token_code: TOKEN, cadet_id: "cadet-1", school_hub_id: "hub-a", status: "CLAIMED" }],
  cadets: [{ id: "cadet-1", first_name: "Aarav", last_name: "Shah", current_rank: "CADET_SQUIRE", hub_id: "hub-a", assigned_horse_id: "horse-1" }],
  equine_fleet: [{ id: "horse-1", name: "Shoorveer" }],
};
const sealRpc = { passport_token_status: () => ({ status: "CLAIMED", first_name: "Aarav", last_initial: "S", rank: "CADET_SQUIRE", hub_slug: "unknown-slug", riding_hours: 3 }) };

test("an instructor of the cadet's hub gets the arena action sheet; an instructor of another hub gets the seal", async () => {
  const a = fakeClient({ user: { id: "inst-a" }, rows: claimedRows, rpc: sealRpc });
  const v = await view(a);
  assert.equal(v.kind, "instructor");
  assert.deepEqual(v.sheet, { tokenCode: TOKEN, cadetId: "cadet-1", hubId: "hub-a", horseId: "horse-1", name: "Aarav Shah", rank: "Squire", horse: "Shoorveer" });
  // RLS would hide hub A's token row from hub B's instructor; the check also compares hubs.
  const b = fakeClient({ user: { id: "inst-b" }, rows: { ...claimedRows, passport_tokens: [] }, rpc: sealRpc });
  assert.equal((await view(b)).kind, "seal");
  const bLeak = fakeClient({ user: { id: "inst-b" }, rows: claimedRows, rpc: sealRpc });
  assert.equal((await view(bLeak)).kind, "seal", "even if a row leaked, a different hub never gets the sheet");
  for (const s of [...a.selects, ...b.selects]) assert.doesNotMatch(s, PRIVATE, s);
});

test("the actions use the database's claim function, RLS-checked inserts and the private clips bucket; no service key", async () => {
  const src = await readFile(path.join(root, "app/p/[token]/actions.ts"), "utf8");
  assert.match(src, /rpc\("claim_passport"/);
  for (const code of ["ALREADY_CLAIMED", "DEMO_TOKEN", "REVOKED", "HUB_MISMATCH", "PARENT_ACCOUNT_REQUIRED"]) assert.match(src, new RegExp(`${code}:`), code);
  assert.match(src, /from\("session_attendance"\)/);
  assert.match(src, /storage\.from\("session-clips"\)\.createSignedUploadUrl\(path/);
  assert.match(src, /cadets\/\$\{c\.cadetId\}\/sessions\/\$\{parsed\.data\.attendanceId\}\.mp4/);
  assert.doesNotMatch(src, /createSupabaseAdminClient|SUPABASE_SECRET_KEY/);
  const sheet = await readFile(path.join(root, "components/instructor/ArenaActionSheet.tsx"), "utf8");
  assert.match(sheet, /const CLIP_MS = 10_000;/);
  assert.match(sheet, /PENDING_UPLOAD/);
  assert.match(sheet, /width: \{ ideal: 1280 \}, height: \{ ideal: 720 \}/);
});

test("/verify forwards a passport token to /p/<token>", async () => {
  const src = await readFile(path.join(root, "app/verify/[code]/page.tsx"), "utf8");
  assert.match(src, /if \(token\) redirect\(`\/p\/\$\{token\}`\)/);
});

test("each visitor is limited before the registry is asked (the database only sees this server's address)", async () => {
  globalThis.__bsahTest = { supabase: fakeClient({ rpc: { passport_token_status: () => ({ status: "UNCLAIMED", kind: "CADET" }) } }) };
  const m = await loadTsWith("lib/passport/server.ts", { "@/lib/supabase/server": "tests/helpers/fake-supabase-server.mjs" });
  const kinds = [];
  for (let i = 0; i < 31; i++) kinds.push((await m.resolvePassportView(TOKEN, "198.51.100.77")).kind);
  assert.equal(kinds.filter((k) => k === "activate").length, 30);
  assert.equal(kinds.at(-1), "busy");
  assert.equal((await m.resolvePassportView(TOKEN, "198.51.100.78")).kind, "activate", "another visitor is unaffected");
});

test("clip actions refuse when the attendance row did not change (no orphaned clips)", async () => {
  const src = await readFile(path.join(root, "app/p/[token]/actions.ts"), "utf8");
  assert.match(src, /\.eq\("cadet_id", c\.cadetId\)\s*\.select\("id"\);\s*if \(rowError \|\| !rows \|\| rows\.length !== 1\)/);
  assert.match(src, /if \(error \|\| !rows \|\| rows\.length !== 1\) return \{ ok: false/);
});
