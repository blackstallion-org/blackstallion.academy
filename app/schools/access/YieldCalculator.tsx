"use client";

import { useId, useState } from "react";
import { inr } from "@/lib/content/pricing";

type Slab = { name: string; cadets: string; school: number; bsah: number };

type Props = {
  /** The two slabs in order, from lib/content/board-terms.ts, passed in by the authorised server branch only. */
  slabs: [Slab, Slab];
  /** Active cadets at which the second slab begins. */
  slabTwoFrom: number;
  /** Net base tuition per cadet a month, before GST. */
  tuition: number;
  basis: string;
  caveat: string;
};

const MIN = 10;
const MAX = 300;

/**
 * The Yield Calculator inside the School Board & Partnership Brief (founder's directive, 29 Nov 2026): the school's share of the net
 * monthly tuition pool by active cadets (the first slab below `slabTwoFrom`, the second from it). Every figure arrives as a prop: this file is
 * public JavaScript, so it must not import the terms (lib/content/board-terms.ts is server only). Illustrative; the MOU sets the terms.
 */
export function YieldCalculator({ slabs, slabTwoFrom, tuition, basis, caveat }: Props) {
  const id = useId();
  const [cadets, setCadets] = useState(slabTwoFrom - 1);
  const slab = cadets >= slabTwoFrom ? slabs[1] : slabs[0];
  const pool = cadets * tuition;
  const school = Math.round((pool * slab.school) / 100);
  /** where the slab boundary sits on the track, in % */
  const breakAt = ((slabTwoFrom - 0.5 - MIN) / (MAX - MIN)) * 100;
  const rows: [string, string, boolean?][] = [
    ["Monthly tuition pool", inr(pool)],
    [`Host school share (${slab.school}%)`, inr(school), true],
    [`BSAH operational share (${slab.bsah}%)`, inr(pool - school)],
    ["Host school share, per year", inr(school * 12), true],
  ];
  return (
    <div className="plate p-6 sm:p-8">
      <p className="label text-brass">Yield calculator</p>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
        <label htmlFor={id} className="label text-bone">Active monthly cadets</label>
        <output htmlFor={id} className="font-mono text-2xl text-gold">{cadets}</output>
      </div>
      <input
        id={id}
        type="range"
        min={MIN}
        max={MAX}
        step={1}
        value={cadets}
        onChange={(e) => setCadets(Number(e.target.value))}
        aria-valuetext={`${cadets} active cadets, ${slab.name}`}
        className="mt-3 block min-h-11 w-full accent-[var(--color-gold)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      />
      <div aria-hidden className="relative mt-1 h-4 font-mono text-[0.68rem] text-dust">
        <span className="absolute left-0">{MIN}</span>
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${breakAt}%` }}>{slabTwoFrom - 1} | {slabTwoFrom}</span>
        <span className="absolute right-0">{MAX}</span>
      </div>
      <p className="mt-5 text-sand"><span className="text-gold">{slab.name}</span> · {slab.cadets}</p>
      <dl className="mt-5 divide-y divide-line border-y border-line" aria-live="polite">
        {rows.map(([k, v, strong]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
            <dt className="text-sand">{k}</dt>
            <dd className={strong ? "font-mono text-lg text-gold" : "font-mono text-bone"}>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-dust">{basis} {caveat}</p>
    </div>
  );
}
