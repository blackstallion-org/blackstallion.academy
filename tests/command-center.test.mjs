// Command Center (FR-015; 5 Dec 2026). Offline tests only: no server, no network, no database. Synthetic data only.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadTs, loadTsWith, root } from "./helpers/load-ts.mjs";

const cc = await loadTs("lib/admin/command-center.ts");
const HX = "11111111-1111-4111-8111-111111111111";
const HY = "22222222-2222-4222-8222-222222222222";
const NOW = Date.parse("2026-12-05T06:30:00Z"); // 12:00 IST

// ------------------------------------------------------------------ pure rules
test("IST day: the UTC instants of the IST midnight on both sides of the boundary", () => {
  assert.deepEqual(cc.istDay(Date.parse("2026-12-04T18:29:59Z")), { date: "2026-12-04", startIso: "2026-12-03T18:30:00.000Z", endIso: "2026-12-04T18:30:00.000Z" });
  assert.deepEqual(cc.istDay(Date.parse("2026-12-04T18:30:00Z")), { date: "2026-12-05", startIso: "2026-12-04T18:30:00.000Z", endIso: "2026-12-05T18:30:00.000Z" });
});

test("overdue (D20): strictly more than 15 minutes past the scheduled time, and not completed", () => {
  const at = (mins) => new Date(NOW - mins * 60_000).toISOString();
  assert.equal(cc.OVERDUE_GRACE_MIN, 15);
  assert.equal(cc.isOverdue(at(14 + 59 / 60), null, NOW), false, "14:59 late");
  assert.equal(cc.isOverdue(at(15), null, NOW), false, "exactly 15:00 late is not yet overdue");
  assert.equal(cc.isOverdue(at(15 + 1 / 60), null, NOW), true, "15:01 late");
  assert.equal(cc.isOverdue(at(120), at(1), NOW), false, "completed is never overdue");
  assert.equal(cc.isOverdue(null, null, NOW), false);
  assert.equal(cc.isOverdue("not a date", null, NOW), false);
  assert.equal(cc.isOverdue(at(20), null, NOW, 30), false, "grace is a parameter");
});

test("logged late (groom logs exist only once done): completed strictly more than 15 minutes after the scheduled time", () => {
  const sched = "2026-12-05T05:00:00.000Z";
  const done = (mins) => new Date(Date.parse(sched) + mins * 60_000).toISOString();
  assert.equal(cc.isLate(sched, done(14 + 59 / 60)), false, "14:59 after");
  assert.equal(cc.isLate(sched, done(15)), false, "exactly 15:00 after is on time");
  assert.equal(cc.isLate(sched, done(15 + 1 / 60)), true, "15:01 after");
  assert.equal(cc.isLate(sched, null), false, "no completion: not 'late' (that is isOverdue)");
  assert.equal(cc.isLate(null, done(60)), false);
  assert.equal(cc.isLate(sched, "nope"), false);
  assert.equal(cc.isLate(sched, done(20), 30), false, "grace is a parameter");
});

test("hub status: critical at 3 app-overdue or any critical anomaly; attention for overdue, late logs, high anomaly or long review queue; unknown when nothing is known", () => {
  const base = { cadets: 1, horses: 1, careLogged: 1, careLate: 0, staffOnShift: 1, anomaliesOpen: 0, anomaliesCritical: 0, anomaliesHigh: 0, appOverdue: null, appEscalated: null, checkedIn: null, reviewOpen: null };
  assert.equal(cc.hubStatus(base), "ok");
  assert.equal(cc.hubStatus({ ...base, careLate: 1 }), "attention", "a task logged late");
  assert.equal(cc.hubStatus({ ...base, careLate: 5 }), "attention", "late logs alone never make a hub critical");
  assert.equal(cc.hubStatus({ ...base, appOverdue: 1 }), "attention");
  assert.equal(cc.hubStatus({ ...base, appOverdue: 2 }), "attention");
  assert.equal(cc.hubStatus({ ...base, appOverdue: 3 }), "critical");
  assert.equal(cc.hubStatus({ ...base, appOverdue: 1, appEscalated: 3 }), "critical", "escalated counts as overdue");
  assert.equal(cc.hubStatus({ ...base, anomaliesCritical: 1 }), "critical");
  assert.equal(cc.hubStatus({ ...base, anomaliesHigh: 1 }), "attention");
  assert.equal(cc.hubStatus({ ...base, reviewOpen: 9 }), "ok");
  assert.equal(cc.hubStatus({ ...base, reviewOpen: 10 }), "attention");
  assert.equal(cc.hubStatus({ ...base, careLate: null, anomaliesCritical: null }), "ok", "unknown numbers never raise a status");
  const blank = { ...base, careLate: null, anomaliesCritical: null, anomaliesHigh: null };
  assert.equal(cc.hubStatus(blank), "unknown", "nothing known is 'unknown', never 'OK'");
  assert.deepEqual(cc.CC_THRESHOLDS, { criticalOverdue: 3, attentionReviewQueue: 10 });
});

