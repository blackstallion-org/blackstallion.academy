"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

type Block = { id: string; tab: string; title: string; body: string };

/**
 * /stpci · "Who it is for" (chairman's Master Update Document, Dec 2026): schools, cadets, parents & principals as tabs.
 * Roving tabindex with arrow keys, Home and End (house rule: tabs are real buttons with a visible focus ring). Without
 * JavaScript, or for a search engine, every panel is in the HTML; only the active one is shown.
 */
export function AudienceTabs({ label, blocks }: { label: string; blocks: readonly Block[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  const focus = (i: number) => {
    const n = (i + blocks.length) % blocks.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); focus(i + 1); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); focus(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); focus(0); }
    else if (e.key === "End") { e.preventDefault(); focus(blocks.length - 1); }
  };

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-16">
      <div role="tablist" aria-label={label} aria-orientation="vertical" className="flex flex-wrap gap-3 lg:flex-col lg:gap-0">
        {blocks.map((b, i) => (
          <button
            key={b.id}
            ref={(el) => { tabs.current[i] = el; }}
            id={`${base}-tab-${b.id}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${base}-panel-${b.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "label min-h-11 border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:border-0 lg:border-l-2 lg:px-6 lg:py-5",
              active === i ? "border-gold text-gold" : "border-line text-sand hover:text-bone",
            )}
          >
            {b.tab}
          </button>
        ))}
      </div>
      {blocks.map((b, i) => (
        <div
          key={b.id}
          id={`${base}-panel-${b.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${b.id}`}
          hidden={active !== i}
          tabIndex={0}
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <h3 className="t-voice text-[clamp(1.7rem,2.6vw,2.4rem)] leading-tight text-bone">{b.title}</h3>
          <p className="t-story mt-5 max-w-2xl text-lg leading-relaxed text-sand">{b.body}</p>
        </div>
      ))}
    </div>
  );
}
