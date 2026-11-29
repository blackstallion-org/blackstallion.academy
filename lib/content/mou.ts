import { sixStallBase, type TierId } from "@/lib/content/schools";
import type { MouTerms } from "@/lib/content/board-terms";

/**
 * The draft MOU text, used by BOTH the on-page live draft and the downloadable PDF so they can never differ.
 * This is the published discussion draft; no clauses, figures or signatures are added beyond it.
 *
 * 29 Nov 2026: the commercial clauses (2–4) are not in this file, because the live draft (MouGenerator) is a client component and
 * everything it imports is public JavaScript. They come in as `terms`, from lib/content/board-terms.ts (server only): the PDF action
 * reads them on the server, and the page hands them to the live draft only inside a board access session.
 * 29 Nov 2026 (Chapter 13 directive): every partner school begins with the Standard 6-Stall Citadel, so clause 1 always names it and
 * {capex} is the owner's indicative ~₹8.5–11.5 Lakhs; `tier` stays in the input only so earlier stored drafts still parse.
 */
export type MouDraftInput = { school: string; city: string; trustee: string; designation: string; email: string; phone: string; land: string; tier: TierId; cadets: string };
export type MouParagraph = { lead?: string; text: string; strong?: string[] };

const blank = (v: string, fallback: string) => (v.trim() ? v.trim() : fallback);

export function mouDraft(d: MouDraftInput, terms: MouTerms) {
  const tier = sixStallBase;
  const school = blank(d.school, "[School name]");
  const fill = (text: string) => text.replace("{capex}", tier.capexLabel).replace("{cadets}", blank(d.cadets, "[ ]"));
  return {
    banner: "Draft for discussion · not a binding document",
    title: "Memorandum of Understanding",
    tierName: tier.name,
    paragraphs: [
      {
        text: `This memorandum is made between ${school}, ${blank(d.city, "[City]")} (“the School”), represented by ${blank(d.trustee, "[Trustee]")}${d.designation.trim() ? `, ${d.designation.trim()}` : ""}, and The Black Stallion Academy of Horsemanship Pvt Ltd (“BSAH”), a company of Vicarius Infinitum Holdings Pvt Ltd.`,
        strong: [school],
      },
      { lead: "1. Scope.", text: `The School will finance and build an equestrian hub to the ${tier.name} specification (${tier.includes.join(", ")}; about 7,500–9,000 sq. ft.) on approximately ${blank(d.land, "[ ]")} acres of School land. BSAH will provide the specification and run the equestrian programme in it.`, strong: [tier.name] },
      { lead: "2. The School.", text: fill(terms.school) },
      { lead: "3. BSAH.", text: fill(terms.bsah) },
      { lead: "4. Revenue share.", text: fill(terms.revenue) },
      { lead: "5. Term and governance.", text: "Five years, renewable (sample term). The hub follows the rules of the School Tent Pegging Council of India and may host STPCI fixtures." },
    ] as MouParagraph[],
    signatories: [
      { name: blank(d.trustee, "For the School"), org: blank(d.school, "School") },
      { name: "For BSAH", org: "Office of the Executive Chairman" },
    ],
    contact: `CONTACT · ${d.email.trim() || "email"} · ${d.phone.trim() || "phone"}`,
  };
}
