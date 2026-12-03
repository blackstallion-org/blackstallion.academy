"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useLenis } from "lenis/react";
import { submitLead, type LeadState } from "@/app/actions";
import { SealStamp } from "@/components/motion/SealStamp";
import { clearLeadKey, LeadFormExtras } from "@/components/sections/shared/LeadFormExtras";
import { cn } from "@/lib/utils";
import wizardStyles from "./LeadFormWizard.module.css";
import { BrassBorder } from "@/components/motion/fx/BrassBorder";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "date";
  options?: string[];
  /** Grouped options for long selects (rendered as <optgroup>). */
  groups?: { label: string; options: string[] }[];
  required?: boolean;
  autoComplete?: string;
  wide?: boolean;
  hint?: string;
};

type Props = {
  gate: "parents" | "schools" | "audit" | "partners" | "hub" | "mou" | "board_access";
  fields: Field[];
  submitLabel?: string;
  hidden?: Record<string, string>;
  /** Address offered when online submission is unavailable. */
  fallbackEmail?: string;
  className?: string;
  steps?: Step[];
};

type Step = {
  title: string;
  description: string;
  fields: string[];
  /** Fields of which at least one must be filled before Continue (e.g. email or phone), and what to say if none is. */
  anyOf?: { fields: string[]; message: string };
};

/**
 * Today's date in the visitor's own calendar (not UTC: before 05:30 IST the UTC date is still yesterday). Read only in the browser:
 * the prerendered HTML would otherwise carry the build day and disagree with the client at hydration (17 Nov 2026 audit), so the
 * server snapshot leaves `min` off and the browser adds it.
 */
const todayLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const noSubscribe = () => () => {};
const noDate = () => undefined;
const useToday = () => useSyncExternalStore(noSubscribe, todayLocal, noDate);

/**
 * Every enquiry form on the site. Validated on the server (app/actions.ts) with inline errors.
 * The brass seal appears only when the submission was actually delivered; if online submission is
 * not configured or fails, the form says so plainly, keeps what was typed, and offers email instead.
 */