const opsAnswer = (over = {}) => ({
  generated_at: "2026-12-05T06:30:00Z", local_date: "2026-12-05", scope: { kind: "all" },
  sections: {
    care: { status: "ok", total: 5, pending: 3, submitted: 1, completed: 1, due_now: 1, escalated: 1, escalated_high: 1, oldest_escalated_at: null },
    checkins: { status: "ok", session_date: "2026-12-05", checked_in: 2 },
    review: { status: "ok", open_total: 1, by_kind: [{ kind: "care_evidence", open: 1 }] },
    billing_cases: { status: "not_connected" }, push: { status: "not_connected" }, purge: { status: "not_connected" },
    by_hub: [{ hub_id: HX, care_due_now: 1, care_escalated: 1, checked_in: 2, review_open: 1 }],
    ...over,
  },
});

test("G38 answer: parsed when valid; not-connected parts become null; anything malformed is refused", () => {
  const o = cc.parseOps(opsAnswer());
  assert.equal(o.care.due_now, 1);
  assert.equal(o.billingCases, null);
  assert.deepEqual(o.byHub[HX], { dueNow: 1, escalated: 1, checkedIn: 2, reviewOpen: 1 });
  assert.equal(cc.opsAllDisconnected(o), false);
  const off = cc.parseOps(opsAnswer({ care: { status: "not_connected" }, checkins: { status: "not_connected" }, review: { status: "not_connected" } }));
  assert.equal(cc.opsAllDisconnected(off), true);
  for (const bad of [
    opsAnswer({ care: { status: "ok", total: -1, pending: 0, submitted: 0, completed: 0, due_now: 0, escalated: 0, escalated_high: 0 } }),
    opsAnswer({ checkins: { status: "ok", session_date: "x", checked_in: "2" } }),
    opsAnswer({ review: { status: "maybe" } }),
    opsAnswer({ by_hub: [{ hub_id: "not-a-uuid" }] }),
    { ...opsAnswer(), scope: { kind: "hub" } },
    null, "[]",
  ]) assert.throws(() => cc.parseOps(bad));
});

test("revenue (FR-016): always provisional; refunds use the refunded amount", () => {
  const m = { orders: 1, paise: 100 };
  const r = cc.parseRevenue({ provisional: false, months: [{ month: "2026-12", totals: { paid: m, pending: m, failed: m, refunded: m } }], total: { paid: { orders: 2, paise: 500 }, pending: m, failed: m, refunded: m, refundedPaise: 40 } });
  assert.equal(r.provisional, true);
  assert.equal(r.paidPaise, 500);
  assert.equal(r.refundedPaise, 40);
  assert.throws(() => cc.parseRevenue({ provisional: true, months: [{ month: "Dec", totals: {} }], total: {} }));
});

test("missing database function: PGRST202 and 42883 only", () => {
  assert.equal(cc.isMissingFunction({ code: "PGRST202" }), true);
  assert.equal(cc.isMissingFunction({ code: "42883" }), true);
  for (const e of [{ code: "42501" }, { code: "PGRST301" }, null, "PGRST202"]) assert.equal(cc.isMissingFunction(e), false);
  assert.equal(cc.rupees(12345678), "₹1,23,457");
});

// ------------------------------------------------------------------ who sees what
const guard = await loadTsWith("lib/auth/command.ts", { "@/lib/supabase/server": "tests/helpers/fake-supabase-server.mjs" });

