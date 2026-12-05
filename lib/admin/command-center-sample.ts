import { hubStatus, istDay, type CommandSnapshot, type HubRow, type OpsData, type Scope, type Section } from "@/lib/admin/command-center";

/**
 * Development preview only: an invented Command Center snapshot (fictional hub names, made-up numbers, no person named)
 * so the layout, both scopes and every "not connected" state can be seen without a staff account or a database.
 */
const HUBS: readonly [string, string, Partial<HubRow>][] = [
  ["00000000-0000-4000-8000-0000000000a1", "Sample Hub North", { cadets: 84, horses: 12, careLogged: 40, careLate: 3, staffOnShift: 6, anomaliesOpen: 2, anomaliesCritical: 1, anomaliesHigh: 0 }],
  ["00000000-0000-4000-8000-0000000000a2", "Sample Hub East", { cadets: 61, horses: 9, careLogged: 30, careLate: 1, staffOnShift: 4, anomaliesOpen: 1, anomaliesCritical: 0, anomaliesHigh: 1 }],
  ["00000000-0000-4000-8000-0000000000a3", "Sample Hub South", { cadets: 47, horses: 8, careLogged: 25, careLate: 0, staffOnShift: 3, anomaliesOpen: 0, anomaliesCritical: 0, anomaliesHigh: 0 }],
];

export function sampleCommand(now: number, opts: { scope: "all" | "hub"; connected: boolean }): CommandSnapshot {
  const day = istDay(now);
  const scope: Scope = opts.scope === "all" ? { kind: "all" } : { kind: "hub", hubId: HUBS[0][0] };
  const app = (i: number) => (opts.connected ? { appOverdue: [2, 0, 0][i], appEscalated: [1, 0, 0][i], checkedIn: [52, 38, 30][i], reviewOpen: [4, 11, 0][i] } : { appOverdue: null, appEscalated: null, checkedIn: null, reviewOpen: null });
  const rows: HubRow[] = HUBS.filter((_, i) => opts.scope === "all" || i === 0).map(([hubId, name, base], i) => {
    const b = { cadets: null, horses: null, careLogged: null, careLate: null, staffOnShift: null, anomaliesOpen: null, anomaliesCritical: null, anomaliesHigh: null, ...base, ...app(i) };
    if (opts.scope === "hub") Object.assign(b, { anomaliesOpen: null, anomaliesCritical: null, anomaliesHigh: null });
    return { hubId, name, ...b, status: hubStatus(b) };
  });
  const ops: Section<OpsData> = opts.connected
    ? { state: "ok", data: {
        scope,
        care: { status: "ok", total: 95, pending: 9, submitted: 6, completed: 80, due_now: 2, escalated: 1, escalated_high: 1, oldest_escalated_at: new Date(now - 47 * 60_000).toISOString() },
        checkins: { status: "ok", session_date: day.date, checked_in: opts.scope === "all" ? 120 : 52 },
        review: { status: "ok", open_total: opts.scope === "all" ? 15 : 4, by_kind: [{ kind: "care_evidence", open: 9 }, { kind: "shift_attendance", open: 6 }] },
        billingCases: opts.scope === "all" ? { status: "ok", open: 1, oldest_open_at: new Date(now - 3 * 3_600_000).toISOString() } : null,
        push: opts.scope === "all" ? { status: "ok", queued: 3, dead_letters: 0, oldest_queued_at: null, errors_24h: 2 } : null,
        purge: opts.scope === "all" ? { status: "ok", pending: 5, dead_letters: 0, oldest_pending_at: null } : null,
        byHub: {},
      } }
    : { state: "not_connected" };
  const owner = opts.scope === "all";
  return {
    generatedAt: new Date(now).toISOString(), localDate: day.date, scope, hubs: rows, sample: true,
    care: { state: "ok", data: { logged: owner ? 71 : 29, late: owner ? 4 : 3, items: [
      { hubId: HUBS[0][0], logType: "FEED_MORNING", scheduledAt: new Date(now - 62 * 60_000).toISOString(), minutesLate: 62, open: false },
      { hubId: HUBS[0][0], logType: "WATER_MIDDAY", scheduledAt: new Date(now - 31 * 60_000).toISOString(), minutesLate: 31, open: false },
      { hubId: HUBS[0][0], logType: "VET_MED", scheduledAt: new Date(now - 19 * 60_000).toISOString(), minutesLate: 19, open: false },
      ...(owner ? [{ hubId: HUBS[1][0], logType: "GROOMING_HOOF", scheduledAt: new Date(now - 24 * 60_000).toISOString(), minutesLate: 24, open: false }] : []),
    ] } },
    staff: { state: "ok", data: { onShift: owner ? 13 : 6 } },
    training: { state: "ok", data: { today: owner ? 58 : 21 } },
    fleet: { state: "ok", data: { cadets: owner ? 192 : 84, horses: owner ? 29 : 12 } },
    anomalies: owner ? { state: "ok", data: { open: 3, bySeverity: { CRITICAL: 1, HIGH: 1, LOW: 1 }, latest: [
      { id: "s1", hubId: HUBS[0][0], severity: "CRITICAL", title: "Stall camera offline (sample)", at: new Date(now - 25 * 60_000).toISOString() },
      { id: "s2", hubId: HUBS[1][0], severity: "HIGH", title: "Feed stock below two days (sample)", at: new Date(now - 3 * 3_600_000).toISOString() },
      { id: "s3", hubId: null, severity: "LOW", title: "Certificate renewal due next month (sample)", at: new Date(now - 26 * 3_600_000).toISOString() },
    ] } } : null,
    admissions: owner ? { state: "ok", data: { byStatus: { submitted: 7, under_review: 3, approved: 5 }, activeEnrolments: 176, newEnquiries: 12, mouOpen: 2, visitsUpcoming: 4 } } : null,
    payments: owner ? { state: "ok", data: { days: 30, byStatus: { PAID: { count: 41, paise: 61_50_000_00 }, PENDING: { count: 6, paise: 9_00_000_00 }, FAILED: { count: 2, paise: 3_00_000_00 }, REFUNDED: { count: 1, paise: 1_50_000_00 } } } } : null,
    messaging: owner ? { state: "ok", data: { failed24h: 1, sent24h: 38 } } : null,
    ops,
    revenue: owner ? (opts.connected ? { state: "ok", data: { provisional: true, months: [], paidPaise: 3_42_00_000_00, pendingPaise: 12_00_000_00, failedOrders: 4, refundedPaise: 1_50_000_00 } } : { state: "not_connected" }) : null,
    unavailable: [],
  };
}

/** The sample as of the moment of the request (the preview page renders it once per request). */
export function sampleCommandNow(opts: { scope: "all" | "hub"; connected: boolean }): CommandSnapshot {
  return sampleCommand(Date.now(), opts);
}
