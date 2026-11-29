import Link from "next/link";
import type { Covenant } from "@/lib/content/history/covenants";
import { cn } from "@/lib/utils";

/**
 * The bridge from a legend to today's arena (owner, 29 Nov 2026): a warm-ivory panel with a 4 px champagne-gold rule on the left,
 * an uppercase kicker, a serif display heading, the owner's copy and one quiet call to action. Set apart from the painted scroll
 * cards on purpose. `scroll` sits inside a history scroll (.hs palette); `film` sits on the site's own tokens (the Alexander
 * exhibition), where it follows the page's light or dark theme.
 */
export function CovenantBlock({ covenant, id, tone = "scroll", className }: { covenant: Covenant; id: string; tone?: "scroll" | "film"; className?: string }) {
  const scroll = tone === "scroll";
  return (
    <section aria-labelledby={`${id}-h`} className={cn("gutter py-[clamp(3.5rem,8vh,6rem)]", scroll && "border-t border-[var(--hs-rule)]", className)}>
      <div
        className={cn(
          "mx-auto max-w-6xl border-l-4 px-[clamp(1.25rem,4vw,3rem)] py-[clamp(1.75rem,4vw,3rem)]",
          scroll ? "border-[var(--hs-gold)] bg-[color-mix(in_srgb,var(--hs-ivory)_55%,var(--color-ember))] shadow-[0_1px_0_var(--hs-rule)]" : "border-gold bg-ember",
        )}
      >
        <p className={cn(scroll ? "hs-label hs-covenant-kicker" : "label text-gold")}>{covenant.kicker}</p>
        <h2 id={`${id}-h`} className={cn("mt-4 max-w-4xl text-balance leading-[1.12]", scroll ? "hs-h2" : "t-voice text-[clamp(1.8rem,1.2rem+2vw,2.8rem)] text-bone")}>
          {covenant.title}
        </h2>
        <div className="mt-6 max-w-[44rem]">
          {covenant.paragraphs.map((p, i) => (
            <p
              key={i}
              className={cn(
                "mb-5 last:mb-0 text-[1.1rem] leading-[1.75]",
                scroll ? "font-[family-name:var(--font-serif)] text-[var(--hs-ink-soft)]" : "t-story text-sand",
              )}
            >
              {p}
            </p>
          ))}
        </div>
        <Link
          href={covenant.cta.href}
          className={cn(
            "group mt-8 inline-flex min-h-11 items-center gap-3 font-[family-name:var(--font-sans)] text-[0.74rem] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
            scroll ? "text-[var(--hs-ink)] hover:text-[var(--hs-vermilion)] focus-visible:outline-[var(--hs-gold)]" : "text-gold hover:text-bone focus-visible:outline-gold",
          )}
        >
          <span aria-hidden>[</span> {covenant.cta.label} <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span> <span aria-hidden>]</span>
        </Link>
      </div>
    </section>
  );
}
