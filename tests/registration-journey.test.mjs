// The whole parent journey, end to end, against an in-memory copy of the live registration schema (Lane 5, 8 Dec 2026):
// create an account → open the confirmation link → add a child → start, edit and submit a cadet application → read its
// status → after approval, the fee step says online payment is not switched on. The real server actions, the real
// /auth/confirm route, the real account guard and the real (unconfigured) Razorpay module run; only Supabase, next/headers
// and next/cache are stand-ins. The fake database enforces the migration's column grants (tests/helpers/fake-registration-db.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTs, loadTsWith } from "./helpers/load-ts.mjs";
import { createRegistrationDb } from "./helpers/fake-registration-db.mjs";

const SWAPS = {
  "next/headers": "tests/helpers/fake-next-headers.mjs",
  "next/cache": "tests/helpers/fake-next-cache.mjs",
  "@/lib/supabase/server": "tests/helpers/fake-supabase-server.mjs",
  "@/lib/supabase/admin": "tests/helpers/fake-supabase-admin.mjs",
};
const form = (fields) => { const d = new FormData(); for (const [k, v] of Object.entries(fields)) if (v !== undefined) d.set(k, v); return d; };
const redirectOf = (e) => (/NEXT_REDIRECT/.test(String(e?.message ?? e)) ? String(e.digest ?? "").split(";")[2] : null);
async function expectRedirect(promise) {
  let value;
  try { value = await promise; } catch (e) { const to = redirectOf(e); if (to) return to; throw e; }
  assert.fail(`expected a redirect, got ${JSON.stringify(value)}`);
}

for (const key of ["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET"]) delete process.env[key];

const ACCOUNT = await loadTsWith("app/account/actions.ts", SWAPS);
const ENROL = await loadTsWith("app/enroll/actions.ts", SWAPS);
const CONFIRM = await loadTsWith("app/auth/confirm/route.ts", SWAPS);
const { NextRequest } = await import("next/server.js");
const MODEL = await loadTs("lib/registration/model.ts");
const RAZORPAY = await loadTs("lib/registration/razorpay.ts");

