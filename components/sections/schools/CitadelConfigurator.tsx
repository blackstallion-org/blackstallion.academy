"use client";

import Link from "next/link";
import React, { useActionState, useEffect, useState, useRef } from "react";
import { submitLead } from "@/app/actions";
import { clearLeadKey, LeadFormExtras } from "@/components/sections/shared/LeadFormExtras";
import { useDialogFocus } from "@/lib/motion/use-dialog-focus";
import { HUB_DATA } from "./citadel/citadelData";
import { inr, price } from "@/lib/content/pricing";
import { SHARE_TIERS, schoolShare } from "@/lib/content/schools";

const lakh = (n: number) => `₹${(n / 100000).toFixed(2)} L`;

/**
 * "Run the numbers": the tuition-return simulator and the draft-MOU request for school boards.
 * The 3D campus hero, the tier cards and the "seven implementation layers" notes that used to sit above it are gone (28 Oct 2026):
 * the campus is shown, once, by `CampusExperience` further down the page.
 */
export function CitadelConfigurator() {
  const [currentHub, setCurrentHub] = useState<"standard" | "signature" | "royal">("standard");
  const [cadets, setCadets] = useState(60);
  const [mouModalOpen, setMouModalOpen] = useState(false);
  const [mouState, mouAction, mouPending] = useActionState(submitLead, null);
  useEffect(() => { if (mouState?.ok) clearLeadKey("mou"); }, [mouState]);
  const scopeRef = useRef<HTMLDivElement>(null);
  useDialogFocus(mouModalOpen, scopeRef);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMouModalOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);

  const handleSelectHub = (hubKey: "standard" | "signature" | "royal") => {
    setCurrentHub(hubKey);
    const data = HUB_DATA[hubKey];
    setCadets(data.defaultCadets);
  };

  const hubInfo = HUB_DATA[currentHub];

  // The two-tier rule (owner's blueprint, 28 Nov 2026), computed once in lib/content/schools.ts.
  const r = schoolShare(cadets);
  const upperTier = r.pct === SHARE_TIERS.upper;
  const schoolAnnualLakhs = r.schoolYear / 100000;

  return (
    <div ref={scopeRef} className="relative w-full bg-night text-bone font-sans overflow-x-hidden ">
      {/* ===================================================================== */}
      {/* SECTION 4: INTERACTIVE SCHOOL BOARD ROI & TUITION RETURN CALCULATOR   */}
      {/* ===================================================================== */}
      <section id="calculator" className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div id="roi-section" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sliders */}
          <div className="lg:col-span-7 bg-ember border border-line p-6 sm:p-8">
            <div className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase mb-2">
              INTERACTIVE YIELD CALCULATOR · SCHOOL BOARD TREASURY
            </div>
            <h2 className="mb-4 text-bone"><span className="t-inscribe block text-3xl">Run the numbers</span><span className="t-voice block text-3xl text-gold">your institutional yield.</span></h2>
            <p className="text-sm text-sand mb-6">
              Your school receives 25% of the Net Monthly Tuition Pool up to {SHARE_TIERS.threshold} active cadets, and 30% for {SHARE_TIERS.threshold + 1}+ active cadets, calculated on {inr(price.core)} base tuition per cadet a month, excluding GST and the {inr(price.kit)} Welcome Kit.
            </p>

            {/* Hub Selector Pills */}
            <div className="mb-6">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-bone mb-2">
                Selected Campus Hub Configuration
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {(['standard', 'signature', 'royal'] as const).map((hKey) => {
                  const isMatch = currentHub === hKey;
                  const label =
                    hKey === 'standard' ? 'Standard (4 Stables)' : hKey === 'signature' ? 'Signature (8 Stables)' : 'Royal (12 Stables)';
                  return (
                    <button
                      key={hKey}
                      type="button"
                      onClick={() => handleSelectHub(hKey)}
                      className={`py-2.5 px-3 text-xs font-semibold rounded border transition cursor-pointer ${
                        isMatch
                          ? 'border-leather bg-leather text-ivory'
                          : 'border-line bg-night text-bone hover:border-gold'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active cadets: the one input. Step 1 so the 75 / 76 boundary can be reached exactly (arrow keys move one cadet). */}
            <div className="mb-6">
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2">
                <label htmlFor="calc-cadets" className="text-xs font-semibold uppercase tracking-wider text-bone">
                  Active cadets
                </label>
                <span className="font-display text-xl text-gold">{cadets} cadets</span>
              </div>
              <input
                id="calc-cadets"
                type="range"
                min={10}
                max={400}
                step={1}
                value={cadets}
                aria-valuetext={`${cadets} active cadets, ${r.pct}% share`}
                onChange={(e) => setCadets(Number(e.target.value))}
                className="w-full accent-gold min-h-11"
              />
              {/* The 75 | 76 mark sits where the tier changes on the 10–400 track, not in the middle. */}
              <div className="relative h-4 text-[10px] text-dust mt-1">
                <span className="absolute left-0">10</span>
                <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${((SHARE_TIERS.threshold + 0.5 - 10) / 390) * 100}%` }}>{SHARE_TIERS.threshold} | {SHARE_TIERS.threshold + 1}</span>
                <span className="absolute right-0">400</span>
              </div>
            </div>

            {/* The two tiers: the one that applies is lit */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Revenue-share tiers">
              {[
                { on: !upperTier, pct: SHARE_TIERS.base, line: `Up to ${SHARE_TIERS.threshold} active cadets` },
                { on: upperTier, pct: SHARE_TIERS.upper, line: `${SHARE_TIERS.threshold + 1}+ active cadets` },
              ].map((t) => (
                <div key={t.pct} aria-current={t.on ? "true" : undefined} className={`border p-4 transition-colors ${t.on ? "border-gold bg-night" : "border-line"}`}>
                  <div className={`font-display text-3xl ${t.on ? "text-gold" : "text-dust"}`}>{t.pct}%</div>
                  <div className="text-xs text-sand mt-1">{t.line}</div>
                  <div className="text-[10px] uppercase tracking-wider text-dust mt-1">of the Net Monthly Tuition Pool</div>
                </div>
              ))}
            </div>
          </div>

          {/* Output Card */}
          <div className="lg:col-span-5 tone-dark bg-night text-bone p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4 mb-6">
                <div>
                  <div className="text-[10px] tracking-[0.2em] text-brass uppercase">PROJECTED SCHOOL RETURN</div>
                  <div className="t-voice text-xl text-bone">{hubInfo.name} · {hubInfo.landLabel.replace('SITE - ', '')}</div>
                </div>
                <span className="px-2.5 py-1 border border-line text-brass text-[10px] font-semibold tracking-widest uppercase">
                  School-allocated arena
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-dust">
                    Annual Net Return to School Board
                  </div>
                  <div className="font-display text-4xl sm:text-5xl text-gold mt-1">
                    {lakh(r.schoolYear)}
                  </div>
                  <div className="text-[11px] text-dust mt-1">
                    {r.pct}% of base tuition · {inr(Math.round(r.schoolMonth))} a month
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-line">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-dust">5-Year School Endowment</div>
                    <div className="font-display text-2xl text-bone mt-0.5">
                      {lakh(r.schoolFiveYear)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-dust">Arena &amp; stalls (indicative)</div>
                    <div className="font-display text-2xl text-brass mt-0.5">{hubInfo.price}</div>
                  </div>
                </div>

                <div className="border border-line p-4 text-xs space-y-1.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-dust">Net Monthly Tuition Pool:</span>
                    <span className="font-semibold text-bone">{inr(r.monthlyPool)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-dust">Share tier:</span>
                    <span className="font-semibold text-gold">{r.pct}% ({upperTier ? `${SHARE_TIERS.threshold + 1}+ cadets` : `up to ${SHARE_TIERS.threshold} cadets`})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dust">Arena &amp; stalls:</span>
                    <span className="font-semibold text-gold">Allocated by the school</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dust">Horses, instructors, insurance &amp; utilities:</span>
                    <span className="font-semibold text-bone">Deployed by BSAH</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setMouModalOpen(true)}
                className="flex-1 py-3 px-4 bg-ivory hover:bg-parch text-charcoal text-[11px] font-semibold tracking-[0.18em] uppercase transition text-center cursor-pointer"
              >
                Generate Draft MOU with These Figures →
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-dust">
          <p>
            <strong className="text-bone uppercase tracking-wider">Notice:</strong> Figures are illustrative, on base tuition excluding GST and the Welcome Kit; the signed MOU sets the final terms. Hub dimensions, prices and capacities are design concepts to be checked against approved BSAH specifications.
          </p>
          <Link
            href="/schools"
            className="text-gold font-semibold uppercase tracking-widest hover:underline shrink-0"
          >
            The Citadel: the campus model →
          </Link>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MODAL 1: REQUEST A DRAFT MOU FORM                                     */}
      {/* ===================================================================== */}
      {mouModalOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="citadel-mou-title" className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 backdrop-blur-sm p-4">
          <div className="bg-ember border border-brass max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setMouModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-umber hover:bg-leather hover:text-ivory flex items-center justify-center text-sm font-bold transition cursor-pointer"
              aria-label="Close MOU Modal"
            >
              ✕
            </button>
            <div className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase mb-1">
              Campus partnership
            </div>
            <h3 id="citadel-mou-title" className="font-serif text-2xl sm:text-3xl text-bone mb-2">Request a draft MOU</h3>
            <p className="text-xs text-dust mb-5">
              Share your school details and we will prepare a partnership brief for your review.
            </p>

            <form
              key={mouState ? `${mouState.status}:${JSON.stringify(mouState.values)}` : "fresh"}
              action={mouAction}
              aria-busy={mouPending}
              onSubmit={(event) => { if (mouPending) event.preventDefault(); }}
              className="space-y-4 text-xs"
            >
              <input type="hidden" name="gate" value="mou" />
              <input type="hidden" name="message" value={`Hub ${currentHub}; ${cadets} cadets; campus assessment enquiry`} />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div>
                <label htmlFor="citadel-mou-organisation" className="block font-semibold uppercase tracking-wider text-bone mb-1">
                  Institution / School Name *
                </label>
                <input id="citadel-mou-organisation" name="organisation" defaultValue={mouState?.values?.organisation ?? ""} aria-invalid={Boolean(mouState?.errors?.organisation)}
                  type="text"
                  required
                  placeholder="e.g., The Doon Heritage International School"
                  className="w-full px-3 py-2.5 bg-night border border-line rounded focus:outline-none focus:border-gold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="citadel-mou-hub" className="block font-semibold uppercase tracking-wider text-bone mb-1">
                    Preferred Hub Model
                  </label>
                  <select id="citadel-mou-hub" name="hub"
                    value={currentHub}
                    onChange={(e) => handleSelectHub(e.target.value as typeof currentHub)}
                    className="w-full px-3 py-2.5 bg-night border border-line rounded focus:outline-none focus:border-gold"
                  >
                    <option value="standard">Standard Hub (0.5 Acre · 4 Stables)</option>
                    <option value="signature">Signature Hub (1.0 Acre · 8 Stables)</option>
                    <option value="royal">Royal Pavilion (1.5+ Acres · 12 Stables)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="citadel-mou-cohort" className="block font-semibold uppercase tracking-wider text-bone mb-1">
                    Estimated Cadet Cohort
                  </label>
                  <input id="citadel-mou-cohort"
                    type="text"
                    readOnly
                    value={`${cadets} Cadets (Est. ₹${schoolAnnualLakhs.toFixed(2)} L/yr Return)`}
                    className="w-full px-3 py-2.5 bg-umber/60 border border-line rounded text-sand"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="citadel-mou-name" className="block font-semibold uppercase tracking-wider text-bone mb-1">
                  Your name *
                  </label>
                  <input id="citadel-mou-name" name="name" defaultValue={mouState?.values?.name ?? ""} aria-invalid={Boolean(mouState?.errors?.name)}
                    type="text"
                    required
                  placeholder="Full name"
                    className="w-full px-3 py-2.5 bg-night border border-line rounded focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="citadel-mou-email" className="block font-semibold uppercase tracking-wider text-bone mb-1">
                    Official Email *
                  </label>
                  <input id="citadel-mou-email" name="email" defaultValue={mouState?.values?.email ?? ""} aria-invalid={Boolean(mouState?.errors?.email)}
                    type="email"
                    required
                    placeholder="trustee@school.edu.in"
                    className="w-full px-3 py-2.5 bg-night border border-line rounded focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <LeadFormExtras gate="mou" error={mouState?.errors?.consent} className="text-sand" />
              {mouState && (
                <div role={mouState.ok ? "status" : "alert"} className="p-3 rounded border border-gold text-bone font-medium">
                  <p>{mouState.message}</p>
                  {mouState.errors && <ul className="mt-2">{Object.values(mouState.errors).map((error) => <li key={error}>{error}</li>)}</ul>}
                  {!mouState.ok && <a href="mailto:partners@blackstallion.academy" className="mt-2 inline-block underline">Email the board office</a>}
                </div>
              )}

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setMouModalOpen(false)}
                  className="px-4 py-2.5 border border-line text-sand uppercase tracking-wider text-[10px] font-semibold rounded cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={mouPending || mouState?.status === "sent"}
                  className="px-6 py-2.5 bg-leather hover:bg-charcoal text-ivory uppercase tracking-widest text-[10px] font-semibold rounded shadow cursor-pointer"
                >
                  {mouPending ? "Sending request…" : mouState?.status === "sent" ? "Request received" : "Request MOU →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 2: EXPANDED ARCHITECTURAL SITE PLAN & LAYER DRAWER              */}
      {/* ===================================================================== */}
    </div>
  );
}
