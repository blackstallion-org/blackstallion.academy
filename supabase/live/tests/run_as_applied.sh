#!/usr/bin/env bash
# Replica test of the LIVE project in the order its migrations were actually applied (security audit, 5 Dec 2026).
# run.sh tests each migration in its own staging order (with 001300 and 001700, and 001800 only after a layer rollback); the live
# project has neither 001300 nor 001700, and gets 001600, 001800, 001900 and 002200 on top of 001000-001500. This runner builds
# exactly that chain, applies each new file twice, runs its tests, rolls each back (twice) and re-applies it, so the live step
# is rehearsed as it will happen. 002300 (EXECUTE revokes, applied only after the code deploy) is rehearsed after that.
# Last, the app's step 1 (../app-delta/, applied to live by the owner's 16 Dec 2026 database window) on top of that final state,
# and the website's final-state suites run against it. Steps 2-27 of the window are not modelled.
# Throwaway Postgres only; never touches a real database.
# usage: supabase/live/tests/run_as_applied.sh   (needs postgres 16+ binaries; set PG_BIN, e.g. /opt/homebrew/opt/postgresql@18/bin)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; LIVE="$(cd "$HERE/.." && pwd)"; BIN="${PG_BIN:-/usr/lib/postgresql/16/bin}"
D="$(mktemp -d)"; trap '"$BIN/pg_ctl" -D "$D/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$D"' EXIT
"$BIN/initdb" -D "$D/data" -U postgres --auth=trust >/dev/null
"$BIN/pg_ctl" -D "$D/data" -o "-p 54331 -k $D -c listen_addresses=''" -l "$D/log" -w start >/dev/null
PS="psql -h $D -p 54331 -U postgres -q -X"
$PS -v ON_ERROR_STOP=1 -c "create database bsah_live encoding 'UTF8' lc_collate 'C' lc_ctype 'C' template template0"
PS="$PS -d bsah_live"
run() { $PS -v ON_ERROR_STOP=1 -f "$1"; }
twice() { echo "apply $(basename "$1") (twice)"; run "$1"; run "$1"; }
tst() { $PS -v ON_ERROR_STOP=1 -t -A -f "$1" | tee -a "$D/out.txt"; }
ph() { $PS -v ON_ERROR_STOP=1 -v phase="$1" -t -A -f "$2" | tee -a "$D/out.txt"; }
M="$LIVE/migrations"; R="$LIVE/rollback"
: > "$D/out.txt"

# ---- the live project today: snapshot + 001000, 001100, 001200, 001400, 001500 (no 001300, no 001700)
run "$HERE/00_stub.sql"
run "$LIVE/baseline/20261023_live_snapshot.sql"
run "$HERE/01_helpers_fixtures.sql"
tst "$HERE/05_baseline_evidence.sql"
twice "$M/20261023001000_website_layer.sql";              tst "$HERE/10_website_layer_tests.sql"
twice "$M/20261023001100_security_fixes.sql";             tst "$HERE/20_security_fix_tests.sql"
tst "$HERE/35_anon_hardening_evidence.sql"
twice "$M/20261023001200_anon_privacy_hardening.sql";     tst "$HERE/40_anon_hardening_tests.sql"
twice "$M/20261104001400_registration_admissions.sql";    tst "$HERE/70_registration_tests.sql"
tst "$HERE/72_phone_signup_evidence.sql"
twice "$M/20261104001500_phone_and_oauth_signup.sql";     tst "$HERE/73_phone_signup_tests.sql"
# the public media bucket exists on the live project as the owner created it in the dashboard: public, no limits
$PS -v ON_ERROR_STOP=1 -c "insert into storage.buckets (id, name, public) values ('bsah-media', 'bsah-media', true) on conflict (id) do nothing"
# the server's role, as on Supabase
$PS -v ON_ERROR_STOP=1 -c "grant usage on schema public to service_role" -c "grant select, insert, update, delete on all tables in schema public to service_role"