export function LeadForm({ gate, fields, submitLabel = "Send", hidden, fallbackEmail, className, steps }: Props) {
  const id = useId();
  const today = useToday();
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, null);
  const lenis = useLenis();
  const formRef = useRef<HTMLFormElement>(null);
  const submitLock = useRef(false);
  const [step, setStep] = useState(0);
  const [review, setReview] = useState<Record<string, string>>({});
  const currentStep = steps?.[step];
  const lastStep = !steps || step === steps.length - 1;
  useEffect(() => { submitLock.current = false; }, [state]);
  useEffect(() => { if (state?.ok) clearLeadKey(gate); }, [state, gate]);
  useEffect(() => {
    if (!steps) return;
    const firstError = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (state?.status === "invalid" && firstError) firstError.focus({ preventScroll: true });
    else if (step > 0) {
      const heading = formRef.current?.querySelector<HTMLElement>("h3");
      heading?.focus({ preventScroll: true });
      // Act II directive (29 Nov 2026): on a phone the next step can start above or below the screen, so Continue looked as if it
      // did nothing. Bring the step heading into view, clear of the fixed navigation.
      const top = heading?.getBoundingClientRect().top;
      if (heading && top !== undefined && (top < 96 || top > window.innerHeight * 0.6)) {
        const y = Math.max(0, top + window.scrollY - 120);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (lenis) lenis.scrollTo(y, { duration: reduced ? 0 : 0.8 });
        else window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
      }
    }
  }, [step, steps, state, lenis]);

  useEffect(() => {
    if (!steps || state?.status !== "invalid" || !state.errors) return;
    const firstError = Object.keys(state.errors)[0];
    const next = steps.findIndex((item) => item.fields.includes(firstError));
    const frame = requestAnimationFrame(() => {
      if (next >= 0) setStep(next);
      setReview(state.values ?? {});
    });
    return () => cancelAnimationFrame(frame);
  }, [state, steps]);

  const advance = () => {
    const form = formRef.current;
    if (!form || !steps || lastStep) return;
    for (const name of currentStep?.fields ?? []) {
      const input = form.elements.namedItem(name);
      if ((input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement) && !input.reportValidity()) return;
    }
    // "At least one of" (email or phone): checked here, so the server never has to send the parent back to this step.
    const group = currentStep?.anyOf;
    if (group) {
      const filled = group.fields.some((name) => {
        const input = form.elements.namedItem(name);
        return input instanceof HTMLInputElement && input.value.trim() !== "";
      });
      const first = form.elements.namedItem(group.fields[0]);
      if (!filled && first instanceof HTMLInputElement) {
        first.setCustomValidity(group.message);
        first.reportValidity();
        const clear = () => first.setCustomValidity("");
        for (const name of group.fields) {
          const input = form.elements.namedItem(name);
          if (input instanceof HTMLInputElement) input.addEventListener("input", clear, { once: true });
        }
        return;
      }
    }
    setReview(Object.fromEntries(Array.from(new FormData(form).entries()).map(([name, value]) => [name, String(value)])));
    setStep((value) => Math.min(value + 1, steps.length - 1));
  };

  if (state?.ok && state.status === "sent") {
    return (
      <div className={cn("flex flex-col items-start gap-6", className)} role="status">
        <SealStamp label="RECEIVED" trigger="manual" play className="h-28 w-28" />
        <p className="t-story text-bone">{state.message}</p>
      </div>
    );
  }

  const v = state?.values ?? {};
  const unsent = state && (state.status === "not_configured" || state.status === "failed" || state.status === "rate_limited" || state.status === "blocked");

  return (
    <form
      // remount after each response so every field (selects included) is re-seeded with what was typed
      key={state ? `${state.status}:${JSON.stringify(v)}` : "fresh"}
      action={action}
      ref={formRef}
      // On the last step the summary follows what is chosen there too (e.g. the preferred batch), not only the earlier steps.
      onChange={(event) => {
        if (!steps || !lastStep) return;
        setReview(Object.fromEntries(Array.from(new FormData(event.currentTarget).entries()).map(([name, value]) => [name, String(value)])));
      }}
      onSubmit={(event) => {
        if (!lastStep) { event.preventDefault(); advance(); return; }
        if (submitLock.current || pending) { event.preventDefault(); return; }
        submitLock.current = true;
      }}
      className={cn("grid gap-x-8 gap-y-6 sm:grid-cols-2", steps && wizardStyles.form, className)}
      noValidate
      aria-describedby={`${id}-privacy`}
      aria-busy={pending}
    >
      <input type="hidden" name="gate" value={gate} />
      {steps && currentStep && <div className={wizardStyles.heading}>
        <div className={wizardStyles.progress}><span>Step {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
          <ol aria-label="Application progress">{steps.map((item, index) => <li key={item.title} aria-current={index === step ? "step" : undefined} data-complete={index <= step}><span className="sr-only">{item.title}</span></li>)}</ol>
        </div>
        <h3 tabIndex={-1}>{currentStep.title}</h3><p>{currentStep.description}</p>
      </div>}
      {/* honeypot: hidden from people and assistive tech */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {hidden && Object.entries(hidden).map(([k, val]) => <input key={k} type="hidden" name={k} value={val} />)}

      {unsent && (
        <div role="alert" className="border border-blood/60 bg-night p-4 sm:col-span-2">
          <p className="label text-blood">{state.status === "not_configured" ? "Not sent · online submission not connected" : state.status === "rate_limited" ? "Not sent · too many attempts" : "Not sent"}</p>
          <p className="mt-2 text-sm text-sand">{state.message}</p>
          {fallbackEmail && (
            <a href={`mailto:${fallbackEmail}`} className="label mt-3 inline-block text-gold hover:text-bone">
              Email {fallbackEmail} →
            </a>
          )}
        </div>
      )}

      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const err = state?.errors?.[f.name];
        const common = {
          id: fid,
          name: f.name,
          required: f.required,
          autoComplete: f.autoComplete ?? (f.type === "email" ? "email" : f.type === "tel" ? "tel" : undefined),
          defaultValue: v[f.name] ?? "",
          "aria-required": f.required || undefined,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${fid}-err` : f.hint ? `${fid}-hint` : undefined,
          className: cn("field", err && "border-blood"),
        };
        return (
          <div key={f.name} data-lead-field={f.name} hidden={Boolean(steps && !currentStep?.fields.includes(f.name))} className={cn("flex flex-col gap-1", (f.wide || f.type === "textarea") && "sm:col-span-2")}>
            <label htmlFor={fid} className="label text-dust">
              {f.label}
              {f.required && (
                <span className="ml-1 text-brass" aria-hidden>
                  *
                </span>
              )}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} />
            ) : f.type === "select" ? (
              <select {...common}>
                <option value="" disabled>
                  Choose…
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
                {f.groups?.map((g) => (
                  <optgroup key={g.label} label={g.label}>
                    {g.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            ) : f.type === "date" ? (
              <input {...common} type="date" min={today} />
            ) : (
              <input {...common} type={f.type ?? "text"} inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined} />
            )}
            {f.hint && !err && (
              <p id={`${fid}-hint`} className="t-ui text-xs text-dust">
                {f.hint}
              </p>
            )}
            {err && (
              <p id={`${fid}-err`} className="t-ui text-xs text-blood">
                {err}
              </p>
            )}
          </div>
        );
      })}
      <div hidden={!lastStep} className="sm:col-span-2"><LeadFormExtras gate={gate} hub={hidden?.hub} error={state?.errors?.consent} /></div>
      {steps && lastStep && <dl className={wizardStyles.review} aria-label="Application review">{fields.map((field) => <div key={field.name}><dt>{field.label}</dt><dd>{review[field.name] || "Not provided"}</dd></div>)}</dl>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="t-ui text-xs text-dust" aria-live="polite">
          {state?.status === "invalid" ? <span className="text-blood">{state.message}</span> : <span>Fields marked * are required.</span>}
          <p id={`${id}-privacy`} className="mt-1">
            Privacy: these details are used only to reply to this enquiry and are never sold or shared. Do not include medical or payment information.{" "}
            <Link href="/privacy" className="underline decoration-line underline-offset-2 hover:text-bone">
              Privacy notice
            </Link>
          </p>
        </div>
        {steps && step > 0 && <button type="button" onClick={() => setStep((value) => value - 1)} disabled={pending} className={wizardStyles.back}>Back</button>}
        {!lastStep ? <button key="advance" type="button" onClick={(event) => { event.preventDefault(); advance(); }} className={wizardStyles.continue}>Continue <span aria-hidden>→</span></button> : <BrassBorder key="submit" type="submit" disabled={pending} aria-disabled={pending} light="--color-night" className="shrink-0 border-transparent bg-gold px-6 py-4 uppercase text-night hover:bg-bone hover:text-night disabled:opacity-60">
          {pending && <span aria-hidden className="mr-2 inline-block h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" />}
          {pending ? "Sending…" : submitLabel}
        </BrassBorder>}
      </div>
    </form>
  );
}
