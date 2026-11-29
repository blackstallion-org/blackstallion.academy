"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { appScreens } from "@/lib/content/app";
import { transition } from "@/lib/motion/tokens";
import { useReducedMotion } from "@/lib/motion/reduced";
import { cn } from "@/lib/utils";

/**
 * The app page's signature: a phone, angled a little, with a champagne-gold rim, and three tabs beside it (Parent View, Cadet Rank, Session
 * Log). Choosing a tab cross-fades the card inside the screen. Tabs: roving tabindex with the arrow keys, Home and End. Reduced
 * motion: no tilt, and the card fades without moving. Every screen is SAMPLE DATA.
 */
export function PhoneShowcase() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const screen = appScreens[selected];
  const last = appScreens.length - 1;

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const to =
      event.key === "ArrowRight" || event.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : -1;
    if (to < 0) return;
    event.preventDefault();
    setSelected(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,26rem)_auto] lg:justify-center lg:gap-28">
      <div>
        <div role="tablist" aria-label="App screens" className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
          {appScreens.map((s, index) => {
            const active = index === selected;
            return (
              <button
                key={s.id}
                ref={(el) => { tabs.current[index] = el; }}
                type="button"
                role="tab"
                id={`app-tab-${s.id}`}
                aria-selected={active}
                aria-controls="app-screen"
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => onKey(event, index)}
                className={cn(
                  "flex min-h-14 items-center gap-4 border-l-2 px-5 py-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                  active ? "border-gold text-bone" : "border-line text-dust hover:border-brass hover:text-sand",
                )}
              >
                <span className="font-mono text-xs text-brass">0{index + 1}</span>
                <span className="t-voice text-[clamp(1.3rem,2vw,1.75rem)] leading-tight">{s.tab}</span>
              </button>
            );
          })}
        </div>
        <p className="label mt-6 text-[0.62rem] text-dust">Sample data · the app is being built</p>
      </div>

      {/* the phone */}
      <div className="mx-auto [perspective:1400px]">
        <div
          className="relative h-[min(600px,78svh)] w-[min(296px,78vw)] rounded-[46px] border border-[color-mix(in_srgb,var(--color-gold)_65%,transparent)] bg-[var(--color-charcoal)] p-3 shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-gold)_25%,transparent),0_0_48px_-6px_color-mix(in_srgb,var(--color-gold)_45%,transparent),0_40px_90px_-30px_rgb(0_0_0/0.7)]"
          style={{ transform: reduced ? undefined : "rotateY(-9deg) rotateX(3deg)", transformStyle: "preserve-3d" }}
        >
          <div aria-hidden className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div id="app-screen" role="tabpanel" tabIndex={0} aria-labelledby={`app-tab-${screen.id}`} className="tone-dark relative focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold h-full overflow-hidden rounded-[36px] bg-night px-5 pb-6 pt-12">
            <p className="flex items-center justify-between font-mono text-[0.6rem] tracking-[0.12em] text-brass">
              <span>BSAH · SOVEREIGN</span>
              <span className="text-blood">SAMPLE</span>
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={screen.id}
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -6 }}
                transition={transition.ui}
                className="mt-5"
              >
                <p className="label text-[0.62rem] text-gold">{screen.tab}</p>
                <h3 className="t-voice mt-1 text-[1.35rem] leading-tight text-bone">{screen.title}</h3>
                <dl className="mt-4 divide-y divide-line border-y border-line">
                  {screen.rows.map((r) => (
                    <div key={r.k} className="py-2.5">
                      <dt className="label text-[0.58rem] text-dust">{r.k}</dt>
                      <dd className="mt-0.5 text-[0.86rem] leading-snug text-sand">{r.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 border-l border-gold pl-3">
                  <p className="label text-[0.58rem] text-brass">{screen.note.label}</p>
                  <p className="mt-1 text-[0.84rem] italic leading-snug text-sand">{screen.note.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
