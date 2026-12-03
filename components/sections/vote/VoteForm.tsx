"use client";

import { useActionState, useEffect, useId } from "react";
import { submitVote, type VoteState } from "@/app/vote/actions";
import { LeadFormExtras, clearLeadKey } from "@/components/sections/shared/LeadFormExtras";
import { SealStamp } from "@/components/motion/SealStamp";
import { BrassBorder } from "@/components/motion/fx/BrassBorder";
import { vote } from "@/lib/content/vote";
import { cn } from "@/lib/utils";

/** The student vote form: yes/no, school, city, class. Anonymous (no name, e-mail or phone). */
export function VoteForm() {
  const id = useId();
  const [state, action, pending] = useActionState<VoteState, FormData>(submitVote, null);
  const v = state?.values ?? {};
  const err = (k: string) => state?.errors?.[k];
  useEffect(() => { if (state?.ok) clearLeadKey("vote"); }, [state]);

  if (state?.ok) {
    return (
      <div role="status" className="flex flex-col items-center gap-6 border border-line p-8 text-center">
        <SealStamp label="COUNTED" />
        <p className="t-voice text-2xl text-bone">{state.message}</p>
      </div>
    );
  }

  const unsent = state && !state.ok && state.status !== "invalid";
  const choice = (val: "yes" | "no", label: string) => (
    <label className="relative flex min-h-14 flex-1 cursor-pointer items-center justify-center border border-line px-5 text-bone transition-colors has-[:checked]:border-gold has-[:checked]:bg-gold has-[:checked]:text-night has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold">
      <input type="radio" name="vote" value={val} defaultChecked={v.vote === val} required className="sr-only" aria-describedby={err("vote") ? `${id}-vote-err` : undefined} />
      <span className="label text-[0.8rem]">{label}</span>
    </label>
  );

  return (
    <form action={action} noValidate={false} className="grid gap-6 sm:grid-cols-2" aria-busy={pending}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {unsent && (
        <div role="alert" className="border border-blood/60 bg-night p-4 sm:col-span-2">
          <p className="label text-blood">Not counted</p>
          <p className="mt-2 text-sm text-sand">{state.message}</p>
        </div>
      )}

      <fieldset className="sm:col-span-2">
        <legend className="label mb-3 text-dust">Should BSAH come to your school?<span className="ml-1 text-brass" aria-hidden>*</span></legend>
        <div className="flex gap-3">
          {choice("yes", "Yes, bring it")}
          {choice("no", "Not for us")}
        </div>
        {err("vote") && <p id={`${id}-vote-err`} className="t-ui mt-1 text-xs text-blood">{err("vote")}</p>}
      </fieldset>

      {([
        ["school", "Your school's name", "e.g. the full name on your school badge", 120],
        ["city", "City", "e.g. Hyderabad", 60],
      ] as const).map(([name, label, hint, max]) => (
        <div key={name} className="flex flex-col gap-1">
          <label htmlFor={`${id}-${name}`} className="label text-dust">{label}<span className="ml-1 text-brass" aria-hidden>*</span></label>
          <input
            id={`${id}-${name}`}
            name={name}
            required
            aria-required
            maxLength={max}
            autoComplete="off"
            defaultValue={v[name] ?? ""}
            aria-invalid={err(name) ? true : undefined}
            aria-describedby={`${id}-${name}-${err(name) ? "err" : "hint"}`}
            className={cn("field", err(name) && "border-blood")}
          />
          {err(name) ? <p id={`${id}-${name}-err`} className="t-ui text-xs text-blood">{err(name)}</p> : <p id={`${id}-${name}-hint`} className="t-ui text-xs text-dust">{hint}</p>}
        </div>
      ))}

      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-class`} className="label text-dust">Class (optional)</label>
        <select id={`${id}-class`} name="classLevel" defaultValue={v.classLevel ?? ""} className="field">
          <option value="">Choose…</option>
          {vote.classes.map((c) => <option key={c} value={c}>Class {c}</option>)}
        </select>
      </div>

      <LeadFormExtras gate="vote" error={err("consent")} consentLabel={vote.consent} />

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-ui text-xs text-dust" aria-live="polite">
          {state?.status === "invalid" ? <span className="text-blood">{state.message}</span> : vote.privacy}
        </p>
        <BrassBorder type="submit" disabled={pending} aria-disabled={pending} light="--color-night" className="shrink-0 border-transparent bg-gold px-6 py-4 uppercase text-night hover:bg-bone hover:text-night disabled:opacity-60">
          {pending ? "Counting…" : "Cast my vote"}
        </BrassBorder>
      </div>
    </form>
  );
}