test("scope: console staff see all hubs; a hub admin with a hub sees that hub; everyone else nothing", () => {
  for (const role of ["SUPER_ADMIN", "operations", "executive_admin"]) assert.deepEqual(guard.commandScope({ display_name: "x", role, hub_id: HX }), { kind: "all" });
  assert.deepEqual(guard.commandScope({ display_name: "x", role: "SCHOOL_ADMIN", hub_id: HX }), { kind: "hub", hubId: HX });
  for (const role of ["SCHOOL_ADMIN", "PARENT", "INSTRUCTOR", "GROOM", "ADMISSIONS", "", "super_admin"]) {
    assert.equal(guard.commandScope({ display_name: "x", role, hub_id: role === "SCHOOL_ADMIN" ? null : HX }), null, role);
  }
  assert.equal(guard.commandScope(null), null);
});

function sessionClient({ user = { id: "u1" }, row = null, aal = "aal2" } = {}) {
  const calls = [];
  return {
    calls,
    auth: { getUser: async () => ({ data: { user } }), mfa: { getAuthenticatorAssuranceLevel: async () => ({ data: { currentLevel: aal }, error: null }) } },
    from: (table) => ({ select: (cols) => ({ eq: () => ({ maybeSingle: async () => { calls.push(`${table}:${cols}`); return table === "users" ? { data: row, error: null } : { data: null, error: { code: "42P01" } }; } }) }) }),
  };
}
async function redirectOf(promise) {
  try { await promise; return null; } catch (e) { return String(e?.digest ?? e?.message ?? e).split(";")[2] ?? String(e); }
}

test("requireCommandCenter: signed out, wrong roles and a hub admin without a hub are sent away; role read with the hub", async () => {
  const prevMfa = process.env.STAFF_MFA_REQUIRED;
  process.env.STAFF_MFA_REQUIRED = "1";
  try {
    globalThis.__bsahTest = { supabase: sessionClient({ user: null }) };
    assert.equal(await redirectOf(guard.requireCommandCenter()), "/admin/login");
    for (const role of ["PARENT", "INSTRUCTOR", "GROOM", "ADMISSIONS"]) {
      globalThis.__bsahTest = { supabase: sessionClient({ row: { full_name: "T", role, hub_id: HX } }) };
      assert.equal(await redirectOf(guard.requireCommandCenter()), "/admin/login?e=forbidden", role);
    }
    globalThis.__bsahTest = { supabase: sessionClient({ row: { full_name: "T", role: "SCHOOL_ADMIN", hub_id: null } }) };
    assert.equal(await redirectOf(guard.requireCommandCenter()), "/admin/login?e=forbidden", "hub admin without a hub");
    globalThis.__bsahTest = { supabase: sessionClient({ row: { full_name: "T", role: "SCHOOL_ADMIN", hub_id: HX }, aal: "aal1" }) };
    assert.equal(await redirectOf(guard.requireCommandCenter()), "/admin/mfa", "second factor first");
    const c = sessionClient({ row: { full_name: "T", role: "SCHOOL_ADMIN", hub_id: HX } });
    globalThis.__bsahTest = { supabase: c };
    const ok = await guard.requireCommandCenter();
    assert.deepEqual(ok.scope, { kind: "hub", hubId: HX });
    assert.deepEqual(c.calls, ["users:full_name, role, hub_id"]);
    globalThis.__bsahTest = { supabase: sessionClient({ row: { full_name: "T", role: "SUPER_ADMIN", hub_id: null } }) };
    assert.deepEqual((await guard.requireCommandCenter()).scope, { kind: "all" });
  } finally {
    if (prevMfa === undefined) delete process.env.STAFF_MFA_REQUIRED; else process.env.STAFF_MFA_REQUIRED = prevMfa;
    delete globalThis.__bsahTest;
  }
});

test("requireStaff sends a hub admin to their Command Center; the MFA page lets them enrol and returns them there", () => {
  const staff = readFileSync(path.join(root, "lib/auth/admin.ts"), "utf8");
  assert.match(staff, /if \(profile\?\.role === "SCHOOL_ADMIN"\) redirect\("\/admin\/command"\);\n\s+if \(!profile \|\| !isStaffRole\(profile\.role\)\) redirect\("\/admin\/login\?e=forbidden"\);/);
  const mfa = readFileSync(path.join(root, "lib/auth/mfa-session.ts"), "utf8");
  assert.match(mfa, /hubAdmin \? "\/admin\/command"/);
});

