import { entity } from "./site";

/**
 * The Director page (/director, 16 Nov 2026, owner's request). Built ONLY from what the project's own documents say about him:
 *  - name and title: "Saef Ullah Khan, Founder & Executive Chairman" (docs/reference/prd/*.md, instructions/BSAH_Combined_Documents.pdf,
 *    ALL_WEBSITE_DATA.md "Executive Leadership", the diploma signature in app/verify/[code]/page.tsx);
 *  - his role across the house: Vicarius Infinitum Holdings (parent) → BSAH (operator) → STPCI (council) (lib/content/academy.ts `house`);
 *  - his vision: the founder's letter in lib/content/academy.ts `letter`, the academy's standing charter (owner, 29 Nov 2026);
 *  - his signature on every cadet diploma.
 * No photograph is shown for this release (owner, 29 Nov 2026): the hero carries the house's seal and charter plate instead. The
 * founding story is the owner's own text (Chapter 15 directive).
 * Spelling "Saef" follows every project document (owner confirmed, 16 Nov 2026).
 */
export const director = {
  name: "Saef Ullah Khan",
  title: "Founder & Executive Chairman",
  intro:
    "Founder and Executive Chairman of the Black Stallion Academy of Horsemanship and of Vicarius Infinitum Holdings, the house it belongs to.",
  roles: [
    { org: entity.parent, role: "Founder & Executive Chairman", line: "The parent house. He leads its executive team." },
    { org: entity.operator, role: "Founder & Executive Chairman", line: "The academy: horsemanship and character for school-age cadets." },
  ],
  leadership: [
    { n: "01", title: "He leads the house", line: "As Founder & Executive Chairman of Vicarius Infinitum Holdings, he leads the executive team behind the academy." },
    { n: "02", title: "The mandate is his letter", line: "The academy’s mandate is written as his standing letter to parents, principals, and cadets." },
    { n: "03", title: "He signs the diploma", line: "Every cadet's diploma carries his signature beside the Chief Cavalry Instructor's." },
  ],
  /** The seal and charter plate beside the hero (owner's inscription, verbatim, Chapter 15 directive, 29 Nov 2026). */
  charter: {
    house: "Vicarius Infinitum Holdings • Office of the Founder",
    name: "Saef Ullah Khan",
    role: "Founder & Executive Chairman",
    motto: "Dominus Sui, Dominus Equi — Master of Oneself, Master of the Horse",
    seat: "Established in Hyderabad, Telangana • Governing House of The Black Stallion Academy of Horsemanship Private Limited",
  },
  /** The founding story, between his role and his leadership (owner's text, verbatim). Bold runs are marked with **. */
  origin: {
    label: "The Origin",
    inscription: "Why we built",
    voice: "the Citadel.",
    quote: "A generation raised on glass screens needed an arena where nothing can be faked.",
    paragraphs: [
      "Across modern schools, young minds were growing sharper with devices yet quieter in posture, patience, and self-command. Saef Ullah Khan founded **Vicarius Infinitum Holdings** and **The Black Stallion Academy of Horsemanship** around a single conviction: that true character is not lectured into a child—it is forged when a young cadet steps beside a five-hundred-kilogram indigenous warhorse and learns that the animal will only follow a calm breath, a balanced spine, and steady hands.",
      "By bringing India’s native Marwari and Kathiawari heritage together with ex-cavalry discipline inside partner school campuses, BSAH was built to turn horsemanship from a rare privilege into an enduring standard of courage, stillness, and leadership.",
    ],
  },
} as const;
