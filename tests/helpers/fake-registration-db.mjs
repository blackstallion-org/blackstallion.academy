// In-memory stand-in for the live registration schema (supabase/live/migrations/20261104001400), used by the journey test.
// It answers the small part of the PostgREST query builder the registration code uses, and it enforces the same column
// grants as the real database: the grant lines are read from the migration itself, so an action that writes a column the
// applicant may not write fails here exactly as it would on the live project (SQLSTATE 42501). Nothing here talks to a network.
import { readFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { root } from "./load-ts.mjs";

const MIGRATION = "supabase/live/migrations/20261104001400_registration_admissions.sql";

/** { table: { insert: Set(columns), update: Set(columns) } } for the `authenticated` role, from the migration's grant lines. */
export function columnGrants() {
  const sql = readFileSync(path.join(root, MIGRATION), "utf8");
  const grants = {};
  for (const m of sql.matchAll(/grant (insert|update) \(([^)]+)\) on public\.(\w+) to authenticated;/g)) {
    const [, verb, cols, table] = m;
    (grants[table] ??= {})[verb] = new Set(cols.split(",").map((c) => c.trim()));
  }
  return grants;
}

const denied = (verb, table, col) => ({ code: "42501", message: `permission denied for table ${table} (${verb} ${col})` });

