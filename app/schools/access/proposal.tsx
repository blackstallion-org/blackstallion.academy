import Link from "next/link";
import { CampusPlan } from "./CampusPlan";
import { YieldCalculator } from "./YieldCalculator";
import { LeadForm } from "@/components/sections/shared/LeadForm";
import { boardBrief } from "@/lib/content/board-terms";
import { price } from "@/lib/content/pricing";

/** Only what the calculator shows, as plain props. */
const slabProps = ({ name, cadets, school, bsah }: (typeof boardBrief.slabs)[number]) => ({ name, cadets, school, bsah });

// Imported only by the authorized server branch; never embed confidential assets in public/.
/**
 * The School Board & Partnership Brief (founder's directive, 29 Nov 2026): slabs, obligations, yield calculator, plan and MOU request.
 * A server component: the terms come from lib/content/board-terms.ts (server only) and reach the browser only as this render's output
 * and the calculator's props. The access code is shared by every board, so the MoU request asks which school it is for.
 */
export function TrusteeProposal() {
  return <div className="mt-12 space-y-16">
    <p className="t-story max-w-3xl text-sand">{boardBrief.intro}</p>

    <section aria-labelledby="slabs-h">
      <h2 id="slabs-h" className="t-voice text-3xl text-bone">The revenue-share slabs</h2>
      <div className="mt-6 max-w-4xl overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <caption className="sr-only">Institutional tiers, active monthly cadets, host school share and BSAH operational share</caption>
          <thead>
            <tr className="border-b border-gold/60">
              {["Institutional tier", "Active monthly cadets", "Host school share (net tuition)", "BSAH operational share"].map((h) => <th key={h} scope="col" className="label py-3 pr-4 text-[0.68rem] text-brass">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {boardBrief.slabs.map((s) => (
              <tr key={s.name} className="border-b border-line">
                <th scope="row" className="t-voice py-4 pr-4 text-lg text-bone">{s.name}</th>
                <td className="py-4 pr-4 text-sand">{s.cadets}</td>
                <td className="py-4 pr-4 text-sand"><span className="font-mono text-gold">{s.school}%</span> {boardBrief.shareOf}{s.cap ? " (cap)" : ""}</td>
                <td className="py-4 pr-4 text-sand"><span className="font-mono text-bone">{s.bsah}%</span> ({s.note})</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-sm text-dust">{boardBrief.basis}</p>
    </section>

    <section aria-labelledby="split-h">
      <h2 id="split-h" className="t-voice text-3xl text-bone">Who provides what</h2>
      <div className="mt-6 grid max-w-4xl gap-10 md:grid-cols-2">
        <div><h3 className="label text-gold">The host school builds</h3><ul className="mt-4 divide-y divide-line border-y border-line">{boardBrief.host.map((x) => <li key={x} className="py-3 text-sand">{x}</li>)}</ul></div>
        <div><h3 className="label text-gold">BSAH deploys</h3><ul className="mt-4 divide-y divide-line border-y border-line">{boardBrief.bsah.map((x) => <li key={x} className="py-3 text-sand">{x}</li>)}</ul></div>
      </div>
    </section>

    <section aria-labelledby="yield-h" className="max-w-3xl">
      <h2 id="yield-h" className="t-voice mb-6 text-3xl text-bone">Run the numbers</h2>
      <YieldCalculator
        slabs={[slabProps(boardBrief.slabs[0]), slabProps(boardBrief.slabs[1])]}
        slabTwoFrom={boardBrief.slabTwoFrom}
        tuition={price.core}
        basis={boardBrief.basis}
        caveat={boardBrief.caveat}
      />
    </section>

    <section aria-labelledby="private-plan-h"><h2 id="private-plan-h" className="t-voice text-3xl text-bone">Campus arena · concept plan</h2><p className="mt-3 text-sm text-sand">Standard 6-Stall Citadel · ~0.18–0.21 acre · 6 loose boxes. Illustrative plan, not an approved engineering drawing. Site-specific 3D blueprints will be supplied after the campus survey.</p><CampusPlan /></section>
    <section aria-labelledby="private-mou-h" className="max-w-3xl"><h2 id="private-mou-h" className="t-voice mb-8 text-3xl text-bone">Request your MoU discussion</h2><p className="mb-8 text-sand">Or draft one yourself: <Link href="/schools/mou" className="text-gold underline underline-offset-4">the draft MOU</Link>.</p><LeadForm gate="mou" submitLabel="Request MoU discussion" fallbackEmail="partners@blackstallion.academy" fields={[{ name: "name", label: "Trustee or principal name", required: true, autoComplete: "name" }, { name: "organisation", label: "School and city", required: true, autoComplete: "organization" }, { name: "email", label: "Institutional email", type: "email", required: true }, { name: "phone", label: "Phone", type: "tel" }, { name: "message", label: "Preferred dates and campus requirements", type: "textarea", required: true }]} /></section>
  </div>;
}
