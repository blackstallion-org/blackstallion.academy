import { z } from "zod";

/**
 * The Command Center's data shape and rules (FR-015: one screen for every operation, hub-scoped, overdue > 15 minutes
 * escalated). Pure and dependency-light, so the server render, the 60-second refresh and the tests share it. Nothing here
 * touches the database. Only counts, hub names and timestamps leave the server: no child, parent or staff names, no
 * contact fields, no URLs, no camera or microchip fields.
 */

/** D20 (signed 4 Nov 2026): a care task is overdue when no proof has arrived 15 minutes after it was due. */
export const OVERDUE_GRACE_MIN = 15;
/** How often an open Command Center asks for fresh figures (owner choice, 5 Dec 2026). */
export const COMMAND_REFRESH_MS = 60_000;

/**
 * Hub status thresholds. Approved by the owner as proposed (chat, 5 Dec 2026; decision register Revision 7, CC-1): kept
 * here, in one place, so they can change without touching a screen. Critical: this many overdue care tasks at a hub, or any open CRITICAL anomaly. Attention: anything overdue,
 * any open HIGH anomaly, or a review queue at least this long.
 */
export const CC_THRESHOLDS = { criticalOverdue: 3, attentionReviewQueue: 10 } as const;

const IST_OFFSET_MS = 330 * 60_000; // India Standard Time, UTC+5:30, no daylight saving

/** Today's date in IST and the UTC instants where that IST day starts and ends (end exclusive). */
export function istDay(now: number): { date: string; startIso: string; endIso: string } {
  const shifted = new Date(now + IST_OFFSET_MS);
  const date = shifted.toISOString().slice(0, 10);
  const start = Date.parse(`${date}T00:00:00Z`) - IST_OFFSET_MS;
  return { date, startIso: new Date(start).toISOString(), endIso: new Date(start + 86_400_000).toISOString() };
}

/**
 * Overdue: not completed and more than the grace period past its scheduled time (exactly at the grace is not yet late).
 * Used for the app's care tasks (G38 does the same in SQL) and for a groom-log row that somehow has no completion time.
 */
export function isOverdue(scheduledIso: string | null, completedIso: string | null, now: number, graceMin: number = OVERDUE_GRACE_MIN): boolean {
  if (completedIso || !scheduledIso) return false;
  const due = Date.parse(scheduledIso);
  if (!Number.isFinite(due)) return false;
  return now - due > graceMin * 60_000;
}

/**
 * Logged late: a website groom log completed more than the grace period after its scheduled time. On the live database a
 * groom log row only exists once a groom has done the task (completed_time defaults to now() and the proof photo is
 * required), so the website can only see tasks done late, never tasks not done at all: those come from the app's care
 * data (G5 through G38's care.due_now) once it is connected.
 */
export function isLate(scheduledIso: string | null, completedIso: string | null, graceMin: number = OVERDUE_GRACE_MIN): boolean {
  if (!scheduledIso || !completedIso) return false;
  const due = Date.parse(scheduledIso);
  const done = Date.parse(completedIso);
  if (!Number.isFinite(due) || !Number.isFinite(done)) return false;
  return done - due > graceMin * 60_000;
}

export type HubStatus = "ok" | "attention" | "critical" | "unknown";

export type HubRow = {
  hubId: string;
  name: string;
  cadets: number | null;
  horses: number | null;
  /** Website groom logs received today, and how many of them were completed late. */
  careLogged: number | null;
  careLate: number | null;
  staffOnShift: number | null;
  anomaliesOpen: number | null;
  anomaliesCritical: number | null;
  anomaliesHigh: number | null;
  /** From the app's operations data (G38); null until that is connected. */
  appOverdue: number | null;
  appEscalated: number | null;
  checkedIn: number | null;
  reviewOpen: number | null;
  status: HubStatus;
};

/**
 * One hub's status from its numbers. Critical: the app reports this many care tasks not done 15 minutes after they were
 * due (or escalated), or a CRITICAL anomaly is open. Attention: anything overdue, care logged late, a HIGH anomaly, or a
 * long review queue. Unknown numbers never raise a status, and a hub with no known number at all is "unknown", never "OK".
 */
