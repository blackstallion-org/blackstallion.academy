/**
 * /heritage/marwari-revival · Custodians of the Line (chairman's Master Website Update Document, Dec 2026, §2). A sub-page of
 * Chapter 01 · The Marwari (lib/content/site.ts `subpages`).
 *
 * Copy is the brief's, verbatim, except for the points that the fact-check of 18 Dec 2026 (docs/audits/PRELAUNCH-FACT-CHECK.md,
 * "Custodians of the Line") found public sources contradict or do not support. Published on 18 Dec 2026 by Sting's decision, with
 * those points corrected and each change listed in that document ("Changes made to the chairman's copy") so the chairman can
 * approve or reverse any of them: "Bonnie Sir" → "Bonnie"; "co-founder and Secretary General" → "a founder member and
 * office-bearer"; "Sindhi" → IHSI's listed breeds; "A.H.A.A." → "S.A.H.A.A. Imam"; Francesca Kelly → "an early associate". The AIMHS
 * year (1998, its own site; a 2022 newspaper says 2003) is unchanged and flagged. Tone: factual, respectful, editorial. No
 * portraits of living people are shown.
 */
export const custodians = {
  route: "/heritage/marwari-revival",
  eyebrow: "Heritage & Lineage",
  inscription: "Custodians",
  voice: "of the line.",
  title: "Custodians of the Line: The Modern Preservation of the Marwari Warhorse",
  intro: [
    "For centuries, the Marwari warhorse stood at the center of Indian martial history—celebrated for its inward-curving ears, desert endurance, loyalty under fire, and unmistakable noble carriage. Yet by the mid-twentieth century, mechanization, the dissolution of princely cavalry units, and decades of neglect pushed pure indigenous bloodlines dangerously close to dilution and obscurity.",
    "Preserving a living heritage requires more than nostalgia; it demands systematic registry work, breed standards, field testing, and relentless institutional advocacy.",
  ],
  tribute: {
    label: "A tribute",
    name: "Thakur Raghuvendra Singh Dundlod",
    known: "“Bonnie”",
    heading: "Thakur Raghuvendra Singh Dundlod (“Bonnie”) & The Indigenous Horse Society of India (IHSI)",
    paragraphs: [
      "Among the foremost architects of the modern Marwari revival is Thakur Raghuvendra Singh Dundlod (“Bonnie”). Through decades of fieldwork across Rajasthan, pioneering equestrian safaris via Dundlod Safaris (since 1985), and his role as a founder member and office-bearer of the Indigenous Horse Society of India (IHSI, founded in 1999), he helped bring structured breed documentation, endurance trials, international recognition, and rigorous conformation standards back to India's native horses—including the Marwari, Kathiawari, Manipuri, Spiti, and Zanskari breeds.",
      "By treating the Marwari not as a museum relic but as a living working, endurance, and equestrian athlete, his stewardship helped ensure that future generations of Indian horsemen could still ride true indigenous bloodlines.",
    ],
    facts: [
      { k: "Dundlod Safaris", v: "Since 1985" },
      { k: "IHSI", v: "Founder member" },
      { k: "Breeds", v: "Marwari · Kathiawari · Manipuri · Spiti · Zanskari" },
    ],
  },
  stewards: {
    heading: "Stewards, Royal Patronage & Breeders Across the Last and Current Century",
    lede: "Alongside Thakur Raghuvendra Singh Dundlod, the preservation and modern revival of the Marwari lineage involves wider institutional patrons, traditional breeders, and society stewards who worked to safeguard and document indigenous bloodlines:",
    items: [
      {
        title: "Maharaja Gaj Singh II of Jodhpur & The All India Marwari Horse Society (AIMHS)",
        body: "Patronage from Jodhpur—the historic Marwar region—and the All India Marwari Horse Society (founded in 1998, affiliated with the Equestrian Federation of India) supported breed registration, national shows, and advocacy for Marwari horses.",
      },
      {
        title: "IHSI Founding Circle & Stewards",
        body: "Founder members of IHSI and advocates for the indigenous breeds—including Col. Sarpratap Singh, Sh. Arun Deo Sanger, and Sh. S.A.H.A.A. Imam, together with Francesca Kelly, an early associate of the society—contributed to indigenous horse registry work, parentage verification frameworks with the Stud Book Authority of India, and broader recognition.",
      },
      {
        title: "Traditional Breeders & Rural Custodians",
        body: "Across post-independence shifts in the last century and into the present century, dedicated rural breeders and traditional families maintained core breeding stock and practical horsemanship knowledge when pure lines faced decline.",
      },
    ],
  },
  forward: {
    heading: "Carrying the Standard Forward in Youth Equestrianism",
    body: "At The Black Stallion Academy of Horsemanship (BSAH) and the School Tent Pegging Council of India (STPCI), our mandate begins where preservation meets formation: introducing a new generation of school cadets to disciplined horsemanship, traditional tent pegging, and genuine respect for India's indigenous equine heritage.",
  },
  related: [
    { label: "The Marwari", href: "/legend", blurb: "The desert journey film and the living story of the line." },
    { label: "Marwar Heritage", href: "/history/marwar", blurb: "The Rathore horsemen, Sir Pratap Singh and the Jodhpur Lancers." },
    { label: "The Council · STPCI", href: "/stpci", blurb: "The rebirth of India's royal cavalry sport in schools." },
  ],
} as const;