test("a parent registers, confirms, adds a child, applies, follows the status and meets the switched-off payment step", async () => {
  const db = createRegistrationDb();
  const supabase = db.client();
  supabase.storage = { from: () => ({ upload: async () => ({ data: {}, error: null }), remove: async () => ({ error: null }) }) };
  globalThis.__bsahTest = { headers: { "x-forwarded-for": "198.51.100.41", host: "example.test", "x-forwarded-proto": "https" }, supabase, admin: null };

  // 1. Create the account: the answer asks the parent to confirm the e-mail address; no session yet.
  const created = await ACCOUNT.createAccount(null, form({
    kind: "parent", email: "parent@example.test", password: "a-long-pass-phrase-42", confirm: "a-long-pass-phrase-42",
    full_name: "Test Parent", consent: "yes", website: "",
  }));
  assert.match(created?.notice ?? "", /confirm the address/);
  assert.equal(db.auth.sentMail.length, 1);
  const link = new URL(db.auth.sentMail[0].link);
  assert.equal(link.pathname, "/auth/confirm");
  assert.equal(link.searchParams.get("via"), "signup");

  // Before confirming, the enrolment pages send the visitor to sign in.
  assert.match(await expectRedirect(ENROL.addChild(null, form({}))), /^\/login\?next=/);

  // 2. Open the confirmation link: the session starts and the parent lands on the registration dashboard (live schema).
  const res = await CONFIRM.GET(new NextRequest(`https://example.test/auth/confirm?via=signup&code=${link.searchParams.get("code")}`));
  assert.equal(new URL(res.headers.get("location")).pathname, "/sovereign");

  // 3. Add a child (the database fills in the guardian).
  const child = await ENROL.addChild(null, form({ first_name: "Asha", last_name: "Rao", date_of_birth: "2016-05-01", riding_experience: "none" }));
  assert.equal(child?.error, undefined, child?.error);
  assert.match(child.notice, /Asha is on your account/);
  const [kid] = db.tables.guardian_children;
  assert.equal(kid.guardian_id, db.auth.session.userId);

  // 4. Start the cadet application.
  const program = db.tables.programs[0];
  const answers = { kind: "cadet", child_id: kid.id, program_id: program.id, relationship: "mother", preferred_days: "weekends",
    emergency_contact_name: "Ravi Rao", emergency_contact_phone: "+919876543210", how_heard: "school", website: "" };
  const to = await expectRedirect(ENROL.saveApplication(null, form(answers)));
  const [app] = db.tables.applications;
  assert.equal(to, `/enroll/status/${app.id}`);
  assert.equal(app.status, "draft");
  assert.equal(app.kind, "cadet");

  // 5. Edit the draft. The database only lets an applicant change child, programme, hub and answers: the edit must not
  //    try to write `kind` (it did before 8 Dec 2026 and every edit was refused).
  const edited = await expectRedirect(ENROL.saveApplication(null, form({ ...answers, application_id: app.id, preferred_days: "either" })));
  assert.equal(edited, `/enroll/status/${app.id}`);
  assert.equal(app.payload.preferred_days, "either");

  // 6. Upload proof of age, then submit with consent.
  const pdf = new File([new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37, 0x0a, 0, 0, 0, 0, 0, 0, 0])], "birth-certificate.pdf", { type: "application/pdf" });
  const up = await ENROL.uploadDocument(null, form({ application_id: app.id, doc_type: "proof_of_age", file: pdf }));
  assert.equal(up?.error, undefined, up?.error);
  const noConsent = await ENROL.submitApplication(null, form({ application_id: app.id }));
  assert.equal(noConsent.field, "consent");
  const sent = await ENROL.submitApplication(null, form({ application_id: app.id, consent: "on" }));
  assert.equal(sent?.error, undefined, sent?.error);
  assert.match(sent.notice, /Submitted/);

  // 7. The status the parent sees.
  assert.equal(app.status, "submitted");
  assert.equal(MODEL.STATUS_INFO[app.status].label, "Submitted");
  assert.equal(MODEL.isEditable(app.status), false);
  const late = await ENROL.saveApplication(null, form({ ...answers, application_id: app.id }));
  assert.match(late?.error ?? "", /can no longer be edited/);

  // 8. Admissions approves it with a fee. The parent's fee step: Razorpay keys are not set, so payment is switched off.
  Object.assign(app, { status: "approved", fee_paise: program.enrolment_fee_paise, payment_status: "pending" });
  assert.equal(RAZORPAY.razorpayConfigured(), false);
  const pay = await ENROL.startPayment(null, form({ application_id: app.id }));
  assert.equal(pay?.error, "Online payment is not switched on yet. The academy will contact you about the fee.");
  assert.equal(db.tables.payment_records.length, 0, "no payment record is made while payment is off");
});

test("an unconfirmed address cannot submit, and the database's reason reaches the parent in plain words", async () => {
  const db = createRegistrationDb();
  const supabase = db.client();
  globalThis.__bsahTest = { headers: { "x-forwarded-for": "198.51.100.42", host: "example.test" }, supabase, admin: null };
  await ACCOUNT.createAccount(null, form({ kind: "parent", email: "late@example.test", password: "a-long-pass-phrase-42", confirm: "a-long-pass-phrase-42", full_name: "Late Parent", consent: "yes" }));
  db.auth.session = { userId: db.auth.users[0].id }; // signed in (e.g. by phone) without confirming the e-mail
  await ENROL.addChild(null, form({ first_name: "Kiran", last_name: "Das", date_of_birth: "2015-01-01" }));
  const kid = db.tables.guardian_children[0];
  await expectRedirect(ENROL.saveApplication(null, form({ kind: "cadet", child_id: kid.id, program_id: db.tables.programs[0].id, relationship: "father", preferred_days: "weekends", emergency_contact_name: "A B", emergency_contact_phone: "+919876543211", how_heard: "friend" })));
  db.tables.application_documents.push({ id: "d1", application_id: db.tables.applications[0].id, doc_type: "proof_of_age" });
  const res = await ENROL.submitApplication(null, form({ application_id: db.tables.applications[0].id, consent: "on" }));
  assert.match(res?.error ?? "", /confirm your e-mail/i);
  assert.equal(db.tables.applications[0].status, "draft");
});

test("the fake database refuses a column the live grants do not allow (guards the journey test itself)", async () => {
  const db = createRegistrationDb();
  const c = db.client();
  db.auth.session = { userId: "u-1" };
  const ins = await c.from("applications").insert({ kind: "cadet", payload: {} }).select("id").single();
  assert.equal(ins.error, null);
  const bad = await c.from("applications").update({ kind: "staff", payload: {} }).eq("id", ins.data.id).select("id");
  assert.equal(bad.error?.code, "42501");
});
