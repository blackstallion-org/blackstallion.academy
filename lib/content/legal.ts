import { entity } from "@/lib/content/site";
import { inr, priceLabel, total } from "@/lib/content/pricing";

/**
 * Draft legal pages: /terms, /refunds, /safeguarding (Lane 5, 8 Dec 2026).
 * DRAFTS, waiting for legal review. Each page shows the DraftNotice banner. Text is drawn only from what the site already
 * promises (pricing.ts, the FAQ in academy.ts, /privacy, the safety answers in command.ts). Every fact the site does not yet
 * state is left as an "[OWNER TO FILL: …]" marker for the owner and counsel; never replace one with a guess.
 * When counsel signs off: remove the markers, set `reviewed` to the sign-off date and remove the banner.
 */

export type LegalSection = { h: string; p: string[] };
export type LegalPage = {
  path: "/terms" | "/refunds" | "/safeguarding";
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  sections: LegalSection[];
};

export const LEGAL_DRAFT_NOTICE = "Draft, waiting for legal review.";
export const LEGAL_DRAFT_DETAIL =
  "This page is a working draft. It has not yet been approved by the academy's lawyers and may change before enrolment opens. Where a detail is still to be confirmed it is marked in square brackets.";

const fill = (what: string) => `[OWNER TO FILL: ${what}]`;

export const terms: LegalPage = {
  path: "/terms",
  navLabel: "Terms",
  eyebrow: "Terms of enrolment",
  title: "The terms of a cadet's place.",
  description: "Draft terms of enrolment for the Core Cadets programme of The Black Stallion Academy of Horsemanship.",
  sections: [
    {
      h: "Who these terms are with",
      p: [
        `These terms are between the parent or legal guardian who enrols a cadet and ${entity.operator} ("BSAH", "we"), a company of ${entity.parent}, ${entity.city}.`,
        `Company details: ${fill("registered office address, CIN and GSTIN")}.`,
      ],
    },
    {
      h: "Who can enrol",
      p: [
        "A cadet must be enrolled by a parent or legal guardian, who confirms this when submitting the application. Cadets are aged 6 to 17 and are placed in age- and experience-appropriate batches.",
        `Assessment, medical and documentation requirements before a first session: ${fill("what is required and when")}.`,
      ],
    },
    {
      h: "Fees",
      p: [
        `Core Cadets is ${priceLabel.core} a month (${inr(total.monthly)} with 18% GST), collected in advance by the 5th of each month.`,
        `The Cadet Welcome Kit is mandatory and is paid once, with the first month: ${priceLabel.kit} (${inr(total.kit)} with GST), ${inr(total.firstMonth)} in all for the first month.`,
        "Online payment is not switched on yet; no payment is taken on this website. The academy will contact you about how to pay.",
        `Late payment: ${fill("what happens if a fee is not received by the 5th")}.`,
        "School-hosted group discounts apply only under formal school partnership agreements.",
      ],
    },
    {
      h: "Pausing and leaving",
      p: [
        "You may pause with 30 days' written notice before the next billing cycle, subject to these terms.",
        `Leaving the programme for good: ${fill("notice period and how to give it")}. Refunds are covered on the refunds page.`,
      ],
    },
    {
      h: "Sessions, weather and cancellations",
      p: [
        "If it rains, is too hot, or a session is cancelled, the session moves to stable stewardship, tack care, groundwork or theory, or is rescheduled according to academy policy.",
        `Sessions a cadet misses: ${fill("whether missed sessions are made up")}.`,
      ],
    },
    {
      h: "Safety and conduct",
      p: [
        "Cadets wear certified helmets for every mounted minute and follow their instructor's directions at all times. How we protect children is set out on the safeguarding page.",
        `Conduct rules and what happens if they are broken: ${fill("code of conduct and its consequences")}.`,
      ],
    },
    {
      h: "Risk and liability",
      p: [
        `Horse riding carries inherent risk. ${fill("liability, insurance cover and the limits counsel approves")}.`,
      ],
    },
    {
      h: "Your details",
      p: ["We handle personal details as set out in our privacy notice."],
    },
    {
      h: "Changes, law and disputes",
      p: [
        `Changes to these terms: ${fill("how much notice families get")}.`,
        `Governing law and courts: ${fill("governing law and jurisdiction")}.`,
        "Questions: parents@blackstallion.academy.",
      ],
    },
  ],
};