/** A fresh database with one open programme, and an auth service with one pending sign-up flow. */
export function createRegistrationDb({ today = new Date("2026-12-08T00:00:00Z") } = {}) {
  const grants = columnGrants();
  const tables = {
    users: [], member_accounts: [], guardian_children: [], programs: [], school_hubs: [], applications: [],
    application_documents: [], application_events: [], payment_records: [], notification_log: [], consent_records: [],
  };
  tables.programs.push({ id: randomUUID(), name: "Core Cadets", active: true, min_age: 6, max_age: 17, enrolment_fee_paise: 1250000, gst_rate: 0.18 });
  const auth = { users: [], session: null, pendingCodes: new Map(), sentMail: [] };
  let refSeq = 0;

  function client({ admin = false } = {}) {
    const uid = () => auth.session?.userId ?? null;
    const visible = (table, row) => {
      if (admin) return true;
      if (table === "users") return row.id === uid();
      if (table === "guardian_children") return row.guardian_id === uid();
      if (table === "applications") return row.applicant_id === uid();
      return true;
    };

    function builder(table) {
      const filters = [];
      let op = { kind: "select" };
      let single = null; // "single" | "maybe"
      let limit = Infinity;
      let selected = false;
      const run = () => {
        const rows = tables[table];
        if (!rows) return { data: null, error: { code: "42P01", message: `relation ${table} does not exist` } };
        const match = (r) => visible(table, r) && filters.every(([c, v]) => r[c] === v);
        if (op.kind === "insert") {
          const list = Array.isArray(op.values) ? op.values : [op.values];
          if (!admin && grants[table]?.insert) for (const v of list) for (const c of Object.keys(v)) if (!grants[table].insert.has(c)) return { data: null, error: denied("insert", table, c) };
          const made = list.map((v) => withDefaults(table, v));
          rows.push(...made);
          return finish(made);
        }
        if (op.kind === "update") {
          if (!admin && grants[table]?.update) for (const c of Object.keys(op.values)) if (!grants[table].update.has(c)) return { data: null, error: denied("update", table, c) };
          const hit = rows.filter(match).filter((r) => admin || table !== "applications" || ["draft", "info_required"].includes(r.status));
          for (const r of hit) Object.assign(r, op.values);
          return finish(hit);
        }
        return finish(rows.filter(match).slice(0, limit));
      };
      const finish = (list) => {
        const data = list.map((r) => ({ ...r, ...embeds(table, r) }));
        if (single === "single") return data.length === 1 ? { data: data[0], error: null } : { data: null, error: { code: "PGRST116", message: "not one row" } };
        if (single === "maybe") return { data: data[0] ?? null, error: null };
        return { data: op.kind === "select" || selected ? data : null, error: null };
      };
      const b = {
        select() { selected = true; return b; },
        insert(values) { op = { kind: "insert", values }; return b; },
        update(values) { op = { kind: "update", values }; return b; },
        eq(c, v) { filters.push([c, v]); return b; },
        order() { return b; },
        limit(n) { limit = n; return b; },
        single() { single = "single"; return Promise.resolve(run()); },
        maybeSingle() { single = "maybe"; return Promise.resolve(run()); },
        then(resolve, reject) { return Promise.resolve(run()).then(resolve, reject); },
      };
      return b;
    }

    function withDefaults(table, v) {
      const base = { id: randomUUID(), created_at: today.toISOString(), ...v };
      if (table === "guardian_children") return { guardian_id: uid(), cadet_id: null, ...base };
      if (table === "applications") return { applicant_id: uid(), status: "draft", reference: `APP-26-${String(++refSeq).padStart(5, "0")}`, fee_paise: null, payment_status: "not_required", submitted_at: null, info_request: null, ...base };
      return base;
    }

    function embeds(table, r) {
      if (table !== "applications") return {};
      const child = tables.guardian_children.find((c) => c.id === r.child_id);
      const program = tables.programs.find((p) => p.id === r.program_id);
      return { guardian_children: child ? { first_name: child.first_name, last_name: child.last_name } : null, programs: program ? { name: program.name, gst_rate: program.gst_rate } : null, school_hubs: null };
    }

    async function rpc(name, args) {
      if (name !== "application_submit") return { data: null, error: { code: "42883", message: `function ${name} does not exist` } };
      const me = uid();
      if (!me) return { data: null, error: { code: "42501", message: "sign in first" } };
      const a = tables.applications.find((x) => x.id === args.p_application);
      if (!a || a.applicant_id !== me) return { data: null, error: { code: "P0002", message: "application not found" } };
      if (!["draft", "info_required"].includes(a.status)) return { data: null, error: { code: "22023", message: "this application cannot be submitted now" } };
      if (!auth.users.find((u) => u.id === me)?.email_confirmed_at) return { data: null, error: { code: "42501", message: "confirm your e-mail address first" } };
      if (a.kind === "cadet" && !tables.application_documents.some((d) => d.application_id === a.id && d.doc_type === "proof_of_age")) return { data: null, error: { code: "22023", message: "documents still needed: proof_of_age" } };
      a.status = "submitted";
      a.submitted_at = today.toISOString();
      a.consent_version = args.p_consent_version;
      return { data: "submitted", error: null };
    }

    return {
      from: builder,
      rpc,
      auth: {
        async signUp({ email, options }) {
          const user = { id: randomUUID(), email, email_confirmed_at: null, user_metadata: options?.data ?? {} };
          auth.users.push(user);
          // the database trigger gives every new sign-up an operations row (role PARENT on the live project)
          tables.users.push({ id: user.id, email, full_name: user.user_metadata.full_name ?? "", role: "PARENT" });
          const code = randomUUID();
          auth.pendingCodes.set(code, user.id);
          auth.sentMail.push({ to: email, link: `${options?.emailRedirectTo}&code=${code}` });
          return { data: { user, session: null }, error: null };
        },
        async exchangeCodeForSession(code) {
          const userId = auth.pendingCodes.get(code);
          if (!userId) return { data: {}, error: { message: "invalid code" } };
          auth.pendingCodes.delete(code);
          auth.users.find((u) => u.id === userId).email_confirmed_at = today.toISOString();
          auth.session = { userId };
          return { data: { session: auth.session }, error: null };
        },
        async getUser() {
          const user = auth.users.find((u) => u.id === auth.session?.userId) ?? null;
          return { data: { user }, error: null };
        },
        async signOut() { auth.session = null; return { error: null }; },
      },
    };
  }

  return { tables, auth, client, adminClient: () => client({ admin: true }) };
}
