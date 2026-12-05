import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { logAdminError } from "@/lib/admin/server";
import {
  hubStatus, isMissingFunction, isOverdue, istDay, opsAllDisconnected, parseOps, parseRevenue, tally,
  type AnomalyItem, type CommandSnapshot, type HubRow, type OpsData, type OverdueItem, type RevenueData, type Scope, type Section,
} from "@/lib/admin/command-center";

/**
 * One round of reads for the Command Center, run as the signed-in user (their client, their Row Level Security).
 * - Hub scope (a hub administrator): only the tables live RLS lets a hub admin read for their own hub, each also filtered
 *   to that hub here; the owner-only panels are not requested at all (and RLS would refuse them anyway).
 * - All scope (SUPER_ADMIN): every hub, plus the owner-only panels.
 * Each read stands alone: if one is refused or missing, that panel says so and the rest still shows. The app's
 * operations data comes from one read-only database function (G38 command_center_ops); where it is not installed yet
 * the panel reads "not connected yet". Only counts, hub names, anomaly titles and timestamps are returned.
 */

const ROW_CAP = 5000;
type Rows<T> = { data: T[] | null; error: unknown };
type Count = { count: number | null; error: unknown };

function rows<T>(label: string, res: Rows<T>, unavailable: Set<string>): T[] | null {
  if (res.error) {
    logAdminError(`admin.command_${label}_failed`, res.error);
    unavailable.add(label);
    return null;
  }
  return res.data ?? [];
}
function counted(label: string, res: Count, unavailable: Set<string>): number | null {
  if (res.error) {
    logAdminError(`admin.command_${label}_failed`, res.error);
    unavailable.add(label);
    return null;
  }
  return res.count ?? 0;
}
const sec = <T,>(data: T | null): Section<T> => (data === null ? { state: "unavailable" } : { state: "ok", data });
const byHub = (list: readonly { hub_id: string | null }[] | null, hubId: string) => (list ? list.filter((r) => r.hub_id === hubId).length : null);

type HubRec = { id: string; school_name: string | null; is_active: boolean | null };
type LogRec = { hub_id: string | null; log_type: string | null; scheduled_time: string | null; completed_time: string | null };
type HubOnly = { hub_id: string | null };
type TrainingRec = { id: string; cadets: { hub_id: string | null } | { hub_id: string | null }[] | null };
type AnomalyRec = { id: string; hub_id: string | null; severity: string | null; title: string | null; created_at: string };
type PaymentRec = { status: string | null; amount_paise: number | null };
type StatusRec = { status: string | null };

