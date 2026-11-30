"use client";

import { useActionState } from "react";
import { claimPassport, type ActionResult } from "@/app/p/[token]/actions";

type HubOption = { slug: string; label: string };

/** Activate Sovereign Passport (founder's engineering directive, Part 01 · step 3). The guardian is already signed in (phone OTP or email). */
export function ActivatePassportForm({ token, hubs }: { token: string; hubs: HubOption[] }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(claimPassport, null);
  if (state?.ok) {
    return (
      <div className="plate mt-10 p-6" role="status">
        <p className="label text-brass">Activated</p>
        <p className="t-voice mt-2 text-3xl text-bone">{state.message}</p>
        <p className="mt-4 text-sand">The cadet&rsquo;s record is now in your account. Open it from the Sovereign dashboard.</p>
        <a href="/sovereign" className="label mt-6 inline-block border-b border-gold pb-1 text-gold hover:text-bone">
          Open the Sovereign dashboard →
        </a>
      </div>
    );
  }
  const field = "t-ui mt-2 block w-full border border-line bg-ember px-4 py-3 text-bone focus:border-gold";
  return (
    <form action={action} className="mt-10 grid gap-5" noValidate>
      <input type="hidden" name="token" value={token} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="label text-dust">
          Cadet first name
          <input name="cadetFirst" required autoComplete="off" maxLength={60} className={field} />
        </label>
        <label className="label text-dust">
          Cadet last name
          <input name="cadetLast" required autoComplete="off" maxLength={60} className={field} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="label text-dust">
          Date of birth
          <input name="dob" type="date" required className={field} />
        </label>
        <label className="label text-dust">
          School hub
          <select name="hub" required defaultValue="" className={field}>
            <option value="" disabled>
              Choose the hub
            </option>
            {hubs.map((h) => (
              <option key={h.slug} value={h.slug}>
                {h.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="label text-dust">
        Parent or guardian name
        <input name="guardian" required autoComplete="name" maxLength={120} className={field} />
      </label>
      <p className="text-sm text-dust">Your phone and email come from the account you signed in with; they are never shown on the passport.</p>
      {state && !state.ok && (
        <p className="text-blood" role="alert">
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className="label min-h-14 border border-gold bg-gold px-6 text-night hover:bg-bone disabled:opacity-60">
        {pending ? "Activating…" : "Activate Sovereign Passport"}
      </button>
    </form>
  );
}