// ------------------------------------------------------------------ the loader
function stubSupabase(answers = {}) {
  const reqs = [];
  const builder = (table) => {
    const r = { table, select: null, filters: [], head: false };
    reqs.push(r);
    const b = new Proxy({}, {
      get(_, prop) {
        if (prop === "then") {
          const ans = typeof answers[table] === "function" ? answers[table](r) : answers[table];
          const res = ans ?? { data: [], error: null, count: 0 };
          return (ok, ko) => Promise.resolve(res).then(ok, ko);
        }
        return (...args) => {
          if (prop === "select") { r.select = args[0]; r.head = Boolean(args[1]?.head); }
          else r.filters.push([prop, ...args]);
          return b;
        };
      },
    });
    return b;
  };
  return {
    reqs,
    from: (t) => builder(t),
    rpc: async (name, params) => { reqs.push({ rpc: name, params }); const a = answers[`rpc:${name}`]; return typeof a === "function" ? a(params) : a ?? { data: null, error: { code: "PGRST202" } }; },
  };
}
const loader = await loadTsWith("lib/admin/command-center-server.ts", {});
const OWNER_ONLY = ["system_anomalies", "applications", "enrollments", "onboarding_leads", "mou_requests", "executive_appointments", "payment_records", "notification_log"];
const at = (mins) => new Date(NOW - mins * 60_000).toISOString();

test("loader, hub scope: only the hub's tables, each filtered to the hub; no owner-only table or revenue is asked for", async () => {
  const sb = stubSupabase({
    school_hubs: { data: [{ id: HX, school_name: "Hub X", is_active: true }], error: null },
    groom_daily_logs: { data: [
      { hub_id: HX, log_type: "FEED_MORNING", scheduled_time: at(90), completed_time: at(70) }, // 20 min late
      { hub_id: HX, log_type: "WATER_MIDDAY", scheduled_time: at(60), completed_time: at(45) }, // exactly 15: on time
      { hub_id: HX, log_type: "VET_MED", scheduled_time: at(30), completed_time: at(29) }, // on time
      { hub_id: HX, log_type: "GROOMING_HOOF", scheduled_time: at(16), completed_time: null }, // no completion, 16 min past
    ], error: null },
  });
  const s = await loader.loadCommandCenter(sb, { kind: "hub", hubId: HX }, NOW);
  const tables = sb.reqs.filter((r) => r.table).map((r) => r.table);
  for (const t of OWNER_ONLY) assert.ok(!tables.includes(t), `${t} must not be requested for a hub admin`);
  assert.ok(!sb.reqs.some((r) => r.rpc === "billing_revenue_summary"));
  for (const r of sb.reqs.filter((x) => x.table)) {
    const col = r.table === "school_hubs" ? "id" : r.table === "training_sessions" ? "cadets.hub_id" : "hub_id";
    assert.ok(r.filters.some(([op, c, v]) => op === "eq" && c === col && v === HX), `${r.table} filtered to the hub`);
  }
  assert.deepEqual(sb.reqs.find((r) => r.rpc === "command_center_ops").params, { p_hub: HX });
  assert.equal(s.care.state, "ok");
  assert.equal(s.care.data.logged, 4);
  assert.equal(s.care.data.late, 2, "20 minutes late and an uncompleted row 16 minutes past count; exactly 15 and on time do not");
  assert.deepEqual(s.care.data.items.map((i) => [i.logType, i.minutesLate, i.open]), [["FEED_MORNING", 20, false], ["GROOMING_HOOF", 16, true]]);
  assert.equal(s.hubs[0].careLate, 2);
  assert.equal(s.ops.state, "not_connected", "G38 missing reads as not connected");
  assert.equal(s.anomalies, null); assert.equal(s.payments, null); assert.equal(s.revenue, null); assert.equal(s.admissions, null);
  assert.equal(s.hubs.length, 1); assert.equal(s.hubs[0].status, "attention");
});