export const refunds: LegalPage = {
  path: "/refunds",
  navLabel: "Refunds",
  eyebrow: "Refunds and cancellations",
  title: "If plans change.",
  description: "Draft refund and cancellation policy for The Black Stallion Academy of Horsemanship.",
  sections: [
    {
      h: "Where this stands",
      p: [
        "No payment is taken on this website yet, so there is nothing to refund online today. This page sets out how refunds will work once fees are collected.",
      ],
    },
    {
      h: "Monthly fees",
      p: [
        `Core Cadets fees (${priceLabel.core} a month) are collected in advance by the 5th of each month.`,
        `Refund of a month already paid: ${fill("whether any part of a paid month is refunded, and when")}.`,
        "You may pause with 30 days' written notice before the next billing cycle, subject to the terms of enrolment.",
      ],
    },
    {
      h: "The Cadet Welcome Kit",
      p: [
        `The kit (${priceLabel.kit}) is paid once with the first month.`,
        `Kit refunds and returns: ${fill("whether an unused kit can be returned and refunded")}.`,
      ],
    },
    {
      h: "Sessions the academy cancels",
      p: [
        "If weather or another reason stops a mounted session, it moves to stable stewardship, tack care, groundwork or theory, or is rescheduled according to academy policy.",
        `If the academy cannot deliver the programme: ${fill("credit or refund the academy owes")}.`,
      ],
    },
    {
      h: "How to ask for a refund",
      p: [
        "Write to parents@blackstallion.academy with the cadet's name and the payment you are asking about.",
        `How long a refund takes and how it is paid back: ${fill("refund timeline and method")}.`,
      ],
    },
  ],
};

export const safeguarding: LegalPage = {
  path: "/safeguarding",
  navLabel: "Safeguarding",
  eyebrow: "Safeguarding policy",
  title: "Every child, kept safe.",
  description: "Draft safeguarding and child-protection policy for The Black Stallion Academy of Horsemanship.",
  sections: [
    {
      h: "Our commitment",
      p: [
        `${entity.operator} works with children aged 6 to 17. Their safety and wellbeing come before any lesson, rank or competition.`,
        `Legal framework this policy follows: ${fill("the Indian child-protection laws and school-board rules counsel confirms")}.`,
      ],
    },
    {
      h: "Who is responsible",
      p: [
        `Designated safeguarding lead: ${fill("name or role, and how to reach them")}.`,
        `Each partner campus: ${fill("who is responsible on site, and how they work with the school's own safeguarding lead")}.`,
      ],
    },
    {
      h: "Supervision on the ground",
      p: [
        "An ex-cavalry or certified instructor supervises every mounted drill, and cadets wear certified helmets for every mounted minute.",
        `Adult-to-cadet ratios and the rule on staff being alone with a child: ${fill("ratios and one-to-one rules")}.`,
      ],
    },
    {
      h: "Who we employ",
      p: [
        `Background and police checks for instructors, grooms and other staff: ${fill("checks carried out before anyone works with children")}.`,
        `Safeguarding training: ${fill("training staff receive and how often")}.`,
      ],
    },
    {
      h: "Photographs and videos",
      p: [
        `Photographing or filming cadets, and how a parent says no: ${fill("photo and video consent rules")}.`,
        "Personal details about children are handled as set out in our privacy notice.",
      ],
    },
    {
      h: "Raising a concern",
      p: [
        `If you are worried about a child's safety, tell the safeguarding lead ${fill("direct phone or e-mail for concerns")}, or write to parents@blackstallion.academy.`,
        "If a child is in immediate danger, call the police on 112 or Childline on 1098 first.",
        `How the academy handles a concern once raised: ${fill("steps, timelines and who is told")}.`,
      ],
    },
  ],
};

export const legalPages = [terms, refunds, safeguarding] as const;
