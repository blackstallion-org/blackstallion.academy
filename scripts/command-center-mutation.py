#!/usr/bin/env python3
"""Mutation check for the Command Center (5 Dec 2026). Each mutant weakens one rule; the named test in
tests/command-center.test.mjs must fail. Restores every file from memory (never git). Run from the repo root:
python3 scripts/command-center-mutation.py"""
import subprocess, sys
T = ['node', '--test', 'tests/command-center.test.mjs']
M = [
  ('C1 a non-hub-admin with a hub gets a hub scope', 'lib/auth/command.ts', 'if (profile.role === HUB_ADMIN_ROLE && profile.hub_id)', 'if (profile.role === HUB_ADMIN_ROLE || profile.hub_id)', 'scope:'),
  ('C2 second-factor step dropped', 'lib/auth/command.ts', '  if (await needsSecondFactor(supabase)) redirect("/admin/mfa");\n  return { supabase, user: auth.user, profile, scope };', '  return { supabase, user: auth.user, profile, scope };', 'requireCommandCenter:'),
  ('C3 hub filter dropped', 'lib/admin/command-center-server.ts', '(scope.kind === "hub" ? ((q as unknown as Filterable).eq(col, scope.hubId) as Q) : q)', 'q', 'loader, hub scope'),
  ('C4 owner-only panels for everyone', 'lib/admin/command-center-server.ts', '  const owner = scope.kind === "all";', '  const owner = true;', 'loader, hub scope'),
  ('C5 exactly 15 minutes counted as overdue', 'lib/admin/command-center.ts', 'return now - due > graceMin * 60_000;', 'return now - due >= graceMin * 60_000;', 'overdue (D20)'),
  ('C6 grace shortened', 'lib/admin/command-center.ts', 'export const OVERDUE_GRACE_MIN = 15;', 'export const OVERDUE_GRACE_MIN = 10;', 'overdue (D20)'),
  ('C7 action takes the scope from the browser', 'app/admin/command/actions.ts', 'export async function refreshCommandCenter(): Promise<CommandSnapshot> {\n  const { supabase, scope } = await requireCommandCenter();', 'export async function refreshCommandCenter(asked?: CommandSnapshot["scope"]): Promise<CommandSnapshot> {\n  const { supabase, scope: own } = await requireCommandCenter();\n  const scope = asked ?? own;', 'refreshCommandCenter re-runs'),
  ('C8 action guard removed', 'app/admin/command/actions.ts', '  const { supabase, scope } = await requireCommandCenter();', '  const supabase = null as never; const scope = { kind: "all" } as const;', 'refreshCommandCenter re-runs'),
  ('C9 refusal read as not connected', 'lib/admin/command-center.ts', 'return code === "PGRST202" || code === "42883";', 'return code === "PGRST202" || code === "42883" || code === "42501";', 'missing database function'),
  ('C10 refused read shown as zero', 'lib/admin/command-center-server.ts', '(list ? list.filter((r) => r.hub_id === hubId).length : null)', '(list ? list.filter((r) => r.hub_id === hubId).length : 0)', 'loader, all scope'),
  ('C11 a name column selected', 'lib/admin/command-center-server.ts', 'sel("training_sessions", "id, cadets!inner(hub_id)")', 'sel("training_sessions", "id, cadets!inner(hub_id, first_name)")', 'loader privacy'),
  ('C12 hub admin sees every nav item', 'app/admin/AdminNav.tsx', 'items: g.items.filter((i) => i.hubAdmin)', 'items: g.items', 'nav:'),
  ('C13 hub admin no longer sent to the Command Center', 'lib/auth/admin.ts', '  if (profile?.role === "SCHOOL_ADMIN") redirect("/admin/command");\n', '', 'requireStaff sends a hub admin'),
  ('C14 a log exactly 15 minutes after counted late', 'lib/admin/command-center.ts', 'return done - due > graceMin * 60_000;', 'return done - due >= graceMin * 60_000;', 'logged late'),
  ('C15 late groom logs ignored (only rows without completion)', 'lib/admin/command-center-server.ts', 'isLate(l.scheduled_time, l.completed_time, OVERDUE_GRACE_MIN) || ', '', 'loader, hub scope'),
  ('C16 a hub with no known figure shown OK', 'lib/admin/command-center.ts', '  if (signals.every((v) => v === null)) return "unknown";\n', '', 'hub status'),
  ('C17 short reads shown as the count', 'lib/admin/command-center-server.ts', 'if (typeof res.count === "number" && res.count > data.length) {', 'if (false) {', 'more rows than came back'),
  ('C18 a failed hub list turns totals into zero', 'lib/admin/command-center-server.ts', ': hubs ? new Set(hubList.map((h) => h.id)) : null;', ': new Set(hubList.map((h) => h.id));', 'more rows than came back'),
  ('C19 older payments counted as zero', 'lib/admin/command-center-server.ts', 'if (typeof p.amount_paise === "number" && Number.isFinite(p.amount_paise)) return Math.max(0, p.amount_paise);', 'return Math.max(0, p.amount_paise ?? 0);', 'loader, all scope'),
  ('C20 totals include inactive and no-hub rows', 'lib/admin/command-center-server.ts', '=> !!hub && (inView === null || inView.has(hub));', '=> hub !== undefined;', 'loader, all scope'),
  ('C21 hub admin signs in to the parent area', 'lib/auth/destination.ts', '  if (profile?.role === "SCHOOL_ADMIN") return "/admin/command";\n', '', 'sign-in: a hub admin'),
  ('C23 a G38 answer for another scope is shown', 'lib/admin/command-center-server.ts', 'if (!same) {', 'if (false) {', 'answer for another scope'),
  ('C22 failed parts raise no alert', 'app/admin/command/CommandCenter.tsx', '  if (s.unavailable.length > 0)\n', '  if (false)\n', 'screen: failed parts'),
]
ok = subprocess.run(T, capture_output=True, text=True).returncode == 0
print('CONTROL:', 'pass' if ok else 'FAIL')
if not ok:
    sys.exit(1)  # every "caught" below would mean nothing
caught = 0
for mid, f, old, new, name in M:
    src = open(f).read()
    if src.count(old) != 1:
        print(mid, '-> NOT_APPLIED'); continue
    try:
        open(f, 'w').write(src.replace(old, new)); p = subprocess.run(T, capture_output=True, text=True)
    finally:
        open(f, 'w').write(src)
    failed = [l for l in p.stdout.splitlines() if l.lstrip().startswith(('not ok', '✖'))]
    hit = p.returncode != 0 and any(name in l for l in failed)
    caught += hit
    print(mid, '->', 'CAUGHT' if hit else ('CAUGHT_BY_OTHER (not counted)' if p.returncode else 'MISSED'))
print(f'RESULT: {caught}/{len(M)} caught by the named test')
sys.exit(0 if ok and caught == len(M) else 1)
