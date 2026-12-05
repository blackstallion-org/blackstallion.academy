// Test stand-in for lib/auth/command.ts, swapped in through a jiti alias (tests/helpers/load-ts.mjs → loadTsWith).
// requireCommandCenter() delegates to whatever the current test installed on globalThis.__bsahTest. Never imported by the app.
export const HUB_ADMIN_ROLE = "SCHOOL_ADMIN";
export async function requireCommandCenter() {
  const hook = globalThis.__bsahTest?.requireCommandCenter;
  if (!hook) throw new Error("fake-command: the test did not install requireCommandCenter");
  return hook();
}