# ---- 5 Dec 2026, in this order: 001600, 001800, 001900, 002200
twice "$M/20261104001600_application_documents_storage_status.sql"; tst "$HERE/76_application_documents_storage_tests.sql"
twice "$M/20261117001800_authenticated_read_hardening.sql";         ph after "$HERE/90_authenticated_read_tests.sql"
echo "the payment order guard must refuse while an application has two PENDING orders"
$PS -v ON_ERROR_STOP=1 -c "insert into public.payment_records (parent_id, gateway_order_id, amount_paid, gst_amount, payment_type, status, application_id, amount_paise) select parent_id, o, 1, 0, 'ONBOARDING', 'PENDING', application_id, 100 from public.payment_records, unnest(array['order_P1', 'order_P2']) o where gateway_order_id = 'order_TEST1'"
if $PS -v ON_ERROR_STOP=1 -f "$M/20261118001900_payment_order_guard.sql" >/dev/null 2>&1; then echo "FAIL  payment order guard ran while two pending orders existed" | tee -a "$D/out.txt"; else echo "PASS  payment order guard refuses while two pending orders exist" | tee -a "$D/out.txt"; fi
$PS -v ON_ERROR_STOP=1 -c "delete from public.payment_records where gateway_order_id in ('order_P1', 'order_P2')"
twice "$M/20261118001900_payment_order_guard.sql";                  ph after "$HERE/78_payment_guard_tests.sql"
twice "$M/20261205002200_security_hardening.sql";                   ph after "$HERE/95_security_hardening_tests.sql"
echo "the earlier stages still hold with everything applied"
tst "$HERE/76_application_documents_storage_tests.sql"; ph after "$HERE/90_authenticated_read_tests.sql"

# ---- each new file rolls back cleanly (twice) and re-applies, newest first
echo "roll back 002200 (twice), check, re-apply"
run "$R/20261205002200_security_hardening_rollback.sql"; run "$R/20261205002200_security_hardening_rollback.sql"
ph rolled-back "$HERE/95_security_hardening_tests.sql"
twice "$M/20261205002200_security_hardening.sql";                   ph after "$HERE/95_security_hardening_tests.sql"
echo "roll back 001900 (twice), check, re-apply"
run "$R/20261118001900_payment_order_guard_rollback.sql"; run "$R/20261118001900_payment_order_guard_rollback.sql"
ph rolled-back "$HERE/78_payment_guard_tests.sql"
run "$M/20261118001900_payment_order_guard.sql"
echo "roll back 001800 (twice), check, re-apply"
run "$R/20261117001800_authenticated_read_hardening_rollback.sql"; run "$R/20261117001800_authenticated_read_hardening_rollback.sql"
ph rolled-back "$HERE/90_authenticated_read_tests.sql"
run "$M/20261117001800_authenticated_read_hardening.sql"
echo "roll back 001600 (twice), check, re-apply"
run "$R/20261104001600_application_documents_storage_status_rollback.sql"; run "$R/20261104001600_application_documents_storage_status_rollback.sql"
tst "$HERE/77_application_documents_storage_rollback_tests.sql"
run "$M/20261104001600_application_documents_storage_status.sql"
echo "the final state (all four applied) passes again"
ph after "$HERE/95_security_hardening_tests.sql"

# ---- 002300: only after the code deploy; rehearsed here on top of the final state
twice "$M/20261205002300_rpc_execute_revoke.sql";                   ph after "$HERE/96_rpc_execute_revoke_tests.sql"
ph after "$HERE/95_security_hardening_tests.sql"
run "$R/20261205002300_rpc_execute_revoke_rollback.sql"; run "$R/20261205002300_rpc_execute_revoke_rollback.sql"
ph rolled-back "$HERE/96_rpc_execute_revoke_tests.sql"

# ---- 16 Dec 2026: the owner's database window put 27 app steps on live, on top of everything above (002300 included).
# Step 1, the app's field authorization delta, is copied byte-for-byte in ../app-delta/ (provenance in its README). Per the app's
# 15 Dec rehearsal (not re-checked here) it is the only one of the 27 that changes an answer these suites expect. Steps 2-27 add
# app-owned objects, are tested in the app's own repository and are not modelled here, so this is not a copy of live.
# The state is reconstructed, not replayed: 002300 goes back in after the rollback cycles above, then step 1. 96 checks only
# its own list of functions, not the ones step 1 creates. 78 is not re-run here: its fixtures cannot run twice (a second run adds another pending order for the same
# application, which 001900's one-pending-order index refuses, with or without step 1).
echo "live since 16 Dec 2026: 002300 in, then app step 1"
run "$M/20261205002300_rpc_execute_revoke.sql"
twice "$LIVE/app-delta/20261104001700_mobile_field_authorization.sql"; ph app-delta "$HERE/90_authenticated_read_tests.sql"
echo "the website's other final-state suites still hold with app step 1"
ph after "$HERE/95_security_hardening_tests.sql"; ph after "$HERE/96_rpc_execute_revoke_tests.sql"
tst "$HERE/76_application_documents_storage_tests.sql"

P=$(grep -c '^PASS' "$D/out.txt" || true); F=$(grep -c '^FAIL' "$D/out.txt" || true)
echo "---- $P passed, $F failed"; [ "$F" = 0 ]
