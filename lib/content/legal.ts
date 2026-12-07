/**
 * Terms of use, refund and cancellation policy, and safeguarding policy (7 Dec 2026). DRAFTS for lawyer review: Business and
 * legal review item D9 (`docs/BUSINESS_LEGAL_REVIEW.md` §8) asks for these pages before payments go live. Nothing here is in
 * force until the owner and a lawyer sign it off; the pages say so and are kept out of search (noindex, not in the sitemap).
 *
 * Rules for this copy:
 * - Every rule the business has not decided is written as `[TO BE DECIDED: …]` or `[LAWYER: …]`, never as a promise.
 * - Fees come from `lib/content/pricing.ts`, never typed by hand.
 * - No insurance commitment (D4 open), no named officer, CIN, GST number or registered office (D9 open), no STPCI sanction (D3 open),
 *   no statistic, nothing from the "No" rows of the claims ledger (Blueprint Part 9).
 */
import { entity } from "@/lib/content/site";
import { GST_RATE, priceLabel, total, inr } from "@/lib/content/pricing";

export const LEGAL_DRAFT = {
  version: "2026-12-draft",
  status: "Draft for lawyer review",
  banner: "Draft for lawyer review. Nothing on this page is in force or agreed yet; items in square brackets are open decisions.",
} as const;

/** `see` adds a link under the section (to another page of the site). */
export type LegalSection = { h: string; p: string[]; see?: { label: string; href: string } };

export type LegalDocument = {
  href: string;
  /** The page's name in menus and the browser tab. */
  title: string;
  /** The page's own headline (the voice line). */
  headline: string;
  description: string;
  sections: LegalSection[];
};

const gstPct = `${Math.round(GST_RATE * 100)}%`;

export const terms: LegalDocument = {
  href: "/terms",
  title: "Terms of use",
  headline: "The terms of this website.",
  description: "Draft terms of use for the website of The Black Stallion Academy of Horsemanship (pending lawyer review).",
  sections: [
    {
      h: "Who runs this website",
      p: [
        `This website is operated by ${entity.operator} ("BSAH", "we"), a company of ${entity.parent}, ${entity.city}. Company registration details: [TO BE DECIDED: CIN, GST number and registered office address].`,
        "By using the website you accept these terms. If you do not accept them, please do not use it.",
      ],
    },
    {
      h: "What the website is for",
      p: [
        "The website describes BSAH's programmes and lets parents, schools and partners send us an enquiry, register, and sign in to their account.",
        "Sending an enquiry or a registration does not enrol a child or create a contract. [TO BE DECIDED: when enrolment is complete (for example, when BSAH confirms a place in writing and the first payment is received)]",
        "Programme details, schedules, venues and fees on the website may change. The version confirmed to you in writing at enrolment is the one that applies.",
      ],
    },
    {
      h: "Accounts and sign-in",
      p: [
        "You may sign in with an e-mail and password, with Google, or with a code sent to your phone. Keep your sign-in details private; you are responsible for what is done through your account.",
        "[TO BE DECIDED: the rule that a parent or legal guardian holds the account for a child and children do not open accounts]",
        "We may suspend an account that is used to break these terms or the law. [LAWYER: notice and appeal wording]",
      ],
    },
    {
      h: "Acceptable use",
      p: [
        "Do not use the website to break the law, to send false information about yourself or a child, to upload anything you do not have the right to share, to probe or overload our systems, or to collect other people's details.",
        "Automated access that bypasses the site's protections is not permitted.",
      ],
    },
    {
      h: "Pictures, words and marks",
      p: [
        "The text, design, crest and name of the website belong to BSAH or are used with permission. You may share links to it; you may not copy it for commercial use without our written consent.",
        "[LAWYER: wording on illustrative imagery; today the photographs and films on the website are illustrations created for it and do not show real cadets, horses or events (open item D8)]",
      ],
    },
    {
      h: "Payments",
      p: [
        "Fees and how they are refunded are set out in the refund and cancellation policy. [TO BE DECIDED: name the payment provider once live, and confirm that BSAH never sees or stores card details]",
      ],
      see: { label: "Refund and cancellation policy", href: "/refund-policy" },
    },
    {
      h: "Liability",
      p: [
        "We take care to keep the website accurate and available, but it is provided as it is, and we do not promise that it will always be available or free of errors.",
        "[LAWYER: limitation of liability clause, and its relation to the enrolment agreement and the riding consent and risk forms, which are separate documents signed at enrolment]",
      ],
    },
    {
      h: "Your details",
      p: ["How we handle personal data is described in our privacy notice."],
      see: { label: "Privacy notice", href: "/privacy" },
    },
    {
      h: "Law and disputes",
      p: [
        "These terms are governed by the laws of India. [LAWYER: confirm the courts at Hyderabad, Telangana, as the place of jurisdiction, and any dispute-resolution step before court]",
      ],
    },
    {
      h: "Changes",
      p: ["We may update these terms. The version and date at the top of this page show which version applies. [TO BE DECIDED: how account holders are told of a change]"],
    },
  ],
};

