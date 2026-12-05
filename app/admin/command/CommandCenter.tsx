"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, CircleHelp, CircleSlash, Info, OctagonAlert, PlugZap, RefreshCw } from "lucide-react";
import {
  COMMAND_REFRESH_MS, OVERDUE_GRACE_MIN, rupees,
  type CommandSnapshot, type HubRow, type HubStatus, type Section,
} from "@/lib/admin/command-center";
import { cn } from "@/lib/utils";

type LiveState = "live" | "retrying" | "paused";
const MAX_BACKOFF_MS = 5 * 60_000;

/**
 * Keeps the snapshot fresh: every 60 seconds while the tab is visible, at once when it comes back, never two calls at
 * once; on a failure it keeps the figures it has, says "retrying" and backs off (doubling, up to five minutes).
 */
function useLiveCommand(initial: CommandSnapshot, refresh: () => Promise<CommandSnapshot>) {
  const [snapshot, setSnapshot] = useState(initial);
  const [state, setState] = useState<LiveState>("live");
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const failures = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const run = useRef<() => void>(() => {});

  useEffect(() => {
    let stopped = false;
    const schedule = (ms: number) => {
      if (timer.current) clearTimeout(timer.current);
      if (!stopped) timer.current = setTimeout(() => run.current(), ms);
    };
    run.current = async () => {
      if (stopped || inFlight.current) return;
      if (document.hidden) { setState("paused"); return; }
      inFlight.current = true; setBusy(true);
      try {
        const next = await refresh();
        if (stopped) return;
        failures.current = 0; setSnapshot(next); setState("live"); schedule(COMMAND_REFRESH_MS);
      } catch {
        if (stopped) return;
        failures.current += 1; setState("retrying");
        schedule(Math.min(MAX_BACKOFF_MS, COMMAND_REFRESH_MS * 2 ** failures.current));
      } finally {
        inFlight.current = false; setBusy(false);
      }
    };
    const onVisible = () => {
      if (document.hidden) { if (timer.current) clearTimeout(timer.current); setState("paused"); }
      else run.current();
    };
    document.addEventListener("visibilitychange", onVisible);
    schedule(COMMAND_REFRESH_MS);
    return () => { stopped = true; if (timer.current) clearTimeout(timer.current); document.removeEventListener("visibilitychange", onVisible); };
  }, [refresh]);

  const refreshNow = useCallback(() => run.current(), []);
  return { snapshot, state, busy, refreshNow };
}

const istTime = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));
const istDateTime = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));
const num = (v: number | null | undefined) => (v === null || v === undefined ? "–" : v.toLocaleString("en-IN"));

const STATUS: Record<HubStatus, { word: string; Icon: typeof CheckCircle2; tone: string }> = {
  ok: { word: "OK", Icon: CheckCircle2, tone: "text-brass" },
  attention: { word: "Attention", Icon: AlertTriangle, tone: "text-copper" },
  critical: { word: "Critical", Icon: OctagonAlert, tone: "text-blood" },
  unknown: { word: "Unknown", Icon: CircleHelp, tone: "text-dust" },
};

/** Anomaly severity: icon and word; LOW and MEDIUM get a neutral "info" icon, never the green OK check. */
const SEVERITY = (sev: string) =>
  sev === "CRITICAL" ? STATUS.critical : sev === "HIGH" ? STATUS.attention : { word: sev, Icon: Info, tone: "text-sand" };

/** Status is always an icon and a word, never colour alone. */
function StatusBadge({ status }: { status: HubStatus }) {
  const s = STATUS[status];
  return <span className={cn("t-ui inline-flex items-center gap-1.5 text-sm font-semibold", s.tone)}><s.Icon className="h-4 w-4" aria-hidden />{s.word}</span>;
}