export async function loadCommandCenter(supabase: SupabaseClient, scope: Scope, now: number = Date.now()): Promise<CommandSnapshot> {
  const unavailable = new Set<string>();
  const day = istDay(now);
  const owner = scope.kind === "all";
  // Narrows a query to the hub in scope (on top of RLS). Typed loosely on purpose: the Supabase builder types are too deep
  // for a generic constraint (TS2589), and every caller passes a plain filter builder.
  type Filterable = { eq: (c: string, v: string) => unknown };
  const hubF = <Q,>(q: Q, col = "hub_id"): Q => (scope.kind === "hub" ? ((q as unknown as Filterable).eq(col, scope.hubId) as Q) : q);
  const head = (table: string) => supabase.from(table).select("id", { count: "exact", head: true });
  const since = (ms: number) => new Date(now - ms).toISOString();
  const skip = Promise.resolve(null);

  const [hubsR, logsR, staffR, trainR, horsesR, cadetsR, anomR, appsR, enrolR, leadsR, mouR, visitsR, payR, notifR, opsR, revR] = await Promise.all([
    hubF(supabase.from("school_hubs").select("id, school_name, is_active"), "id").limit(ROW_CAP),
    hubF(supabase.from("groom_daily_logs").select("hub_id, log_type, scheduled_time, completed_time"))
      .gte("scheduled_time", day.startIso).lt("scheduled_time", day.endIso).limit(ROW_CAP + 1),
    hubF(supabase.from("staff_attendance").select("hub_id")).is("punch_out_time", null).gte("punch_in_time", since(86_400_000)).limit(ROW_CAP),
    hubF(supabase.from("training_sessions").select("id, cadets!inner(hub_id)").eq("session_date", day.date), "cadets.hub_id").limit(ROW_CAP),
    hubF(supabase.from("equine_fleet").select("hub_id")).eq("is_active", true).limit(ROW_CAP),
    hubF(supabase.from("cadets").select("hub_id")).limit(ROW_CAP * 4),
    owner ? supabase.from("system_anomalies").select("id, hub_id, severity, title, created_at").eq("resolved", false).order("created_at", { ascending: false }).limit(500) : skip,
    owner ? supabase.from("applications").select("status").limit(ROW_CAP * 4) : skip,
    owner ? head("enrollments").eq("status", "active") : skip,
    owner ? head("onboarding_leads").eq("status", "new") : skip,
    owner ? head("mou_requests").in("status", ["PENDING", "REVIEWING"]) : skip,
    owner ? head("executive_appointments").gte("preferred_date", day.date).in("status", ["SCHEDULED", "CONFIRMED"]) : skip,
    owner ? supabase.from("payment_records").select("status, amount_paise").gte("created_at", since(30 * 86_400_000)).limit(ROW_CAP * 4) : skip,
    owner ? supabase.from("notification_log").select("status").gte("created_at", since(86_400_000)).limit(ROW_CAP * 4) : skip,
    supabase.rpc("command_center_ops", scope.kind === "hub" ? { p_hub: scope.hubId } : {}),
    owner ? supabase.rpc("billing_revenue_summary", { p_months: 6 }) : skip,
  ]);

  const hubs = rows<HubRec>("hubs", hubsR as Rows<HubRec>, unavailable);
  const logs = rows<LogRec>("care", logsR as Rows<LogRec>, unavailable);
  const staff = rows<HubOnly>("staff", staffR as Rows<HubOnly>, unavailable);
  const training = rows<TrainingRec>("training", trainR as Rows<TrainingRec>, unavailable);
  const horses = rows<HubOnly>("horses", horsesR as Rows<HubOnly>, unavailable);
  const cadets = rows<HubOnly>("cadets", cadetsR as Rows<HubOnly>, unavailable);
  const anomalies = anomR ? rows<AnomalyRec>("anomalies", anomR as Rows<AnomalyRec>, unavailable) : null;

  // care (website-era groom logs): overdue = not completed 15 minutes after the scheduled time (D20)
  const careLogs = logs ? logs.slice(0, ROW_CAP) : null;
  const overdueLogs = careLogs ? careLogs.filter((l) => isOverdue(l.scheduled_time, l.completed_time, now)) : null;
  const items: OverdueItem[] = (overdueLogs ?? [])
    .map((l) => ({ hubId: l.hub_id ?? "", logType: l.log_type ?? "", scheduledAt: l.scheduled_time ?? "", minutesLate: Math.floor((now - Date.parse(l.scheduled_time ?? "")) / 60_000) }))
    .sort((a, b) => b.minutesLate - a.minutesLate).slice(0, 20);

  // the app's operations (G38): not connected until the owner applies it
  let ops: Section<OpsData> = { state: "unavailable" };
  const opsRes = opsR as { data: unknown; error: unknown };
  if (opsRes.error) {
    if (isMissingFunction(opsRes.error)) ops = { state: "not_connected" };
    else { logAdminError("admin.command_ops_failed", opsRes.error); unavailable.add("ops"); }
  } else {
    try {
      const parsed = parseOps(opsRes.data);
      ops = opsAllDisconnected(parsed) ? { state: "not_connected" } : { state: "ok", data: parsed };
    } catch {
      logAdminError("admin.command_ops_shape", { code: "shape" });
      unavailable.add("ops");
    }
  }
  const opsData = ops.state === "ok" ? ops.data : null;

  let revenue: Section<RevenueData> | null = null;
  if (owner) {
    const r = revR as { data: unknown; error: unknown };
    if (r.error) {
      if (isMissingFunction(r.error)) revenue = { state: "not_connected" };
      else { logAdminError("admin.command_revenue_failed", r.error); unavailable.add("revenue"); revenue = { state: "unavailable" }; }
    } else {
      try { revenue = { state: "ok", data: parseRevenue(r.data) }; }
      catch { logAdminError("admin.command_revenue_shape", { code: "shape" }); unavailable.add("revenue"); revenue = { state: "unavailable" }; }
    }
  }

  // one row per hub in scope
  const hubList = (hubs ?? []).filter((h) => (scope.kind === "hub" ? h.id === scope.hubId : h.is_active !== false));
  if (scope.kind === "hub" && !hubList.length) hubList.push({ id: scope.hubId, school_name: null, is_active: true });
  const trainingHub = (t: TrainingRec) => (Array.isArray(t.cadets) ? t.cadets[0]?.hub_id : t.cadets?.hub_id) ?? null;
  const hubRows: HubRow[] = hubList
    .map((h) => {
      const app = opsData?.byHub[h.id];
      const single = scope.kind === "hub" && opsData;
      const open = anomalies ? anomalies.filter((a) => a.hub_id === h.id) : null;
      const base = {
        cadets: byHub(cadets, h.id),
        horses: byHub(horses, h.id),
        careDue: careLogs ? careLogs.filter((l) => l.hub_id === h.id).length : null,
        careOverdue: overdueLogs ? overdueLogs.filter((l) => l.hub_id === h.id).length : null,
        staffOnShift: byHub(staff, h.id),
        anomaliesOpen: open ? open.length : null,
        anomaliesCritical: open ? open.filter((a) => a.severity === "CRITICAL").length : null,
        anomaliesHigh: open ? open.filter((a) => a.severity === "HIGH").length : null,
        appOverdue: single ? (opsData.care?.due_now ?? null) : (app?.dueNow ?? null),
        appEscalated: single ? (opsData.care?.escalated ?? null) : (app?.escalated ?? null),
        checkedIn: single ? (opsData.checkins?.checked_in ?? null) : (app?.checkedIn ?? null),
        reviewOpen: single ? (opsData.review?.open_total ?? null) : (app?.reviewOpen ?? null),
      };
      return { hubId: h.id, name: h.school_name?.trim() || "Unnamed hub", ...base, status: hubStatus(base) };
    })
    .sort((a, b) => rank(b.status) - rank(a.status) || a.name.localeCompare(b.name));

  const latest: AnomalyItem[] = (anomalies ?? []).slice(0, 10).map((a) => ({
    id: a.id, hubId: a.hub_id, severity: a.severity ?? "LOW", title: (a.title ?? "").slice(0, 120), at: a.created_at,
  }));
  const payRows = owner && payR ? rows<PaymentRec>("payments", payR as Rows<PaymentRec>, unavailable) : null;
  const payments: Record<string, { count: number; paise: number }> = {};
  for (const p of payRows ?? []) {
    const k = p.status ?? "UNKNOWN";
    payments[k] = { count: (payments[k]?.count ?? 0) + 1, paise: (payments[k]?.paise ?? 0) + Math.max(0, p.amount_paise ?? 0) };
  }
  const notif = owner && notifR ? rows<StatusRec>("messaging", notifR as Rows<StatusRec>, unavailable) : null;
  const apps = owner && appsR ? rows<StatusRec>("applications", appsR as Rows<StatusRec>, unavailable) : null;
  const enrol = owner && enrolR ? counted("enrolments", enrolR as Count, unavailable) : null;
  const leads = owner && leadsR ? counted("enquiries", leadsR as Count, unavailable) : null;
  const mou = owner && mouR ? counted("mou", mouR as Count, unavailable) : null;
  const visits = owner && visitsR ? counted("visits", visitsR as Count, unavailable) : null;
  const admissionsOk = apps !== null && enrol !== null && leads !== null && mou !== null && visits !== null;

  return {
    generatedAt: new Date(now).toISOString(),
    localDate: day.date,
    scope,
    hubs: hubRows,
    care: careLogs && overdueLogs
      ? { state: "ok", data: { scheduled: careLogs.length, completed: careLogs.filter((l) => l.completed_time).length, overdue: overdueLogs.length, items, truncated: (logs?.length ?? 0) > ROW_CAP } }
      : { state: "unavailable" },
    staff: sec(staff ? { onShift: staff.length } : null),
    training: sec(training ? { today: training.filter((t) => scope.kind === "all" || trainingHub(t) === scope.hubId).length } : null),
    fleet: sec(horses && cadets ? { horses: horses.length, cadets: cadets.length } : null),
    anomalies: owner ? sec(anomalies ? { open: anomalies.length, bySeverity: tally(anomalies.map((a) => a.severity)), latest } : null) : null,
    admissions: owner
      ? sec(admissionsOk ? { byStatus: tally(apps.map((a) => a.status)), activeEnrolments: enrol, newEnquiries: leads, mouOpen: mou, visitsUpcoming: visits } : null)
      : null,
    payments: owner ? sec(payRows ? { byStatus: payments, days: 30 } : null) : null,
    messaging: owner ? sec(notif ? { failed24h: notif.filter((x) => x.status === "failed").length, sent24h: notif.filter((x) => x.status === "sent").length } : null) : null,
    ops,
    revenue,
    unavailable: [...unavailable].sort(),
  };
}

const rank = (s: HubRow["status"]) => (s === "critical" ? 2 : s === "attention" ? 1 : 0);
