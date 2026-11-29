"use client";

import { useActionState, useState } from "react";
import { unlockInstitution } from "./actions";

export function AccessForm() {
  const [state, action, pending] = useActionState(unlockInstitution, null);
  const [passcode, setPasscode] = useState("");
  return <form action={action} className="mt-10 max-w-lg space-y-5" aria-busy={pending}>
    <label htmlFor="institutional-passcode" className="label block text-brass">Board access code</label>
    <input id="institutional-passcode" name="passcode" type="password" value={passcode} onChange={(event) => setPasscode(event.target.value)} autoComplete="current-password" autoCapitalize="none" spellCheck={false} required minLength={16} maxLength={128} className="field w-full" aria-invalid={!!state?.error} aria-describedby={state?.error ? "access-error access-hint" : "access-hint"} />
    <p id="access-hint" className="text-sm text-sand">Enter the Board Access Code from your BSAH gift box (or the one the academy sent to your school), or request one below. The brief stays open in this browser for 30 days; lock it when you are done.</p>
    {state?.error && <p id="access-error" role="alert" className="border border-brass p-4 text-sm text-bone">{state.error}</p>}
    <button disabled={pending} className="label min-h-12 bg-gold px-6 py-4 text-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60">{pending ? "Checking the code…" : "Open the brief"}</button>
  </form>;
}
