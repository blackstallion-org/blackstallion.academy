import type { MediaKey } from "./media";
import { inr, price, priceLabel, total, welcomeKit } from "./pricing";

/** Reels 07–09 and the credits page. Blueprint Part 6 (R07 Cadets, R08 Parents, R09 Safety, About). */

/* ------------------------------------------------------------------ R07 · Cadets */

/** SAMPLE spotlights, names from the client docs. */
export const spotlights: { name: string; rank: string; hub: string; hours: number; honour: string; image: MediaKey; code: string }[] = [
  { name: "Cadet Alpha", rank: "Cavalier", hub: "Zone 01A · Financial District Hub", hours: 48, honour: "National STPCI qualifier", image: "cadetZayd", code: "BSAH-2026-HYD-042" },
  { name: "Cadet Bravo", rank: "Cavalier", hub: "Zone 01B · Begumpet, Jubilee Hills & Gachibowli Academic Axis", hours: 36, honour: "Mounted archery champion", image: "cadetAnanya", code: "BSAH-2026-HYD-017" },
  { name: "Cadet Charlie", rank: "Outrider", hub: "Zone 01B · Begumpet Heritage Belt", hours: 24, honour: "Perfect canter score", image: "cadetRohan", code: "BSAH-2026-HYD-088" },
];

/** The signature closing line on /cadets, above "Confidence begins with a quiet hello." (Act II directive, 29 Nov 2026), verbatim. */
export const cadetsClosing = "True valour in the arena is not recklessness—it is steady hands, a clear head, and respect for the horse when every eye is watching.";

/**
 * The Sovereign Cadet Passport as printed (KGN Xerox job sheet 02), shown in the scroll-driven book on /cadets (PassportBook.tsx).
 * Act II directive (29 Nov 2026): the print layout's real fields, blank as issued; ranks use the site's names.
 */
export const passportPrint = {
  cover: {
    title: ["Sovereign Cadet", "Passport"],
    mottoLatin: "Dominus sui, dominus equi",
    mottoEnglish: "Master of Oneself, Master of the Horse",
    mark: "BSAH",
    record: "Participant cadet record",
  },
  identity: {
    title: "The Sovereign Cadet Passport",
    sub: "The Black Stallion Academy of Horsemanship",
    photo: "Paste cadet photo here",
    idLabel: "Cadet ID no.",
    idValue: "BSAH-2026-______",
    nameLabel: "Cadet full name",
    fields: [
      ["Grade & section", ""],
      ["Blood group", ""],
      ["Partner school", ""],
      ["Assigned stallion", ""],
      ["Microchip", ""],
      ["Date of issue", "___ / ___ / 2026"],
      ["Valid until", "___ / ___ / 2029"],
    ] as [string, string][],
    signatory: "BSAH · Authorized signatory",
  },
  record: {
    seals: "Rank seals",
    ranks: ["Squire", "Outrider", "Cavalier", "Sovereign"],
    hours: "Logged arena hours",
    signOff: "Instructor sign-off stamp",
    qr: "Cadet verification QR",
  },
};

export const passport = {
  inscription: "The sovereign",
  voice: "passport.",
  // 29 Nov 2026: the print specification (KGN Xerox job sheet 02) is 32 pages in a navy leatherette cover with gold foil.
  body: "Thirty-two pages in navy leatherette and gold foil, stamped with a heavy brass seal at every rank. It goes wherever the cadet rides, and its code opens a public record.",
};

/**
 * "A cadet's day." (/cadets). Act II directive (29 Nov 2026): a six-stage daily cadence in place of clock times, since school hours
 * and arena slots differ from campus to campus. The directive's copy, one description per stage (the PDF ran stages 03–06 together
 * under 02; split here in order).
 */
