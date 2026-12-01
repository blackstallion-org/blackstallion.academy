"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { hotspots, instrumentNodes } from "@/lib/content/anatomy";
import { NodePanel } from "./NodePanel";
import { cn } from "@/lib/utils";
import { StudioFilm } from "./StudioFilm";

type Props = {
  /** Restrict to some hotspot ids, in plate order. */
  only?: string[];
  className?: string;
};

const nodeOf = (id: string) => instrumentNodes.find((n) => n.id === id);

/**
 * Specimen Plate 02 · Conformation study, on the studio film of a living black Marwari (StudioFilm): choosing a point moves the
 * camera in while the film keeps playing, and that point's card opens beside the horse (from lg up) or under the plate.
 *
 * 29 Nov 2026 (founder's directive): seven points, head to tail; the same plate and card on home and /anatomy (the four-layer
 * `full` mode is retired). The quick-jump bar under the plate steps 1/7 to 7/7 (Prev, Next, a pill per point, or the arrow keys)
 * and stays in step with the pins on the horse.
 */
export function SpecimenPlate({ only, className }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNearViewport(true); observer.disconnect(); }
    }, { rootMargin: "200px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const points = useMemo(() => (only ? hotspots.filter((h) => only.includes(h.id)) : hotspots), [only]);
  const total = points.length;
  const [activeId, setActiveId] = useState(points[0].id);
  /** A point has been chosen: the film is in close and the card is open (otherwise the whole horse shows). */
  const [armed, setArmed] = useState(false);
  const pills = useRef<HTMLDivElement>(null);
  const [controlsSlot, setControlsSlot] = useState<HTMLDivElement | null>(null);
  const choose = (id: string) => { setActiveId(id); setArmed(true); };
  const close = () => setArmed(false);
  const index = Math.max(0, points.findIndex((h) => h.id === activeId));
  const activeNode = nodeOf(points[index].id) ?? null;
  const step = (by: number) => choose(points[armed ? (index + by + total) % total : by > 0 ? 0 : total - 1].id);

  // keep the chosen pill in view inside the bar (it scrolls sideways on a phone), without moving the page
  useEffect(() => {
    const bar = pills.current;
    const pill = bar?.querySelector<HTMLElement>(`[data-point="${activeId}"]`);
    if (!bar || !pill || !armed) return;
    const left = bar.scrollLeft + pill.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - pill.offsetWidth) / 2;
    bar.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeId, armed]);

  const onKey = (e: KeyboardEvent) => {
    // leave browser shortcuts (Alt+Left is Back) and typing alone
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable='true']")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const filmPoints = useMemo(
    () => points.map((h) => ({ id: h.id, name: nodeOf(h.id)?.name ?? h.id, title: nodeOf(h.id)?.title ?? "", x: h.film.x, y: h.film.y })),
    [points],
  );
  const stepButton = "label min-h-11 shrink-0 border border-line px-3 text-sand transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <div ref={viewportRef} className={className} onKeyDown={onKey}>
      {/* the caption row; Play/Pause and Full screen sit at its right, outside the photo (owner, 1 Dec 2026) */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-h-9 items-center gap-2">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="label text-[0.68rem] text-gold">Specimen plate 02 · Conformation study</span>
        </div>
        <div ref={setControlsSlot} className="flex flex-wrap items-center gap-2" />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
        {/* The stage has the film's own shape on a phone (so the film fills it) and is 16:9 from sm, with the film centred and its edges feathered. */}
        <div className="tone-photo relative aspect-[1596/1080] w-full overflow-hidden border border-line bg-black sm:aspect-[16/9]">
          {nearViewport ? (
            <StudioFilm
              activeId={armed ? activeId : "overview"}
              points={filmPoints}
              onSelect={(id) => {
                if (id === "overview") close();
                else choose(id);
              }}
              detail={
                <NodePanel node={armed ? activeNode : null} position={index + 1} total={total} surface="overlay" onClose={close} />
              }
              className="absolute inset-0 h-full w-full"
              controlsSlot={controlsSlot}
            />
          ) : null}
        </div>

        {/* the quick-jump bar: Prev, a pill per point (n/7), Next */}
        <div className="flex items-stretch gap-2" role="group" aria-label="Points on the plate">
          <button type="button" onClick={() => step(-1)} className={stepButton} aria-label="Previous point">
            <span aria-hidden>‹</span><span className="ml-1.5 hidden sm:inline">Prev</span>
          </button>
          <div ref={pills} className="flex min-w-0 flex-1 gap-2 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {points.map((h, i) => {
              const on = h.id === activeId && armed;
              return (
                <button
                  key={h.id}
                  type="button"
                  data-point={h.id}
                  onClick={() => choose(h.id)}
                  aria-pressed={on}
                  className={cn(
                    "label min-h-11 shrink-0 whitespace-nowrap border px-3 py-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold",
                    on ? "border-gold text-gold" : "border-line text-sand hover:text-bone",
                  )}
                >
                  <span className="font-mono text-[0.62rem] tracking-[0.1em] text-dust">{i + 1}/{total}</span>
                  <span className="ml-2">{nodeOf(h.id)?.name ?? h.id}</span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => step(1)} className={stepButton} aria-label="Next point">
            <span className="mr-1.5 hidden sm:inline">Next</span><span aria-hidden>›</span>
          </button>
        </div>

        {/* The film shows the card beside the horse from lg up; below that it sits here. */}
        <div aria-live="polite" className="min-h-[12rem] lg:hidden">
          {!armed ? (
            <p className="max-w-md text-sand">Choose a point on the horse, or step through them above, to look closer and see what it teaches the rider.</p>
          ) : (
            <NodePanel node={activeNode} position={index + 1} total={total} surface="inline" />
          )}
        </div>
      </div>
    </div>
  );
}