test("loader, all scope: owner panels read; a refused table marks only its own panel; G38 and revenue parsed", async () => {
  const sb = stubSupabase({
    school_hubs: { data: [{ id: HX, school_name: "Hub X", is_active: true }, { id: HY, school_name: "Hub Y", is_active: true }, { id: "33333333-3333-4333-8333-333333333333", school_name: "Closed", is_active: false }], error: null },
    staff_attendance: { data: null, error: { code: "42501", message: "permission denied for someone@example.test" } },
    system_anomalies: { data: [{ id: "a1", hub_id: HY, severity: "CRITICAL", title: "Synthetic", created_at: at(5) }], error: null },
    payment_records: { data: [{ status: "PAID", amount_paise: 1000 }, { status: "PAID", amount_paise: 500 }, { status: "PAID", amount_paise: null, amount_paid: "12.50" }, { status: "FAILED", amount_paise: 300 }], error: null },
    cadets: { data: [{ hub_id: HX }, { hub_id: HY }, { hub_id: "33333333-3333-4333-8333-333333333333" }, { hub_id: null }], error: null, count: 4 },
    enrollments: { data: null, error: null, count: 7 },
    "rpc:command_center_ops": { data: opsAnswer(), error: null },
    "rpc:billing_revenue_summary": { data: { provisional: true, months: [], total: { paid: { orders: 1, paise: 9 }, pending: { orders: 0, paise: 0 }, failed: { orders: 0, paise: 0 }, refunded: { orders: 0, paise: 0 } } }, error: null },
  });
  const errors = []; const orig = console.error; console.error = (m) => errors.push(String(m));
  let s;
  try { s = await loader.loadCommandCenter(sb, { kind: "all" }, NOW); } finally { console.error = orig; }
  assert.deepEqual(s.hubs.map((h) => h.name).sort(), ["Hub X", "Hub Y"], "inactive hubs left out");
  assert.equal(s.hubs[0].name, "Hub Y", "worst first (critical anomaly)");
  assert.equal(s.hubs[0].status, "critical");
  assert.equal(s.staff.state, "unavailable");
  assert.ok(s.unavailable.includes("staff"));
  assert.equal(s.hubs[0].staffOnShift, null, "a refused read is unknown, never zero");
  assert.equal(s.payments.data.byStatus.PAID.count, 3); assert.equal(s.payments.data.byStatus.PAID.paise, 2750, "an older row without paise uses the rupee amount");
  assert.equal(s.fleet.data.cadets, 2, "totals count only the hubs in the table (the inactive hub and no-hub rows are left out)");
  assert.equal(s.hubs.reduce((t, h) => t + (h.cadets ?? 0), 0), s.fleet.data.cadets, "the headline total equals the table");
  assert.equal(s.ops.state, "ok"); assert.equal(s.hubs.find((h) => h.hubId === HX).checkedIn, 2);
  assert.equal(s.revenue.state, "ok"); assert.equal(s.revenue.data.provisional, true);
  assert.ok(!errors.join(" ").includes("example.test"), "logs carry codes only");
});

test("loader: a G38 error other than 'missing' is unavailable, not 'not connected'; malformed answers are refused", async () => {
  const refused = await loader.loadCommandCenter(stubSupabase({ "rpc:command_center_ops": { data: null, error: { code: "42501" } } }), { kind: "all" }, NOW);
  assert.equal(refused.ops.state, "unavailable");
  const bad = await loader.loadCommandCenter(stubSupabase({ "rpc:command_center_ops": { data: { sections: {} }, error: null } }), { kind: "all" }, NOW);
  assert.equal(bad.ops.state, "unavailable");
  const off = await loader.loadCommandCenter(stubSupabase({ "rpc:command_center_ops": { data: opsAnswer({ care: { status: "not_connected" }, checkins: { status: "not_connected" }, review: { status: "not_connected" } }), error: null } }), { kind: "all" }, NOW);
  assert.equal(off.ops.state, "not_connected");
  assert.equal(off.revenue.state, "not_connected", "missing revenue function");
});