export const day = [
  { n: "01", stage: "Dawn brief", title: "Stoic Daily Spark", text: "A 30-second morning audio brief on focus and self-command in the Sovereign App." },
  { n: "02", stage: "School hours", title: "Posture Travels With Them", text: "Upright carriage, calm breath, and classroom discipline." },
  { n: "03", stage: "Arena arrival", title: "The Gate & Ground Care", text: "Passport check-in alert sent to parents; grooming, hooves, and tack checked before mounting." },
  { n: "04", stage: "Saddle work", title: "Mounted Session", text: "Breath, balance, and precision aids under ex-cavalry supervision." },
  { n: "05", stage: "Debrief", title: "Log & Ten-Second Milestone", text: "Riding, ground care, and stability logged to the Sovereign Ledger; milestone clip shared with parents." },
  { n: "06", stage: "Night watch", title: "Lights Out", text: "Evening feed, hydration check, and stall monitoring for every school-master mount." },
];

/** Verbatim from docs/legal/cadet-creed.md */
export const creed = [
  "I do not ride to conquer the horse; I command to master myself.",
  "My posture reflects my internal state: unshakable, calm and erect.",
  "A 500-kilogram living partner feels my heart before I speak; therefore, my composure shall be absolute.",
  "Excuses vanish in the arena. Fall nine times, mount the tenth without hesitation or fear.",
  "Leadership is not vocal volume; it is unforced authority, non-verbal empathy and quiet integrity.",
  "I wear the Sovereign Passport with pride, serving my team, my academy and my nation.",
];

/** BSAH cadet uniform specification (Master Refinement §7). */
export const uniform = [
  { item: "Bandhgala tunic", spec: "Tailor-fitted midnight navy wool, with a gold embroidered standing collar, fine gold piping and burnished brass buttons." },
  { item: "Breeches", spec: "Cream riding breeches with a dark side stripe for ceremonial dress; white performance breeches for training." },
  { item: "Footwear & gloves", spec: "Tall polished black leather riding boots, with white gloves for ceremonial dress." },
  { item: "Training polo", spec: "Red or forest green, with black collars and cuffs edged in gold, a gold chest crest and sleeve chevrons." },
  { item: "Headwear", spec: "A properly fitted riding helmet with a fastened chinstrap for every mounted session." },
  { item: "Insignia & accents", spec: "Gold embroidered chest crest and sleeve chevrons, with a braided shoulder cord on the ceremonial tunic. Black belt with a brass buckle for training." },
];

/** The ten-second milestone reels (/cadets). Act II directive (29 Nov 2026): every photograph is shown clean, with no drawn overlay. */
export const reels: { title: string; who: string; image: MediaKey }[] = [
  { title: "First canter", who: "Charlie, 13", image: "cadetRohan" },
  { title: "First peg carried", who: "Alpha, 15", image: "currTentpeg" },
  { title: "Archery at the canter", who: "Bravo, 14", image: "currArchery" },
  { title: "Riding without reins", who: "Cavalier squad", image: "currFormation" },
];

/* ------------------------------------------------------------------ R08 · Parents */

export const admissions = [
  { title: "Enquire", text: "Fill the form, or scan the flyer at your school." },
  { title: "Visit the hub", text: "Meet the instructor and the stallions." },
  { title: "Assessment ride", text: "Twenty minutes to place your child in the right batch." },
  { title: "Onboarding", text: "Passport stamped, uniform sized, Welcome Kit issued." },
  { title: "First session", text: "Passport scanned at the gate; you get the first alert." },
];

/** Institutional pricing (Master Refinement §9.1). GST added at billing. */
export const fees = [
  { item: "Core Cadets (monthly)", detail: `Three sessions a week + skill-at-arms + STPCI registration · ${priceLabel.core.replace("+ GST", "+ 18% GST")} (${inr(total.monthly)}), billed monthly (online payment not yet live)`, amount: price.core },
  { item: "Cadet Welcome Kit (one-time, mandatory)", detail: `${welcomeKit.join(", ")} · ${priceLabel.kit.replace("+ GST", "+ 18% GST")} (${inr(total.kit)}), paid once`, amount: price.kit },
];

/** The receipt's last line (Act II directive, 29 Nov 2026). */
export const feesNote = "School-hosted group discounts apply only under formal school partnership agreements.";

