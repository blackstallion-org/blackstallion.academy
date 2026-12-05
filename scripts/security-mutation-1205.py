#!/usr/bin/env python3
"""Mutation check for the 5 Dec 2026 website security tests. Each mutant weakens one guard; the named test must fail.
Restores every file from memory (never git). Run from the repo root: python3 scripts/security-mutation-1205.py"""
import subprocess, sys
T = ['node', '--test', 'tests/security-audit-1205.test.mjs']
M = [
  ('W1 activate role check removed', 'app/admin/applications/actions.ts', '  if (account?.role !== "SUPER_ADMIN") return { error: "Only a super admin can activate accounts." };\n', '', 'SA-W04'),
  ('W2 server-only dropped', 'lib/payments/core.ts', 'import "server-only";', '', 'SA-W02'),
  ('W3 raw applications filter', 'app/admin/applications/page.tsx', '.or(applicationSearchFilter(q))', '.or(`reference.ilike.%${q}%`)', 'SA-W05'),
  ('W4 unguarded action', 'app/vote/actions.ts', '"use server";', '"use server";\nexport async function wipeVotes() { return 1; }', 'SA-W01'),
  ('W5 filter accepts raw', 'lib/admin/filters.ts', 'throw new Error("applicationSearchFilter: unsanitised search term");', 'void 0;', 'SA-W05'),
  ('W6 turnstile required ignored', 'lib/security/turnstile.ts', 'process.env.TURNSTILE_REQUIRED === "1" ? { ok: false, skipped: false } : ', '', 'SA-W06'),
  ('W7 nosniff dropped', 'next.config.mjs', '{ key: "X-Content-Type-Options", value: "nosniff" },', '', 'SA-W03'),
  ('W8 passport helper unchecked', 'app/p/[token]/actions.ts', 'if (!auth.user) return { error:', 'if (false) return { error:', 'SA-W01b'),
]
ok = subprocess.run(T, capture_output=True, text=True).returncode == 0
print('CONTROL:', 'pass' if ok else 'FAIL')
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
    hit = p.returncode != 0 and any(name + ' ' in l for l in failed)
    caught += hit
    print(mid, '->', 'CAUGHT' if hit else ('CAUGHT_BY_OTHER' if p.returncode else 'MISSED'))
print(f'RESULT: {caught}/{len(M)} caught by the named test')
sys.exit(0 if ok and caught == len(M) else 1)