export function hubStatus(h: Omit<HubRow, "status" | "hubId" | "name">): HubStatus {
  const signals = [h.careLate, h.appOverdue, h.appEscalated, h.anomaliesCritical, h.anomaliesHigh, h.reviewOpen];
  if (signals.every((v) => v === null)) return "unknown";
  const overdue = Math.max(h.appOverdue ?? 0, h.appEscalated ?? 0, 0);
  if (overdue >= CC_THRESHOLDS.criticalOverdue || (h.anomaliesCritical ?? 0) > 0) return "critical";
  if (overdue > 0 || (h.careLate ?? 0) > 0 || (h.anomaliesHigh ?? 0) > 0 || (h.reviewOpen ?? 0) >= CC_THRESHOLDS.attentionReviewQueue) return "attention";
  return "ok";
}

/** A part of the screen: its figures, or why there are none. */
export type Section<T> =
  | { state: "ok"; data: T }
  | { state: "unavailable" } // the read failed or was refused: the screen says so, never a made-up zero
  | { state: "not_connected" }; // the app's database changes are not applied yet (G38 and the app deltas)

export type Scope = { kind: "all" } | { kind: "hub"; hubId: string };

/** A groom log done late (or, rarely, with no completion time: `open`). */
export type LateItem = { hubId: string; logType: string; scheduledAt: string; minutesLate: number; open: boolean };
export type AnomalyItem = { id: string; hubId: string | null; severity: string; title: string; at: string };

export type CommandSnapshot = {
  generatedAt: string;
  localDate: string;
  scope: Scope;
  hubs: HubRow[];
  care: Section<{ logged: number; late: number; items: LateItem[] }>;
  staff: Section<{ onShift: number }>;
  training: Section<{ today: number }>;
  fleet: Section<{ horses: number; cadets: number }>;
  anomalies: Section<{ open: number; bySeverity: Record<string, number>; latest: AnomalyItem[] }> | null;
  admissions: Section<{ byStatus: Record<string, number>; activeEnrolments: number; newEnquiries: number; mouOpen: number; visitsUpcoming: number }> | null;
  payments: Section<{ byStatus: Record<string, { count: number; paise: number }>; days: number }> | null;
  messaging: Section<{ failed24h: number; sent24h: number }> | null;
  ops: Section<OpsData>;
  revenue: Section<RevenueData> | null;
  /** Names of the parts that could not be loaded (or had too many rows to count here). */
  unavailable: string[];
  sample?: boolean;
};

// ---------------------------------------------------------------- G38 command_center_ops answer (validated)
const n = z.number().int().nonnegative();
const nc = z.object({ status: z.literal("not_connected") });
const ts = z.string().nullable().optional();
const careOk = z.object({ status: z.literal("ok"), total: n, pending: n, submitted: n, completed: n, due_now: n, escalated: n, escalated_high: n, oldest_escalated_at: ts });
const checkOk = z.object({ status: z.literal("ok"), session_date: z.string(), checked_in: n });
const reviewOk = z.object({ status: z.literal("ok"), open_total: n, by_kind: z.array(z.object({ kind: z.string().max(40), open: n })) });
const casesOk = z.object({ status: z.literal("ok"), open: n, oldest_open_at: ts });
const pushOk = z.object({ status: z.literal("ok"), queued: n, dead_letters: n, oldest_queued_at: ts, errors_24h: n });
const purgeOk = z.object({ status: z.literal("ok"), pending: n, dead_letters: n, oldest_pending_at: ts });
const uuid = z.string().regex(/^[0-9a-f-]{36}$/i);
const opsSchema = z.object({
  generated_at: z.string(),
  local_date: z.string(),
  scope: z.union([z.object({ kind: z.literal("all") }), z.object({ kind: z.literal("hub"), hub_id: uuid })]),
  sections: z.object({
    care: z.union([careOk, nc]),
    checkins: z.union([checkOk, nc]),
    review: z.union([reviewOk, nc]),
    billing_cases: z.union([casesOk, nc]).optional(),
    push: z.union([pushOk, nc]).optional(),
    purge: z.union([purgeOk, nc]).optional(),
    by_hub: z.array(z.object({ hub_id: uuid, care_due_now: n.optional(), care_escalated: n.optional(), checked_in: n.optional(), review_open: n.optional() })).optional(),
  }),
});
type Part<T> = T | null; // null = that part is not connected
export type OpsData = {
  /** The scope G38 says it answered for; the loader refuses an answer for a different scope. */
  scope: Scope;
  care: Part<z.infer<typeof careOk>>;
  checkins: Part<z.infer<typeof checkOk>>;
  review: Part<z.infer<typeof reviewOk>>;
  billingCases: Part<z.infer<typeof casesOk>>;
  push: Part<z.infer<typeof pushOk>>;
  purge: Part<z.infer<typeof purgeOk>>;
  byHub: Record<string, { dueNow?: number; escalated?: number; checkedIn?: number; reviewOpen?: number }>;
};