export const faq = [
  { q: "What age can my child start?", a: "The 4-Level Cadet Syllabus is structured for school students aged 6 to 17 (Grades 1 through 12), grouped into age- and skill-appropriate batches of 4 to 6 cadets per arena session. Everyone starts at Squire, on the ground." },
  { q: "Does my child need riding experience?", a: "No. Experience moves a cadet faster, never past the rules." },
  { q: "Is it safe?", a: "Safety is the first promise: ex-cavalry instructors, a spotter on every mounted drill, ASTM/SEI-certified helmets, 1-inch heeled boots and gloves, daily vet checks, and 4-tier institutional insurance. See the Shield for the full protocol." },
  { q: "Will it clash with school?", a: "Sessions run on your child's own campus, before or after school hours." },
  { q: "What if my child falls?", a: "Falls are part of riding. Cadets start on calm, temperament-tested school-master horses, wear certified helmets and learn how to fall before they canter, backed by 4-tier institutional insurance." },
  { q: "Can I watch?", a: "From the rail during sessions. After every session, the BSAH app shares what was ridden and how your child is progressing, the same day." },
  { q: "How do I pay?", a: `Monthly. Core Cadets is ${priceLabel.core.replace("+ GST", "+ 18% GST")} (${inr(total.monthly)}) a month; the Cadet Welcome Kit is ${priceLabel.kit} (${inr(total.kit)}), paid once with the first month (${inr(total.firstMonth)} in all). Online payment (including UPI Autopay) is being set up; no payment is taken on this website yet.` },
  // Act II directive (29 Nov 2026): Q08 without the sample tag, then Q09 and Q10 verbatim.
  { q: "Can we pause?", a: "Yes, with 30 days' written notice prior to the next billing cycle, subject to enrolment terms." },
  { q: "What does my child wear to the first session?", a: "Comfortable full-length trousers (no shorts or loose flowing fabrics), sturdy closed-toe footwear, and a water bottle; certified helmets, riding boots, gloves, and schooling gear are provided or issued through the Cadet Welcome Kit as your child progresses." },
  { q: "How are batches grouped by age and skill?", a: "Cadets (ages 6–17) are grouped into small, age- and experience-appropriate batches so beginners build calm balance and safety first while experienced riders progress at their own pace." },
];

/* ------------------------------------------------------------------ R09 · Safety */

/** The /safety opening (founder's Chapter 10 directive, 29 Nov 2026). */
export const safetyHero = {
  line: "No lance is lowered until the basics are second nature.",
  anchor: "Discipline protects the horse first, the cadet second, and the reputation of the arena always.",
};

/**
 * "Care before every ride." (founder's Chapter 10 directive, 29 Nov 2026): one studio plate of the saddle room beside a five-step
 * pre-ride checklist. Replaces the five generated stable stills and their disclaimer caption.
 */
export const stableCare = {
  label: "The stable",
  inscription: "Care",
  voice: "before every ride.",
  lede: "Safety is a habit kept in quiet places: a clean stall, a checked girth, a fitted bridle, a horse that knows the hand that leads it.",
  steps: [
    { n: "I", title: "The stall at dusk", check: "The stall is clean and dry, the water fresh, and the horse calm and sound before it is led out." },
    { n: "II", title: "The saddle cloth", check: "The pad is clean, flat and free of grit, lying smooth under the saddle with no wrinkle against the back." },
    { n: "III", title: "Over the door", check: "Eyes clear, ears forward, temperature normal: the horse is checked over the door before a cadet comes near." },
    { n: "IV", title: "The bridle", check: "The bit sits at the corner of the mouth, with room under the throatlatch and the noseband fitted, never tight." },
    { n: "V", title: "Tacked up", check: "The girth is checked twice and the stirrups set to length; the instructor signs off before the cadet mounts." },
  ],
};

export const kitLabels = [
  { n: "01", name: "Certified helmet", x: 30, y: 38 },
  { n: "02", name: "Riding gloves", x: 52, y: 62 },
];

export const shields = [
  { big: "Ex-military", title: "Instructors", line: "Led by retired Indian Army Cavalry / RVC veterans and certified coaches who enforce punctuality, turnout, and zero-ego accountability." },
  { big: "Daily", title: "Veterinary & livestock care", line: "On-campus equine vet protocols; strict hydration and feeding logs." },
  // 29 Nov 2026 (owner, amending the Chapter 10 directive): no rupee cover limits and no "being confirmed" tags until the policy is
  // final; this is the owner's copy for the Cover column ("Cover — INSURANCE & SAFETY FRAMEWORK").
  {
    big: "Cover",
    title: "Insurance & Safety Framework",
    line: "Structured cadet personal accident and arena liability coverage arranged through BSAH's institutional insurance program alongside strict daily safety protocols, certified riding gear, and supervised instruction across our Hyderabad HQ and partner school sessions.",
  },
];

