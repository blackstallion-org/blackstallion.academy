"use server";

import { z } from "zod";
import { isIdempotencyKey, sanitizeAttribution } from "@/lib/leads/attribution";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { restHeaders, supabaseConfig } from "@/lib/supabase/rest";
import { forwardToFormspree } from "@/lib/leads/formspree";
import { webhookUrl } from "@/lib/env";

/**
 * The student vote (/vote, owner, 1 Dec 2026). Anonymous: the vote, a school, a city and an optional class; no name, e-mail
 * or phone. Stored through public.submit_school_vote (supabase/migrations/20261201002100_school_votes.sql) when Supabase is
 * configured; otherwise forwarded to the lead webhook or Formspree, so a campaign can start before the migration is applied.
 * Like the enquiry forms, it never reports success for a vote that was not delivered. No personal data is logged.
 */

export type VoteState =
  | {
      ok: boolean;
      status: "sent" | "invalid" | "not_configured" | "failed" | "rate_limited" | "blocked";
      message: string;
      errors?: Record<string, string>;
      values?: Record<string, string>;
    }
  | null;

const schema = z.object({
  vote: z.enum(["yes", "no"], { message: "Choose yes or no" }),
  school: z.string().trim().min(2, "Enter your school's name").max(120, "Use 120 characters or fewer"),
  city: z.string().trim().min(2, "Enter your city").max(60, "Use 60 characters or fewer"),
  classLevel: z.enum(["6", "7", "8", "9", "10", "11", "12"]).optional().or(z.literal("")),
});

async function clientKey(): Promise<string> {
  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "").trim().slice(0, 64) || "unknown";
  } catch {
    return "unknown";
  }
}

const THANKS = "Vote counted. Share this page with your classmates: every vote moves your school up the list.";

export async function submitVote(_prev: VoteState, formData: FormData): Promise<VoteState> {
  const raw = Object.fromEntries([...formData.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]));
  if (raw.website) return { ok: false, status: "invalid", message: "Submission rejected." }; // honeypot
  const values = { vote: raw.vote ?? "", school: raw.school ?? "", city: raw.city ?? "", classLevel: raw.classLevel ?? "" };
  const parsed = schema.safeParse(raw);
  const errors: Record<string, string> = {};
  if (!parsed.success) for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
  if (raw.consent !== "yes") errors.consent = "Please tick the box so we can count your vote";
  if (!parsed.success || Object.keys(errors).length) return { ok: false, status: "invalid", message: "Please check the highlighted fields.", errors, values };

  const supabase = supabaseConfig();
  const hook = webhookUrl("LEAD_WEBHOOK_URL", process.env.LEAD_WEBHOOK_URL);
  const formspree = process.env.FORMSPREE_ENDPOINT;
  if (!(supabase?.url && supabase.publishable) && !hook && !formspree) {
    return { ok: false, status: "not_configured", message: "Your vote is valid but was NOT counted: online voting is not connected yet. Please try again soon.", values };
  }

  const ip = await clientKey();
  const limit = await consumeRateLimit("vote", ip);
  if (!limit.allowed) return { ok: false, status: "rate_limited", message: "Too many votes from this connection. Please try again in ten minutes.", values };
  const human = await verifyTurnstile(raw["cf-turnstile-response"], ip === "unknown" ? undefined : ip);
  if (!human.ok) return { ok: false, status: "blocked", message: "We could not confirm this vote came from a person. Nothing was counted. Please try again.", values };

  const idem = isIdempotencyKey(raw.idem) ? raw.idem : `srv_${crypto.randomUUID().replace(/-/g, "")}`;
  const attribution = sanitizeAttribution(raw);
  const { vote, school, city, classLevel } = parsed.data;
  const delivered: string[] = [];
  let duplicate = false;

  if (supabase?.url && supabase.publishable) {
    try {
      const res = await fetch(`${supabase.url}/rest/v1/rpc/submit_school_vote`, {
        method: "POST",
        headers: restHeaders(supabase.secret ?? supabase.publishable),
        body: JSON.stringify({ p_vote: vote === "yes", p_school: school, p_city: city, p_class: classLevel || null, p_attribution: attribution, p_idempotency_key: idem }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const body = (await res.json().catch(() => null)) as { status?: string } | null;
        duplicate = body?.status === "duplicate";
        delivered.push("database");
      } else console.error(JSON.stringify({ event: "vote.db_rejected", status: res.status }));
    } catch {
      console.error(JSON.stringify({ event: "vote.db_unreachable" }));
    }
  }

  const fields = { vote, school, city, class: classLevel || "" };
  if (!duplicate && !delivered.length && formspree) {
    const flatAttr = Object.fromEntries(Object.entries(attribution).map(([k, v]) => [`source_${k}`, v]));
    const res = await forwardToFormspree({ _subject: "Student vote · BSAH website", form: "vote", reference: idem, ...fields, ...flatAttr });
    if (res.ok) delivered.push("formspree");
  }
  if (!duplicate && !delivered.length && hook) {
    try {
      const res = await fetch(hook, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": idem,
          ...(process.env.LEAD_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}),
        },
        body: JSON.stringify({ gate: "vote", submittedAt: new Date().toISOString(), idempotencyKey: idem, attribution, fields }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) delivered.push("webhook");
    } catch {
      console.error(JSON.stringify({ event: "vote.webhook_unreachable" }));
    }
  }

  if (!duplicate && !delivered.length) return { ok: false, status: "failed", message: "Your vote could not be counted just now. Please try again in a minute.", values };
  console.info(JSON.stringify({ event: duplicate ? "vote.duplicate" : "vote.received", channels: delivered }));
  if (duplicate) return { ok: true, status: "sent", message: "Already counted. One vote per visit is enough." };
  return { ok: true, status: "sent", message: THANKS };
}
