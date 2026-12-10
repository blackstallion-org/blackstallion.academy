// Input handling (security audit, 5 Dec 2026): filter injection into PostgREST, database messages shown to people, HTML
// escaping in e-mails, raw-HTML sinks, oversize input and open redirects. Synthetic payloads only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { loadTs, root } from "./helpers/load-ts.mjs";

const read = (rel) => readFileSync(path.join(root, rel), "utf8");
function walk(dir, out = []) {
  for (const name of readdirSync(path.join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(path.join(root, rel)).isDirectory()) walk(rel, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(rel);
  }
  return out;
}
const SOURCES = () => [...walk("app"), ...walk("lib"), ...walk("components")];

const INJECTIONS = [
  "a,status.eq.approved",
  "x),or(applicant_email.ilike.*",
  '"quoted"',
  "%_wild%",
  "name*",
  "x\\y",
  "a;drop table applications;--",
  "' or 1=1 --",
  "<script>alert(1)</script>",
  "a\u0000b",
  "x".repeat(500),
];

test("applications search: no PostgREST filter syntax survives, and unsanitised terms are refused", async () => {
  const { sanitizeSearchTerm, applicationSearchFilter, leadSearchFilter } = await loadTs("lib/admin/filters.ts");
  for (const raw of INJECTIONS) {
    const term = sanitizeSearchTerm(raw);
    if (term === undefined) continue;
    assert.doesNotMatch(term, /[,()"'*\\;<>\u0000]/, raw);
    assert.ok(Array.from(term).length <= 80, "length capped");
    const filter = applicationSearchFilter(term);
    assert.equal(filter.split(",").length, 3, `exactly three conditions for ${JSON.stringify(raw)}`);
    for (const part of filter.split(",")) assert.match(part, /^(reference|applicant_name|applicant_email)\.ilike\.%.*%$/);
  }
  for (const raw of ["a,b", "x)", 'a"b', "x".repeat(81)]) {
    assert.throws(() => applicationSearchFilter(raw), /unsanitised/, raw);
    assert.throws(() => leadSearchFilter(raw), /unsanitised/, raw);
  }
  const page = read("app/admin/applications/page.tsx");
  assert.match(page, /const q = sanitizeSearchTerm\(one\(sp\.q\)\) \?\? "";/);
  assert.match(page, /list\.or\(applicationSearchFilter\(q\)\)/);
});

test("no PostgREST .or() filter is built from a string or template literal anywhere in the app", () => {
  for (const file of SOURCES()) {
    const src = read(file);
    assert.doesNotMatch(src, /\.or\(\s*[`"']/, `${file}: raw .or() filter string`);
    assert.doesNotMatch(src, /\.filter\(\s*["'`][^"'`]+["'`]\s*,\s*["'`]or["'`]/, `${file}: raw filter`);
  }
});

test("the app has no SQL driver: every query goes through Supabase's parameterised REST API", () => {
  const pkg = JSON.parse(read("package.json"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const driver of ["pg", "postgres", "mysql", "mysql2", "knex", "sequelize", "prisma", "@prisma/client", "better-sqlite3", "sqlite3"]) assert.ok(!(driver in deps), driver);
  for (const file of SOURCES()) assert.doesNotMatch(read(file), /\b(sql`|\.query\(\s*`\s*(select|insert|update|delete)\b)/i, file);
});

test("database rule messages: only the registration functions' own sentences reach a person", async () => {
  const { dbRuleMessage, friendlyDbError } = await loadTs("lib/registration/server.ts");
  const passed = [
    ["application not found", "Application not found."],
    ["documents still needed: birth_certificate, medical_form", "Documents still needed: birth_certificate, medical_form."],
    ["cannot move an application from submitted to enrolled", "Cannot move an application from submitted to enrolled."],
    ["role SCHOOL_ADMIN does not fit a cadet application", "Role SCHOOL_ADMIN does not fit a cadet application."],
    ["this programme takes ages 6 to 17", "This programme takes ages 6 to 17."],
  ];
  for (const [raw, shown] of passed) {
    assert.equal(dbRuleMessage(raw), shown);
    assert.equal(friendlyDbError({ code: "22023", message: raw }), shown);
  }
  const internal = [
    'invalid input syntax for type uuid: "x"',
    "unrecognized configuration parameter \"app.secret\"",
    "documents still needed: <img src=x onerror=alert(1)>",
    "application not found for user someone@example.com",
    "relation \"public.users\" does not exist",
    "",
    undefined,
  ];
  for (const raw of internal) assert.equal(friendlyDbError({ code: "22023", message: raw }), "That step is not possible now.", String(raw));
  assert.equal(friendlyDbError({ code: "42501", message: "permission denied for table applications" }), "Your account cannot do that.");
  assert.equal(friendlyDbError({ code: "XX000", message: "internal detail" }), "The change was not saved. Please try again.");
});

test("e-mail templates escape everything a visitor typed", async () => {
  const { esc, leadNotification, leadReceipt } = await loadTs("lib/email/templates.ts");
  assert.equal(esc(`<a href="x" onclick='y'>&`), "&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;");
  const evil = '"><script>alert(1)</script><img src=x onerror=alert(2)>';
  const mail = leadNotification("parents", { name: evil, email: "qa@example.test", message: evil, organisation: evil }, { reference: "ref_1", attribution: { utm_source: evil } });
  const html = typeof mail === "string" ? mail : mail.html;
  assert.ok(html, "html body");
  assert.doesNotMatch(html, /<script|<img/i, "no live tag (escaped text such as &lt;img … is harmless)");
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  const receipt = leadReceipt("parents", evil);
  assert.doesNotMatch(typeof receipt === "string" ? receipt : receipt.html, /<script|<img/i);
});

test("raw HTML is injected only from build-time constants (no visitor input reaches dangerouslySetInnerHTML)", () => {
  const allowed = new Map([
    ["app/layout.tsx", 3], // the intro, loader and theme boot scripts (lib/opening, lib/theme): constants
    ["components/seo/JsonLd.tsx", 1], // JSON-LD built from lib/content constants (lib/seo/schema.ts), with "<" escaped
    ["components/sections/home/Matrix.tsx", 1], // headline strings from the static DATA table in the same file
  ]);
  for (const file of SOURCES()) {
    const count = (read(file).match(/dangerouslySetInnerHTML/g) ?? []).length;
    if (!count) continue;
    assert.equal(count, allowed.get(file), `${file}: new raw-HTML sink; prove its input is constant, then list it`);
  }
  assert.match(read("components/seo/JsonLd.tsx"), /__html: serializeJsonLd\(data\)/);
  assert.match(read("lib/seo/schema.ts"), /JSON\.stringify\(data\)\.replace\(\/<\/g, "\\\\u003c"\)/);
  assert.match(read("components/sections/home/Matrix.tsx"), /const DATA: Record<AnatomicalPart, SystemData> = \{/);
});

test("public forms refuse oversize input before anything is stored or sent", async () => {
  const saved = { ...process.env };
  const errors = console.error;
  console.error = () => {};
  try {
    for (const k of ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "LEAD_WEBHOOK_URL", "FORMSPREE_ENDPOINT"]) delete process.env[k];
    const { submitLead } = await loadTs("app/actions.ts");
    const data = new FormData();
    for (const [k, v] of Object.entries({ gate: "mou", consent: "yes", idem: "testkey_big000000001", name: "N".repeat(5000), email: "qa@example.test", organisation: "O", message: "M".repeat(50_000) })) data.set(k, v);
    const r = await submitLead(null, data);
    assert.equal(r.status, "invalid");
    assert.ok(r.errors.name && r.errors.message, JSON.stringify(Object.keys(r.errors)));
  } finally {
    console.error = errors;
    for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k];
    Object.assign(process.env, saved);
  }
});

test("open redirects: every 'next' address stays on this site", async () => {
  const { safeNext } = await loadTs("lib/registration/model.ts");
  const BASE = "https://blackstallion.academy/auth/confirm";
  for (const bad of ["//evil.com", "/\\evil.com", "\\\\evil.com", "https:evil.com", "/%2F%2Fevil.com", "/\t/evil.com", "/\n/evil.com", "javascript:alert(1)", "data:text/html,x", " //evil.com", "/.//evil.com"]) {
    const next = safeNext(bad, "/admin");
    assert.equal(new URL(next, BASE).origin, "https://blackstallion.academy", JSON.stringify(bad));
  }
});
