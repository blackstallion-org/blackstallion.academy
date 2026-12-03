// Server action tests for submitVote (app/vote/actions.ts, owner, 1 Dec 2026). Synthetic data only; every network call goes to
// a loopback receiver. Proves: the vote stays anonymous (no name, e-mail or phone ever sent), validation, consent, honesty when
// unconfigured or failing, the database RPC shape, duplicates, the per-connection limit and the webhook fallback.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { loadTs, loopback } from "./helpers/load-ts.mjs";

let n = 0;
const key = () => `votekey_${String(++n).padStart(12, "0")}`;
const good = { vote: "yes", school: "Synthetic Public School", city: "Hyderabad", classLevel: "9" };
const form = (fields = good, extra = {}) => {
  const data = new FormData();
  for (const [k, v] of Object.entries({ consent: "yes", idem: key(), ...fields, ...extra })) if (v !== undefined) data.set(k, v);
  return data;
};
const env = (vars) => {
  for (const k of ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "LEAD_WEBHOOK_URL", "LEAD_WEBHOOK_SECRET", "TURNSTILE_SECRET_KEY", "FORMSPREE_ENDPOINT"]) delete process.env[k];
  Object.assign(process.env, vars);
};
let submitVote;
beforeEach(async () => {
  env({});
  ({ submitVote } = await loadTs("app/vote/actions.ts")); // fresh module: empty in-process limiter
});

test("validation: vote, school and city are required; class must be 6–12; consent required; honeypot refused", async () => {
  const empty = await submitVote(null, form({}));
  assert.equal(empty.status, "invalid");
  for (const k of ["vote", "school", "city"]) assert.ok(empty.errors[k], k);
  assert.ok((await submitVote(null, form({ ...good, classLevel: "4" }))).errors.classLevel);
  assert.ok((await submitVote(null, form(good, { consent: undefined }))).errors.consent);
  assert.equal((await submitVote(null, form(good, { website: "bot" }))).status, "invalid");
});

test("no backend: honest 'not_configured', nothing counted", async () => {
  const r = await submitVote(null, form());
  assert.equal(r.status, "not_configured");
  assert.equal(r.ok, false);
});

test("database: anonymous RPC payload, stored then duplicate", async () => {
  let duplicate = false;
  const db = await loopback((req) => {
    if (req.url.endsWith("/consume_rate_limit")) return { reply: true };
    if (req.url.endsWith("/submit_school_vote")) { const reply = { status: duplicate ? "duplicate" : "stored" }; duplicate = true; return { reply }; }
    return { status: 500 };
  });
  try {
    env({ SUPABASE_URL: db.url, SUPABASE_PUBLISHABLE_KEY: "synthetic-test-only" });
    const first = await submitVote(null, form(good, { idem: "vote_key_000000000001", attr_utm_source: "meta", attr_utm_campaign: "school-vote" }));
    assert.equal(first.status, "sent");
    const body = db.requests.find((r) => r.url.endsWith("/submit_school_vote")).body;
    assert.deepEqual(Object.keys(body).sort(), ["p_attribution", "p_city", "p_class", "p_idempotency_key", "p_school", "p_vote"]);
    assert.equal(body.p_vote, true);
    assert.equal(body.p_school, good.school);
    assert.equal(body.p_class, "9");
    assert.deepEqual(body.p_attribution, { utm_source: "meta", utm_campaign: "school-vote" });
    assert.doesNotMatch(JSON.stringify(body), /name|email|phone/i, "no personal fields");
    const again = await submitVote(null, form(good, { idem: "vote_key_000000000001" }));
    assert.equal(again.status, "sent");
    assert.match(again.message, /Already counted/);
  } finally {
    await db.close();
  }
});

test("rate limit: the forty-first vote from one connection in ten minutes is refused", async () => {
  const hook = await loopback(() => ({ reply: true }));
  try {
    env({ LEAD_WEBHOOK_URL: hook.url });
    for (let i = 0; i < 40; i++) assert.equal((await submitVote(null, form())).status, "sent");
    assert.equal((await submitVote(null, form())).status, "rate_limited");
  } finally {
    await hook.close();
  }
});

test("webhook fallback carries gate 'vote' and no personal data; a failing receiver is never reported as counted", async () => {
  const hook = await loopback(() => ({ reply: true }));
  try {
    env({ LEAD_WEBHOOK_URL: hook.url });
    assert.equal((await submitVote(null, form())).status, "sent");
    const body = hook.requests[0].body;
    assert.equal(body.gate, "vote");
    assert.deepEqual(Object.keys(body.fields).sort(), ["city", "class", "school", "vote"]);
  } finally {
    await hook.close();
  }
  const down = await loopback(() => ({ status: 503 }));
  try {
    env({ LEAD_WEBHOOK_URL: down.url });
    const r = await submitVote(null, form());
    assert.equal(r.status, "failed");
    assert.equal(r.ok, false);
  } finally {
    await down.close();
  }
});