const ok = <T extends { status: string }>(v: T | { status: "not_connected" } | undefined): T | null => (v && v.status === "ok" ? (v as T) : null);

/** Validates the G38 answer. Throws on anything unexpected: the caller shows the panel as unavailable, never half-parsed data. */
export function parseOps(json: unknown): OpsData {
  const v = opsSchema.parse(json);
  const s = v.sections;
  return {
    scope: v.scope.kind === "all" ? { kind: "all" } : { kind: "hub", hubId: v.scope.hub_id },
    care: ok(s.care), checkins: ok(s.checkins), review: ok(s.review),
    billingCases: ok(s.billing_cases), push: ok(s.push), purge: ok(s.purge),
    byHub: Object.fromEntries((s.by_hub ?? []).map((h) => [h.hub_id, { dueNow: h.care_due_now, escalated: h.care_escalated, checkedIn: h.checked_in, reviewOpen: h.review_open }])),
  };
}
/** True when not one app section is connected (the whole panel reads "not connected yet"). */
export const opsAllDisconnected = (o: OpsData) => !o.care && !o.checkins && !o.review && !o.billingCases && !o.push && !o.purge;

// ---------------------------------------------------------------- G18 billing_revenue_summary answer (FR-016, provisional)
const money = z.object({ orders: n, paise: n });
const revenueSchema = z.object({
  provisional: z.boolean(),
  months: z.array(z.object({ month: z.string().regex(/^\d{4}-\d{2}$/), totals: z.object({ paid: money, pending: money, failed: money, refunded: money }) })),
  total: z.object({ paid: money, pending: money, failed: money, refunded: money, refundedPaise: n.optional() }),
});
export type RevenueData = { provisional: true; months: { month: string; paidPaise: number }[]; paidPaise: number; pendingPaise: number; failedOrders: number; refundedPaise: number };

/** Always labelled provisional on screen, whatever the answer says: the accounting rules are not signed (FR-016). */
export function parseRevenue(json: unknown): RevenueData {
  const v = revenueSchema.parse(json);
  return {
    provisional: true,
    months: v.months.map((m) => ({ month: m.month, paidPaise: m.totals.paid.paise })),
    paidPaise: v.total.paid.paise, pendingPaise: v.total.pending.paise, failedOrders: v.total.failed.orders, refundedPaise: v.total.refundedPaise ?? v.total.refunded.paise,
  };
}

/** PostgREST / PostgreSQL codes for "this function does not exist here" (the app's changes are not applied). */
export function isMissingFunction(error: unknown): boolean {
  const code = typeof error === "object" && error !== null ? (error as { code?: unknown }).code : undefined;
  return code === "PGRST202" || code === "42883";
}

/** "₹1,23,456" from paise, Indian grouping. */
export function rupees(paise: number): string {
  return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
}

/** Counts of an array of string values. */
export function tally(values: readonly (string | null | undefined)[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const v of values) if (v) out[v] = (out[v] ?? 0) + 1;
  return out;
}