/** Tack-room standing orders (founder's Chapter 10 directive, 29 Nov 2026), verbatim. */
export const orders = [
  "Certified helmet fastened and chin-strap checked before entering the stable corridor.",
  "Impact-rated body protector vests mandatory for all jumping, pole-work, and lance drills.",
  "Dedicated ground spotter stationed at the arena gate during every mounted formation.",
  "Controlled dismount and break-fall mechanics mastered on mats before any cadet canters.",
  "Pre-ride veterinary & tack inspection logged for every mount: hooves, temperature, girth, and bit.",
  "Thermal & hydration protocol: arena sessions shift strictly to cool morning/evening windows in peak heat, with mandatory water breaks.",
  "Strict workload cap: every school-master stallion receives scheduled weekly rest days and post-ride cold-hosing.",
  "Same-day digital log: attendance, safety sign-off, and trainer notes synced to parents via the Sovereign App.",
];

/**
 * "The numbers we publish" (29 Nov 2026, owner): only figures that are true today, and no SAMPLE tags. The unverified safety record
 * (14,800 training hours, 0 major injuries) and the ₹10 L cover figure are withdrawn until the records and the policy are final.
 * Each figure is the academy's own protocol, stated elsewhere on the site: the 21-stallion studbook (/fleet), the 45-minute session
 * (curriculum.ts), the safety and tack check before every mount (owner, 1 Dec 2026: it replaced the batch-size tile so
 * the figure does not box in school batch scheduling) and the ground spotter (order 03 above).
 */
export const record: { value: number; prefix?: string; suffix: string; label: string }[] = [
  { value: 21, suffix: "", label: "stallions vet-checked daily" },
  { value: 45, suffix: "", label: "minutes per supervised session" },
  { value: 100, suffix: "%", label: "safety & tack check before every mount" },
  { value: 1, suffix: "", label: "ground spotter at every mounted drill" },
];

export const people: { role: string; line: string; image: MediaKey }[] = [
  { role: "Chief Cavalry Instructor", line: "Ex-Army RVC. Teaches the fall before the canter.", image: "safetyInstructor" },
  { role: "Equine veterinarian", line: "Daily rounds: temperatures, eyes, gait, hooves.", image: "safetyVet" },
];

/* ------------------------------------------------------------------ About */

export const letter = {
  note: "Standing charter • Office of the Executive Chairman",
  body: [
    "We did not set out to build a riding school. We set out to answer a question every parent asks quietly: how do I raise a child who stands tall when no one is watching?",
    "Our answer is several hundred kilograms of honesty. A Marwari stallion cannot be flattered, bribed or rushed. It asks a child to be calm, clear and brave, and it asks every single day.",
    "We bring that horse, and the men who served in India's cavalry, inside the school gate, and we write down every hour so the progress is never a promise. That is the mandate.",
  ],
  sign: "Saef Ullah Khan",
  title: "Founder & Executive Chairman",
};

export const truths = [
  "A horse cannot be fooled.",
  "Posture is character made visible.",
  "Lineage gives discipline a reason.",
  "Progress is proof, not promise.",
  "Safety before speed.",
  "The campus becomes the citadel.",
];

export const house = {
  parent: "Vicarius Infinitum Holdings Pvt Ltd",
  children: [
    { name: "The Black Stallion Academy of Horsemanship Pvt Ltd", line: "Operating arm: interscholastic leadership and cavalry sport", status: "Active" },
    { name: "The Black Stallion Order", line: "Private member society for equestrian connoisseurs", status: "Invitation only · in development" },
    { name: "Stallion Black Coffee", line: "Micro-lot coffee for focus and endurance", status: "Coming soon" },
  ],
  council: { name: "School Tent Pegging Council of India", line: "Governs the interscholastic circuit" },
};
