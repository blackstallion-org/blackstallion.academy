"use client";

import { useId, useState } from "react";
import { boardBrief, schoolSharePct } from "@/lib/content/schools";
import { inr, price } from "@/lib/content/pricing";

/**
 * The Yield Calculator inside the School Board & Partnership Brief (founder's directive, 29 Nov 2026): the school's share of the net
 * monthly tuition pool by active cadets, Slab I (25%) up to 75 and Slab II (30%) from 76, on net collected base tuition (₹12,500 a
 * cadet a month, no GST, no Welcome Kit). Illustrative; the MOU sets the final terms.
 */
export function YieldCalculator() {
  const id = useId();
  const [cadets, setCadets] = useState(75);
  const pct = schoolSharePct(cadets);
  const slab = pct === 30 ? boardBrief.slabs[1] : boardBrief.slabs[0];
  const pool = cadets * price.core;
  const school = Math.round((pool * pct) / 100);
  const rows: [string, string, boolean?][] = [
    ["Net monthly tuition pool", inr(pool)],
    [`Host school share (${pct}%)`, inr(school), true],
    [`BSAH operational share (${100 - pct}%)`, inr(pool - school)],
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
        min={10}
        max={300}
        step={1}
        value={cadets}
        onChange={(e) => setCadets(Number(e.target.value))}
        aria-valuetext={`${cadets} active cadets, ${slab.name}`}
        className="mt-3 block min-h-11 w-full accent-[var(--color-gold)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      />
      <div className="mt-1 flex justify-between font-mono text-[0.68rem] text-dust"><span>10</span><span>75 | 76</span><span>300</span></div>
      <p className="mt-5 text-sand"><span className="text-gold">{slab.name}</span> · {slab.cadets}</p>
      <dl className="mt-5 divide-y divide-line border-y border-line" aria-live="polite">
        {rows.map(([k, v, strong]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
            <dt className="text-sand">{k}</dt>
            <dd className={strong ? "font-mono text-lg text-gold" : "font-mono text-bone"}>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-dust">{boardBrief.basis} {boardBrief.caveat}</p>
    </div>
  );
}