function Panel({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="plate border border-line bg-ember p-5">
      <h2 className="label text-dust">{title}</h2>
      {note && <p className="t-ui mt-1 text-xs text-dust">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** What a panel shows when it has no figures: the reason, in words, with an icon. */
function Missing({ state }: { state: "unavailable" | "not_connected" }) {
  return state === "not_connected" ? (
    <p className="t-ui flex items-start gap-2 text-sm text-sand"><PlugZap className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span><strong className="text-bone">Not connected yet.</strong> This comes from the mobile app&apos;s operations data, which is switched on when the owner approves the app&apos;s database changes.</span></p>
  ) : (
    <p className="t-ui flex items-start gap-2 text-sm text-blood"><CircleSlash className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>Could not be loaded just now. The other panels are unaffected; it will try again at the next refresh.</span></p>
  );
}

function Body<T>({ section, children }: { section: Section<T>; children: (data: T) => ReactNode }) {
  return section.state === "ok" ? <>{children(section.data)}</> : <Missing state={section.state} />;
}

function Stat({ label, value, sub, money = false }: { label: string; value: ReactNode; sub?: ReactNode; money?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="label text-dust">{label}</dt>
      <dd className={cn("t-voice mt-1 whitespace-nowrap text-bone tabular-nums", money ? "text-xl sm:text-2xl" : "text-3xl")}>{value}</dd>
      {sub && <dd className="t-ui mt-1 text-xs text-dust">{sub}</dd>}
    </div>
  );
}

type Alert = { tone: "critical" | "attention"; text: string };

function alerts(s: CommandSnapshot): Alert[] {
  const out: Alert[] = [];
  const hubName = new Map(s.hubs.map((h) => [h.hubId, h.name]));
  if (s.unavailable.length > 0)
    out.push({ tone: "attention", text: `${s.unavailable.length} ${s.unavailable.length === 1 ? "part" : "parts"} of this screen could not be loaded (${s.unavailable.join(", ")}): the figures shown may be incomplete.` });
  if (s.care.state === "ok" && s.care.data.late > 0)
    out.push({ tone: "attention", text: `${s.care.data.late} care ${s.care.data.late === 1 ? "task was" : "tasks were"} logged more than ${OVERDUE_GRACE_MIN} minutes late today (groom logs).` });
  if (s.ops.state === "ok" && s.ops.data.care) {
    const c = s.ops.data.care;
    if (c.escalated > 0) out.push({ tone: c.escalated_high > 0 ? "critical" : "attention", text: `${c.escalated} overdue care ${c.escalated === 1 ? "task has" : "tasks have"} been escalated by the app${c.escalated_high ? ` (${c.escalated_high} high priority)` : ""}.` });
    else if (c.due_now > 0) out.push({ tone: "attention", text: `${c.due_now} app care ${c.due_now === 1 ? "task is" : "tasks are"} past due plus ${OVERDUE_GRACE_MIN} minutes.` });
  }
  if (s.anomalies?.state === "ok") {
    const crit = s.anomalies.data.bySeverity.CRITICAL ?? 0;
    const high = s.anomalies.data.bySeverity.HIGH ?? 0;
    if (crit) out.push({ tone: "critical", text: `${crit} critical ${crit === 1 ? "anomaly is" : "anomalies are"} open.` });
    if (high) out.push({ tone: "attention", text: `${high} high-severity ${high === 1 ? "anomaly is" : "anomalies are"} open.` });
  }
  if (s.ops.state === "ok") {
    const o = s.ops.data;
    if (o.billingCases && o.billingCases.open > 0) out.push({ tone: "attention", text: `${o.billingCases.open} billing ${o.billingCases.open === 1 ? "case needs" : "cases need"} review.` });
    if (o.push && o.push.dead_letters > 0) out.push({ tone: "attention", text: `${o.push.dead_letters} push ${o.push.dead_letters === 1 ? "notification" : "notifications"} could not be delivered.` });
    if (o.purge && o.purge.dead_letters > 0) out.push({ tone: "attention", text: `${o.purge.dead_letters} private ${o.purge.dead_letters === 1 ? "file" : "files"} could not be deleted on schedule.` });
  }
  for (const h of s.hubs) if (h.status === "critical" && s.scope.kind === "all") out.push({ tone: "critical", text: `${hubName.get(h.hubId) ?? "A hub"} is critical.` });
  const unknown = s.hubs.filter((h) => h.status === "unknown").length;
  if (unknown) out.push({ tone: "attention", text: `${unknown} ${unknown === 1 ? "hub has" : "hubs have"} no figures right now (status unknown).` });
  if (s.messaging?.state === "ok" && s.messaging.data.failed24h > 0)
    out.push({ tone: "attention", text: `${s.messaging.data.failed24h} ${s.messaging.data.failed24h === 1 ? "message" : "messages"} failed to send in the last 24 hours.` });
  return out.sort((a, b) => (a.tone === b.tone ? 0 : a.tone === "critical" ? -1 : 1));
}

function HubTable({ hubs, owner, app }: { hubs: HubRow[]; owner: boolean; app: boolean }) {
  const th = "label py-3 pr-4 text-left text-dust";
  const td = "t-ui py-3 pr-4 text-sm text-bone tabular-nums";
  return (
    <div role="region" aria-label="Hubs" tabIndex={0} className="overflow-x-auto">
      <table className="w-full min-w-[56rem] border-collapse">
        <caption className="sr-only">Every hub in view, worst first</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className={th}>Hub</th><th scope="col" className={th}>Status</th><th scope="col" className={th}>Cadets</th><th scope="col" className={th}>Horses</th>
            <th scope="col" className={th}>Care logged</th><th scope="col" className={th}>Logged late</th><th scope="col" className={th}>On shift</th>
            {owner && <th scope="col" className={th}>Anomalies</th>}
            {app && <><th scope="col" className={th}>Overdue (app)</th><th scope="col" className={th}>Escalated</th><th scope="col" className={th}>Checked in</th><th scope="col" className={th}>To review</th></>}
          </tr>
        </thead>
        <tbody>
          {hubs.map((h) => (
            <tr key={h.hubId} className="border-b border-line/60">
              <th scope="row" className="t-ui py-3 pr-4 text-left text-sm font-semibold text-bone">{h.name}</th>
              <td className={td}><StatusBadge status={h.status} /></td>
              <td className={td}>{num(h.cadets)}</td><td className={td}>{num(h.horses)}</td>
              <td className={td}>{num(h.careLogged)}</td>
              <td className={cn(td, (h.careLate ?? 0) > 0 && "font-semibold text-copper")}>{num(h.careLate)}</td>
              <td className={td}>{num(h.staffOnShift)}</td>
              {owner && <td className={td}>{num(h.anomaliesOpen)}</td>}
              {app && <><td className={cn(td, (h.appOverdue ?? 0) > 0 && "font-semibold text-blood")}>{num(h.appOverdue)}</td><td className={td}>{num(h.appEscalated)}</td>
                <td className={td}>{num(h.checkedIn)}</td><td className={td}>{num(h.reviewOpen)}</td></>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CommandCenter({ initial, refresh }: { initial: CommandSnapshot; refresh: () => Promise<CommandSnapshot> }) {
  const { snapshot: s, state, busy, refreshNow } = useLiveCommand(initial, refresh);
  const owner = s.scope.kind === "all";
  const app = s.ops.state === "ok";
  const list = alerts(s);
  const hubName = new Map(s.hubs.map((h) => [h.hubId, h.name]));
  const counts = { critical: s.hubs.filter((h) => h.status === "critical").length, attention: s.hubs.filter((h) => h.status === "attention").length };
  const stateWord = state === "live" ? "Live, refreshes every minute" : state === "retrying" ? "Retrying: showing the last figures" : "Paused while this tab is hidden";

  return (
    <div className="console-command">
      <header className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="t-voice text-[clamp(1.8rem,4vw,3rem)] leading-tight text-bone">Command Center</h1>
          <p className="t-ui mt-1 text-sm text-dust">
            {owner ? (s.unavailable.includes("hubs") ? "Hub list could not be loaded" : `All ${s.hubs.length} active hubs`) : (s.hubs[0]?.name ?? "Your hub")} · {s.localDate} · As of {istTime(s.generatedAt)} IST
            {s.sample && <strong className="ml-2 text-copper">Sample data</strong>}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <p className="t-ui text-xs text-dust" role="status" aria-live="polite">{stateWord}
            {state === "retrying" && <> · <Link href="/admin/login" className="inline-flex min-h-12 items-center underline hover:text-gold">Sign in again</Link> if your session ended</>}</p>
          <button type="button" onClick={refreshNow} disabled={busy}
            className="label inline-flex min-h-12 items-center gap-2 border border-line px-4 text-bone hover:border-gold hover:text-gold disabled:opacity-60">
            <RefreshCw className={cn("h-4 w-4", busy && "motion-safe:animate-spin")} aria-hidden />{busy ? "Refreshing" : "Refresh"}
          </button>
        </div>
      </header>

      <section aria-label="Alerts" className="mt-6 border border-line bg-ember p-4">
        {list.length === 0 ? (
          <p className="t-ui flex items-center gap-2 text-sm text-brass"><CheckCircle2 className="h-4 w-4" aria-hidden />No alerts right now.</p>
        ) : (
          <ul className="space-y-2">
            {list.map((a, i) => {
              const t = STATUS[a.tone];
              return <li key={i} className={cn("t-ui flex items-start gap-2 text-sm", t.tone)}><t.Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /><span><strong>{t.word}:</strong> {a.text}</span></li>;
            })}
          </ul>
        )}
      </section>

      <dl className="mt-6 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4 xl:grid-cols-7">
        <div className="bg-night p-5"><Stat label={owner ? "Hubs" : "Hub status"} value={owner ? s.hubs.length : (s.hubs[0] ? STATUS[s.hubs[0].status].word : "–")}
          sub={owner ? `${counts.critical} critical · ${counts.attention} attention` : undefined} /></div>
        <div className="bg-night p-5"><Stat label="Care overdue (app)" value={s.ops.state === "ok" && s.ops.data.care ? num(s.ops.data.care.due_now) : "–"}
          sub={s.ops.state === "ok" && s.ops.data.care ? undefined : s.ops.state === "unavailable" ? "Could not be loaded" : "Not connected yet"} /></div>
        <div className="bg-night p-5"><Stat label="Care logged late" value={s.care.state === "ok" ? num(s.care.data.late) : "–"}
          sub={s.care.state === "ok" ? `${num(s.care.data.logged)} groom logs today` : "Could not be loaded"} /></div>
        <div className="bg-night p-5"><Stat label="Staff on shift" value={s.staff.state === "ok" ? num(s.staff.data.onShift) : "–"} /></div>
        <div className="bg-night p-5"><Stat label="Training today" value={s.training.state === "ok" ? num(s.training.data.today) : "–"} /></div>
        <div className="bg-night p-5"><Stat label="Cadets · horses" value={s.fleet.state === "ok" ? `${num(s.fleet.data.cadets)} · ${num(s.fleet.data.horses)}` : "–"} /></div>
        <div className="bg-night p-5">{owner && s.anomalies
          ? <Stat label="Open anomalies" value={s.anomalies.state === "ok" ? num(s.anomalies.data.open) : "–"} />
          : <Stat label="Checked in today" value={s.ops.state === "ok" && s.ops.data.checkins ? num(s.ops.data.checkins.checked_in) : "–"}
              sub={s.ops.state === "ok" && s.ops.data.checkins ? undefined : s.ops.state === "unavailable" ? "Could not be loaded" : "Not connected yet"} />}</div>
      </dl>

      <div className="mt-8"><Panel title={owner ? "Hubs, worst first" : "Your hub"}><HubTable hubs={s.hubs} owner={owner} app={app} /></Panel></div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <Panel title="Care logged late" note={`Groom logs completed more than ${OVERDUE_GRACE_MIN} minutes after the scheduled time (today in IST).`}>
          <Body section={s.care}>{(c) => c.items.length === 0 ? <p className="t-ui flex items-center gap-2 text-sm text-brass"><CheckCircle2 className="h-4 w-4" aria-hidden />Nothing logged late today.</p> : (
            <ul className="space-y-2">{c.items.map((it, i) => (
              <li key={i} className="t-ui flex justify-between gap-3 text-sm"><span className="text-bone">{it.logType.replaceAll("_", " ").toLowerCase()} · {hubName.get(it.hubId) ?? "hub"}</span><span className="tabular-nums text-copper">{it.open ? `${it.minutesLate} min, not completed` : `${it.minutesLate} min late`}</span></li>
            ))}{c.late > c.items.length && <li className="t-ui text-xs text-dust">and {c.late - c.items.length} more</li>}</ul>
          )}</Body>
          {s.ops.state !== "ok" || !s.ops.data.care ? (
            <p className="t-ui mt-4 flex items-start gap-2 border-t border-line pt-3 text-xs text-sand"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>A groom log is only written when a task is done, so a task that was never done does not appear here. Missed tasks show under &quot;Care overdue (app)&quot; once the app&apos;s care data is connected.</span></p>
          ) : null}
        </Panel>

        <Panel title="App operations" note="Check-ins, review queue and escalations from the mobile app.">
          <Body section={s.ops}>{(o) => (
            <dl className="grid grid-cols-2 gap-4">
              <Stat label="Checked in today" value={o.checkins ? num(o.checkins.checked_in) : "–"} sub={o.checkins ? undefined : "Not connected yet"} />
              <Stat label="Waiting for review" value={o.review ? num(o.review.open_total) : "–"} sub={o.review ? undefined : "Not connected yet"} />
              <Stat label="Care due now" value={o.care ? num(o.care.due_now) : "–"} sub={o.care ? `${o.care.completed} of ${o.care.total} done` : "Not connected yet"} />
              <Stat label="Escalated" value={o.care ? num(o.care.escalated) : "–"} sub={o.care?.oldest_escalated_at ? `oldest ${istDateTime(o.care.oldest_escalated_at)}` : undefined} />
            </dl>
          )}</Body>
        </Panel>

        {owner && s.anomalies && (
          <Panel title="Open anomalies" note="Newest first.">
            <Body section={s.anomalies}>{(a) => a.latest.length === 0 ? <p className="t-ui flex items-center gap-2 text-sm text-brass"><CheckCircle2 className="h-4 w-4" aria-hidden />None open.</p> : (
              <ul className="space-y-2">{a.latest.map((x) => {
                const t = SEVERITY(x.severity);
                return <li key={x.id} className="t-ui text-sm"><span className={cn("inline-flex items-center gap-1 font-semibold", t.tone)}><t.Icon className="h-3.5 w-3.5" aria-hidden />{x.severity}</span> <span className="text-bone">{x.title || "Untitled"}</span> <span className="text-dust">· {x.hubId ? hubName.get(x.hubId) ?? "hub" : "academy"} · {istDateTime(x.at)}</span></li>;
              })}</ul>
            )}</Body>
          </Panel>
        )}

        {owner && s.admissions && (
          <Panel title="Admissions and enquiries">
            <Body section={s.admissions}>{(a) => (
              <dl className="grid grid-cols-2 gap-4">
                <Stat label="New enquiries" value={num(a.newEnquiries)} />
                <Stat label="Applications to review" value={num((a.byStatus.submitted ?? 0) + (a.byStatus.under_review ?? 0))} />
                <Stat label="Active enrolments" value={num(a.activeEnrolments)} />
                <Stat label="MOUs open · visits booked" value={`${num(a.mouOpen)} · ${num(a.visitsUpcoming)}`} />
              </dl>
            )}</Body>
          </Panel>
        )}

        {owner && s.payments && (
          <Panel title="Payments, last 30 days" note="Website payment records.">
            <Body section={s.payments}>{(p) => (
              <dl className="grid grid-cols-2 gap-4">
                {(["PAID", "PENDING", "FAILED", "REFUNDED"] as const).map((k) => <Stat key={k} label={k.toLowerCase()} value={num(p.byStatus[k]?.count ?? 0)} sub={rupees(p.byStatus[k]?.paise ?? 0)} />)}
              </dl>
            )}</Body>
          </Panel>
        )}

        {owner && s.revenue && (
          <Panel title="Revenue, last 6 months" note="Provisional: the accounting rules are not signed yet (FR-016).">
            <Body section={s.revenue}>{(r) => (
              <dl className="grid grid-cols-2 gap-4">
                <Stat money label="Paid" value={rupees(r.paidPaise)} /><Stat money label="Pending" value={rupees(r.pendingPaise)} />
                <Stat label="Failed orders" value={num(r.failedOrders)} /><Stat money label="Refunded" value={rupees(r.refundedPaise)} />
              </dl>
            )}</Body>
          </Panel>
        )}

        {owner && (
          <Panel title="System health" note="Messages, push notifications, billing checks and private-file clean-up.">
            <dl className="grid grid-cols-2 gap-4">
              {s.messaging && (s.messaging.state === "ok"
                ? <Stat label="Messages failed, 24 h" value={num(s.messaging.data.failed24h)} sub={`${num(s.messaging.data.sent24h)} sent`} />
                : <div className="col-span-2"><Missing state={s.messaging.state} /></div>)}
              {s.ops.state === "ok" ? (
                <>
                  <Stat label="Billing cases open" value={s.ops.data.billingCases ? num(s.ops.data.billingCases.open) : "–"} sub={s.ops.data.billingCases ? undefined : "Not connected yet"} />
                  <Stat label="Push queued · undelivered" value={s.ops.data.push ? `${num(s.ops.data.push.queued)} · ${num(s.ops.data.push.dead_letters)}` : "–"} sub={s.ops.data.push ? undefined : "Not connected yet"} />
                  <Stat label="Files to delete · stuck" value={s.ops.data.purge ? `${num(s.ops.data.purge.pending)} · ${num(s.ops.data.purge.dead_letters)}` : "–"} sub={s.ops.data.purge ? undefined : "Not connected yet"} />
                </>
              ) : <div className="col-span-2"><Missing state={s.ops.state} /></div>}
            </dl>
          </Panel>
        )}
      </div>

      {s.unavailable.length > 0 && (
        <p className="t-ui mt-6 text-xs text-dust">Not loaded this time: {s.unavailable.join(", ")}.</p>
      )}
    </div>
  );
}