test("loader: more rows than came back is 'could not be counted', never a short number; a failed hub list is not an empty academy", async () => {
  const errors = []; const orig = console.error; console.error = (m) => errors.push(String(m));
  try {
    const cut = await loader.loadCommandCenter(stubSupabase({
      school_hubs: { data: [{ id: HX, school_name: "Hub X", is_active: true }], error: null },
      cadets: { data: [{ hub_id: HX }], error: null, count: 1001 },
    }), { kind: "all" }, NOW);
    assert.equal(cut.fleet.state, "unavailable");
    assert.ok(cut.unavailable.includes("cadets (too many rows to count here)"));
    assert.equal(cut.hubs[0].cadets, null, "the hub's count is unknown, not 1");
    const noHubs = await loader.loadCommandCenter(stubSupabase({
      school_hubs: { data: null, error: { code: "57014" } },
      staff_attendance: { data: [{ hub_id: HX }, { hub_id: HY }, { hub_id: null }], error: null },
    }), { kind: "all" }, NOW);
    assert.ok(noHubs.unavailable.includes("hubs"));
    assert.equal(noHubs.hubs.length, 0);
    assert.equal(noHubs.staff.data.onShift, 2, "without the hub list, rows with a hub still count (never a false zero)");
  } finally { console.error = orig; }
});

