// Three defence-in-depth hardenings carried over on 9 Dec 2026 from the 5 Dec audit branch that was never pushed
// (security/audit-1205, commit 253e027a). Each already holds elsewhere (the database, the default settings); these make
// the website refuse earlier.
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs, loadTsWith } from "./helpers/load-ts.mjs";

test("turnstile: TURNSTILE_REQUIRED=1 makes a missing secret refuse the form; the default still skips", async () => {
  const ts = await loadTs("lib/security/turnstile.ts");
  const saved = { secret: process.env.TURNSTILE_SECRET_KEY, required: process.env.TURNSTILE_REQUIRED };
  delete process.env.TURNSTILE_SECRET_KEY;
  try {
    delete process.env.TURNSTILE_REQUIRED;
    assert.deepEqual(await ts.verifyTurnstile("any-token"), { ok: true, skipped: true }, "default: no keys yet, the check is skipped");
    for (const off of ["0", "", "true", "yes"]) {
      process.env.TURNSTILE_REQUIRED = off;
      assert.deepEqual(await ts.verifyTurnstile("any-token"), { ok: true, skipped: true }, `only exactly "1" turns it on (got ${JSON.stringify(off)})`);
    }
    process.env.TURNSTILE_REQUIRED = "1";
    assert.deepEqual(await ts.verifyTurnstile("any-token"), { ok: false, skipped: false }, "required and no secret: refuse, never skip");
    assert.deepEqual(await ts.verifyTurnstile(undefined), { ok: false, skipped: false });
  } finally {
    for (const [k, v] of [["TURNSTILE_SECRET_KEY", saved.secret], ["TURNSTILE_REQUIRED", saved.required]]) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  }
});

test("proxy: the 'not configured' redirect is never cached or indexed, like every other answer", async () => {
  const names = ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"];
  const saved = Object.fromEntries(names.map((k) => [k, process.env[k]]));
  for (const k of names) delete process.env[k];
  try {
    const { proxy } = await loadTs("proxy.ts");
    const { NextRequest } = await import("next/server.js");
    for (const path of ["/admin", "/admin/command", "/account", "/enroll"]) {
      const res = await proxy(new NextRequest(`https://bsah.test${path}`));
      assert.match(res.headers.get("location") ?? "", /\/admin\/login\?e=unconfigured$/, path);
      assert.equal(res.headers.get("cache-control"), "private, no-store", `${path}: redirect must not be cached`);
      assert.equal(res.headers.get("x-robots-tag"), "noindex, nofollow", `${path}: redirect must not be indexed`);
    }
  } finally {
    for (const k of names) { if (saved[k] !== undefined) process.env[k] = saved[k]; }
  }
});

async function activate(role) {
  const calls = [];
  const supabase = {
    rpc: async (name) => { calls.push(`rpc:${name}`); return { error: null }; },
    from: () => ({ select: () => ({ eq: () => ({ single: async () => ({ data: { id: "11111111-1111-4111-8111-111111111111", applicant_id: "22222222-2222-4222-8222-222222222222" } }) }) }) }),
  };
  const admin = { auth: { admin: { updateUserById: async () => { calls.push("secret-key:updateUserById"); return { error: null }; } } } };
  globalThis.__bsahTest = { requireAdmissions: async () => ({ supabase, account: role ? { role } : undefined }), admin };
  const actions = await loadTsWith("app/admin/applications/actions.ts", {
    "@/lib/registration/server": "tests/helpers/fake-registration-server.mjs",
    "@/lib/supabase/admin": "tests/helpers/fake-supabase-admin.mjs",
    "next/cache": "tests/helpers/fake-next-cache.mjs",
  });
  const fd = new FormData();
  fd.set("id", "11111111-1111-4111-8111-111111111111");
  fd.set("role", "INSTRUCTOR");
  return { out: await actions.activateAccount(null, fd), calls };
}

test("activateAccount: only a super admin reaches the database or the secret key (admissions staff are stopped first)", async () => {
  for (const role of ["ADMISSIONS", "SCHOOL_ADMIN", undefined]) {
    const { out, calls } = await activate(role);
    assert.match(out.error ?? "", /Only a super admin can activate accounts\./, String(role));
    assert.deepEqual(calls, [], `${role}: no database call and no secret-key call`);
  }
  const ok = await activate("SUPER_ADMIN");
  assert.deepEqual(ok.calls, ["rpc:application_activate_account", "secret-key:updateUserById"]);
  assert.equal(ok.out.error, undefined);
});
