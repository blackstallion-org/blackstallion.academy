/**
 * /heritage/marwari-revival · Custodians of the Line (chairman's Master Website Update Document, Dec 2026, §2). A sub-page of
 * Chapter 01 · The Marwari (lib/content/site.ts `subpages`).
 *
 * Copy is the brief's, verbatim. The fact-check of 18 Dec 2026 (docs/audits/PRELAUNCH-FACT-CHECK.md, "Custodians of the Line")
 * found six points that public sources do not support as written ("Bonnie Sir", "Secretary General", "Sindhi", Francesca Kelly as
 * a founder, "A.H.A.A. Imam", the AIMHS year). By the owner's instruction they are NOT changed here without his decision, and
 * the page stays unpublished (lib/content/custodians-status.ts) until he has answered. Tone: factual, respectful, editorial. No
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
    known: "“Bonnie Sir”",
    heading: "Thakur Raghuvendra Singh Dundlod (“Bonnie Sir”) & The Indigenous Horse Society of India (IHSI)",
    paragraphs: [
      "Among the foremost architects of the modern Marwari revival is Thakur Raghuvendra Singh Dundlod (“Bonnie Sir”). Through decades of fieldwork across Rajasthan, pioneering equestrian safaris via Dundlod Safaris (since 1985), and his leadership as co-founder and Secretary General of the Indigenous Horse Society of India (IHSI, founded in 1999), he helped bring structured breed documentation, endurance trials, international recognition, and rigorous conformation standards back to India's native horses—including the Marwari, Kathiawari, and Sindhi lines.",
      "By treating the Marwari not as a museum relic but as a living working, endurance, and equestrian athlete, his stewardship helped ensure that future generations of Indian horsemen could still ride true indigenous bloodlines.",
    ],
    facts: [
      { k: "Dundlod Safaris", v: "Since 1985" },
      { k: "IHSI", v: "Co-founder · Secretary General" },
      { k: "Breeds", v: "Marwari · Kathiawari · Sindhi" },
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
        body: "Figures associated with IHSI's founding and indigenous breed advocacy—including Col. Sarpratap Singh, Sh. Arun Deo Sanger, Sh. A.H.A.A. Imam, and Francesca Kelly—contributed to indigenous horse registry work, parentage verification frameworks with the Stud Book Authority of India, and broader recognition.",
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