export const refundPolicy: LegalDocument = {
  href: "/refund-policy",
  title: "Refund and cancellation policy",
  headline: "Fees, cancellations and refunds.",
  description: "Draft refund and cancellation policy for BSAH programme fees (pending lawyer review).",
  sections: [
    {
      h: "What this covers",
      p: [
        `This policy covers fees paid to ${entity.operator} for the cadet programme and the Cadet Welcome Kit. School and campus partnerships are governed by their own agreement, not by this page.`,
      ],
    },
    {
      h: "The fees",
      p: [
        `Core Cadets programme: ${priceLabel.core} (${gstPct} GST), that is ${inr(total.monthly)} a month, paid in advance by the 5th of each month.`,
        `Cadet Welcome Kit (once, at enrolment): ${priceLabel.kit}, that is ${inr(total.kit)}. The first month with the kit comes to ${inr(total.firstMonth)}.`,
      ],
    },
    {
      h: "Cancelling before the programme starts",
      p: [
        "[TO BE DECIDED: whether the first month's fee is refunded in full, in part or not at all when a family cancels before the first session, and the notice needed]",
        "[TO BE DECIDED: whether the Welcome Kit is refundable, for example only if unused and returned in its original condition within a set number of days]",
      ],
    },
    {
      h: "Leaving during the programme",
      p: [
        "[TO BE DECIDED: the notice a family gives to stop the monthly fee (for example, before the 1st of the next month), and whether a month already paid is pro-rated or kept]",
      ],
    },
    {
      h: "Sessions BSAH cancels",
      p: [
        "When weather, ground conditions or a horse's welfare do not allow mounted work, a session may move to stable work, groundwork or theory, or be rescheduled.",
        "[TO BE DECIDED: how many rescheduled or replaced sessions a month are included in the fee, and the credit or refund when BSAH cannot offer a replacement]",
      ],
    },
    {
      h: "Medical reasons",
      p: ["[TO BE DECIDED: whether a cadet who cannot ride for a medical reason, with a doctor's note, may pause the programme or receive a pro-rated refund]"],
    },
    {
      h: "How refunds are paid",
      p: [
        "[TO BE DECIDED: whether approved refunds are paid to the original payment method, and the number of working days in which BSAH starts a refund after approval; banks and card issuers may take further days to credit it]",
        "Payment provider charges: [TO BE DECIDED: whether any gateway fee is deducted]",
      ],
    },
    {
      h: "How to ask",
      p: [
        "Write to parents@blackstallion.academy with the cadet's name and the payment reference. [TO BE DECIDED: the response time, and the named grievance contact for fee disputes]",
      ],
    },
  ],
};

export const safeguarding: LegalDocument = {
  href: "/safeguarding",
  title: "Safeguarding policy",
  headline: "How every child is kept safe.",
  description: "Draft child-safeguarding policy for BSAH programmes (pending lawyer review).",
  sections: [
    {
      h: "Our commitment",
      p: [
        `${entity.operator} works with children. Their safety and wellbeing come before any lesson, competition or photograph. This policy applies to every adult who works with BSAH cadets: staff, instructors, grooms, volunteers and contractors, at the academy and on partner school campuses.`,
        "Riding safety (helmets, mounts, supervision in the arena) is described separately on the safety page. This policy is about protecting children from harm, abuse and neglect.",
      ],
      see: { label: "The Shield", href: "/safety" },
    },
    {
      h: "Who is responsible",
      p: [
        "[TO BE DECIDED: appointment of a Designated Safeguarding Lead who receives every concern and decides on the next steps, a deputy, and how parents and schools can reach them]",
        "Each partner school keeps its own safeguarding duties; BSAH and the school agree how concerns are shared. [TO BE DECIDED: the reporting line in the school partnership agreement]",
      ],
    },
    {
      h: "Who we let work with children",
      p: [
        "[TO BE DECIDED: identity and police verification of every adult before they work with cadets, reference checks, and how often checks are renewed]",
        "[TO BE DECIDED: safeguarding training for every adult before they work with cadets, and how often it is refreshed]",
      ],
    },
    {
      h: "How adults behave with cadets",
      p: [
        "[TO BE DECIDED: the rule that no adult is alone and out of sight with a single cadet, and the adult-to-cadet ratio for mounted and unmounted sessions]",
        "[TO BE DECIDED: the rule that physical contact is limited to what riding instruction and safety require (for example, adjusting a stirrup or helping a cadet mount), done openly]",
        "[TO BE DECIDED: the rule that staff do not contact cadets privately by phone, messaging app or social media, and that communication goes through the parent or guardian]",
      ],
    },
    {
      h: "Photographs and video",
      p: [
        "[TO BE DECIDED: the rule that photographs or video of a cadet are taken and used only with the written consent of the parent or guardian]",
        "[TO BE DECIDED: whether training clips are recorded at all; if they are, who may see them (the family, the cadet's instructors, hub staff, BSAH administrators) and that they are never published without separate consent]",
        "[LAWYER: same imagery wording as the terms of use: the images on this website are illustrations and do not show real cadets (D8)]",
      ],
    },
    {
      h: "Raising a concern",
      p: [
        "Anyone (a cadet, a parent, a teacher, a member of staff) can raise a concern about a child's safety or about an adult's behaviour. [LAWYER: protection for those who raise a concern in good faith]",
        "[TO BE DECIDED: the dedicated contact for safeguarding concerns]. If a child is in immediate danger, call 112.",
        "[LAWYER: BSAH's duty to report under the Protection of Children from Sexual Offences Act, 2012 (POCSO) and how reports to the police or the Child Welfare Committee are made; Childline 1098]",
      ],
    },
    {
      h: "What happens next",
      p: [
        "[TO BE DECIDED: that every concern is recorded, kept confidential and shared only with those who need to know to protect the child, and that an adult under investigation may be removed from work with cadets while it is looked into]",
        "[TO BE DECIDED: the steps, the time within which the family is told, and how records are kept]",
      ],
    },
    {
      h: "Review",
      p: ["[TO BE DECIDED: how often this policy is reviewed (for example, once a year and after any serious incident) and who approves it]"],
    },
  ],
};

export const legalDocuments = [terms, refundPolicy, safeguarding] as const;