test("screen: failed parts raise an alert, unknown hubs are said so, a refusal is not 'not connected', LOW anomalies get no OK tick", () => {
  const ui = readFileSync(path.join(root, "app/admin/command/CommandCenter.tsx"), "utf8");
  assert.match(ui, /if \(s\.unavailable\.length > 0\)\n\s+out\.push\(\{ tone: "attention"/);
  assert.match(ui, /unknown: \{ word: "Unknown", Icon: CircleHelp/);
  assert.match(ui, /hubs have"\} no figures right now/);
  assert.doesNotMatch(ui, /sub=\{s\.ops\.state === "ok" \? undefined : "Not connected yet"\}/, "a refused G38 read must not read 'not connected'");
  assert.match(ui, /: \{ word: sev, Icon: Info, tone: "text-sand" \}/);
  assert.doesNotMatch(ui, /x\.severity === "HIGH" \? "attention" : "ok"/);
});

test("sign-in: a hub admin lands on the Command Center", () => {
  const dest = readFileSync(path.join(root, "lib/auth/destination.ts"), "utf8");
  assert.match(dest, /if \(profile\?\.role === "SCHOOL_ADMIN"\) return "\/admin\/command";/);
  assert.ok(dest.indexOf('"SCHOOL_ADMIN"') < dest.indexOf("member_accounts"), "decided before the member and parent routes");
});

test("loader privacy: no read selects a name, contact, URL, camera, chip or free-text column", async () => {
  const sb = stubSupabase();
  await loader.loadCommandCenter(sb, { kind: "all" }, NOW);
  for (const r of sb.reqs.filter((x) => x.table)) {
    assert.doesNotMatch(r.select ?? "", /(first_name|last_name|full_name|email|phone|rtsp|microchip|url|description|notes|representative|detail|latitude|longitude|token|passport)/, `${r.table}: ${r.select}`);
  }
});

// ------------------------------------------------------------------ action, page, nav, preview
test("refreshCommandCenter re-runs the guard and loads in the server's scope, never one from the browser", async () => {
  const seen = [];
  globalThis.__bsahTest = { requireCommandCenter: async () => { seen.push("guard"); return { supabase: stubSupabase(), scope: { kind: "hub", hubId: HX } }; } };
  try {
    const actions = await loadTsWith("app/admin/command/actions.ts", { "@/lib/auth/command": "tests/helpers/fake-command.mjs" });
    const s = await actions.refreshCommandCenter({ kind: "all" });
    assert.deepEqual(seen, ["guard"]);
    assert.deepEqual(s.scope, { kind: "hub", hubId: HX });
    globalThis.__bsahTest = { requireCommandCenter: async () => { throw new Error("NEXT_REDIRECT"); } };
    await assert.rejects(actions.refreshCommandCenter(), /NEXT_REDIRECT/);
  } finally { delete globalThis.__bsahTest; }
});

test("page: guard before the loader; preview is development only; refresh is 60 seconds", () => {
  const page = readFileSync(path.join(root, "app/admin/command/page.tsx"), "utf8");
  assert.ok(page.indexOf("await requireCommandCenter()") > -1 && page.indexOf("await requireCommandCenter()") < page.indexOf("loadCommandCenter(supabase"));
  assert.match(page, /hubOnly=\{scope\.kind === "hub"\}/);
  const dev = readFileSync(path.join(root, "app/dev/command-center/page.tsx"), "utf8");
  assert.match(dev, /if \(process\.env\.NODE_ENV === "production"\) notFound\(\);/);
  assert.match(readFileSync(path.join(root, "app/dev/command-center/sample-actions.ts"), "utf8"), /if \(process\.env\.NODE_ENV === "production"\) throw/);
  assert.equal(cc.COMMAND_REFRESH_MS, 60_000);
});

test("nav: a hub admin sees only the Command Center; staff see it first", async () => {
  const nav = await loadTs("app/admin/AdminNav.tsx");
  const hub = nav.visibleGroups(true).flatMap((g) => g.items.map((i) => i.key));
  assert.deepEqual(hub, ["command"]);
  const all = nav.visibleGroups(false).flatMap((g) => g.items.map((i) => i.key));
  assert.equal(all[0], "command");
  assert.ok(all.includes("enquiries") || all.includes("leads"));
});

test("sample preview: invented data only, both scopes and the not-connected state", async () => {
  const sample = await loadTs("lib/admin/command-center-sample.ts");
  const own = sample.sampleCommand(NOW, { scope: "all", connected: true });
  const hub = sample.sampleCommand(NOW, { scope: "hub", connected: false });
  assert.equal(own.sample, true); assert.equal(own.hubs.length, 3); assert.equal(own.ops.state, "ok");
  assert.equal(hub.hubs.length, 1); assert.equal(hub.ops.state, "not_connected"); assert.equal(hub.payments, null);
  assert.ok(own.hubs.every((h) => /^Sample Hub/.test(h.name)));
});

// ------------------------------------------------------------------ QA additions (5 Dec 2026): behaviour the tests above did not pin down
const HZ = "33333333-3333-4333-8333-333333333333";
const hubsAnswer = (...hs) => ({ data: hs.map(([id, school_name]) => ({ id, school_name, is_active: true })), error: null });

test("QA loader, hub scope with G38 connected: the hub's own G38 totals feed its row; a hub admin gets no by_hub of other hubs; rows of other hubs never count", async () => {
  const ops = opsAnswer({
    care: { status: "ok", total: 9, pending: 5, submitted: 0, completed: 1, due_now: 3, escalated: 0, escalated_high: 0, oldest_escalated_at: null },
    checkins: { status: "ok", session_date: "2026-12-05", checked_in: 4 },
    review: { status: "ok", open_total: 2, by_kind: [] },
    by_hub: [{ hub_id: HY, care_due_now: 0, checked_in: 99, review_open: 99 }], // must not leak into HX's row
  });
  ops.scope = { kind: "hub", hub_id: HX };
  const sb = stubSupabase({
    school_hubs: hubsAnswer([HX, "Hub X"]),
    cadets: { data: [{ hub_id: HX }, { hub_id: HY }], error: null, count: 2 }, // an over-broad read (e.g. a policy gap) must not inflate the hub's totals
    staff_attendance: { data: [{ hub_id: HX }, { hub_id: HY }, { hub_id: HY }], error: null, count: 3 },
    "rpc:command_center_ops": { data: ops, error: null },
  });
  const s = await loader.loadCommandCenter(sb, { kind: "hub", hubId: HX }, NOW);
  assert.equal(s.ops.state, "ok");
  const row = s.hubs[0];
  assert.equal(row.appOverdue, 3); assert.equal(row.checkedIn, 4); assert.equal(row.reviewOpen, 2);
  assert.equal(row.status, "critical", "3 tasks not done 15 min after due makes the hub critical");
  assert.equal(s.fleet.data.cadets, 1); assert.equal(row.cadets, 1);
  assert.equal(s.staff.data.onShift, 1); assert.equal(row.staffOnShift, 1);
  assert.equal(s.hubs.length, 1);
  assert.equal(s.revenue, null);
});

test("QA loader, hub scope: a refused hub list still shows the admin's own hub (named 'Unnamed hub') and says the hub list failed", async () => {
  const errors = []; const orig = console.error; console.error = (m) => errors.push(String(m));
  let s;
  try {
    s = await loader.loadCommandCenter(stubSupabase({ school_hubs: { data: null, error: { code: "42501" } } }), { kind: "hub", hubId: HX }, NOW);
  } finally { console.error = orig; }
  assert.equal(s.hubs.length, 1);
  assert.equal(s.hubs[0].hubId, HX);
  assert.ok(s.unavailable.includes("hubs"));
});

test("QA loader: revenue 'unavailable' (refused or malformed) is told apart from 'not_connected' (missing function), and is listed as a failed part", async () => {
  const errors = []; const orig = console.error; console.error = (m) => errors.push(String(m));
  try {
    const refused = await loader.loadCommandCenter(stubSupabase({ "rpc:billing_revenue_summary": { data: null, error: { code: "42501" } } }), { kind: "all" }, NOW);
    assert.equal(refused.revenue.state, "unavailable");
    assert.ok(refused.unavailable.includes("revenue"));
    const bad = await loader.loadCommandCenter(stubSupabase({ "rpc:billing_revenue_summary": { data: { provisional: true, months: "x" }, error: null } }), { kind: "all" }, NOW);
    assert.equal(bad.revenue.state, "unavailable");
    assert.ok(bad.unavailable.includes("revenue"));
    const missing = await loader.loadCommandCenter(stubSupabase({ "rpc:billing_revenue_summary": { data: null, error: { code: "42883" } } }), { kind: "all" }, NOW);
    assert.equal(missing.revenue.state, "not_connected");
    assert.ok(!missing.unavailable.includes("revenue"), "a missing function is not a failure");
  } finally { console.error = orig; }
});

test("QA loader: hubs sort critical, attention, ok (ties by name); late items longest first and capped at 20 while the count stays exact", async () => {
  const logs = [];
  for (let i = 0; i < 25; i++) logs.push({ hub_id: HX, log_type: "FEED_MORNING", scheduled_time: at(300 - i), completed_time: at(300 - i - 0 - 0) && new Date(NOW - (300 - i) * 60_000 + (16 + i) * 60_000).toISOString() }); // 16..40 min late
  const sb = stubSupabase({
    school_hubs: hubsAnswer([HX, "Beta"], [HY, "Alpha"], [HZ, "Gamma"], ["44444444-4444-4444-8444-444444444444", "Aardvark"]),
    groom_daily_logs: { data: logs, error: null, count: 25 },
    system_anomalies: { data: [{ id: "a1", hub_id: HZ, severity: "CRITICAL", title: "t", created_at: at(1) }, { id: "a2", hub_id: HY, severity: "HIGH", title: "t", created_at: at(2) }], error: null, count: 2 },
  });
  const s = await loader.loadCommandCenter(sb, { kind: "all" }, NOW);
  // Beta (HX) has 25 late logs -> attention; Alpha (HY) HIGH -> attention; Gamma critical; Aardvark ok
  assert.deepEqual(s.hubs.map((h) => [h.name, h.status]), [["Gamma", "critical"], ["Alpha", "attention"], ["Beta", "attention"], ["Aardvark", "ok"]]);
  assert.equal(s.care.data.late, 25);
  assert.equal(s.care.data.items.length, 20);
  const mins = s.care.data.items.map((i) => i.minutesLate);
  assert.deepEqual(mins, [...mins].sort((a, b) => b - a));
  assert.equal(mins[0], 40);
});

test("QA loader: every hub 'unknown' when care, anomalies and G38 are all unreadable (never OK), sorted by name", async () => {
  const errors = []; const orig = console.error; console.error = (m) => errors.push(String(m));
  let s;
  try {
    s = await loader.loadCommandCenter(stubSupabase({
      school_hubs: hubsAnswer([HX, "Beta"], [HY, "Alpha"]),
      groom_daily_logs: { data: null, error: { code: "42501" } },
      system_anomalies: { data: null, error: { code: "42501" } },
      "rpc:command_center_ops": { data: null, error: { code: "42501" } },
    }), { kind: "all" }, NOW);
  } finally { console.error = orig; }
  assert.deepEqual(s.hubs.map((h) => [h.name, h.status]), [["Alpha", "unknown"], ["Beta", "unknown"]]);
  assert.equal(s.care.state, "unavailable");
});

// Defence in depth: the database pins the scope; the loader also checks the scope G38 echoes back.
test("loader, hub scope: a G38 answer for another scope is refused, never shown as the hub's figures", async () => {
  const sb = stubSupabase({ school_hubs: hubsAnswer([HX, "Hub X"]), "rpc:command_center_ops": { data: opsAnswer(), error: null } }); // opsAnswer() says scope all
  const s = await loader.loadCommandCenter(sb, { kind: "hub", hubId: HX }, NOW);
  assert.equal(s.ops.state, "unavailable");
  assert.ok(s.unavailable.includes("ops"));
});
