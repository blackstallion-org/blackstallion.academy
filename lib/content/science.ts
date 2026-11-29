/** Reel 03 · The Matrix and Reel 04 · Crisis & Cure. Claims follow the ledger in Blueprint Part 9. */

export type Evidence = "Supported" | "Emerging" | "Not yet published";


export const systems = [
  {
    id: "brain",
    name: "Brain & nerves",
    short: "Brain",
    points: [
      "Reading a moving animal at speed means constant small decisions.",
      "Slow breathing settles the horse, so the rider is rewarded for self-control.",
      "Hands and legs give different signals at once, coordinating both sides of the body.",
    ],
    evidence: [
      { status: "Supported" as Evidence, text: "Lower stress-hormone levels after a 12-week horse programme (randomised trial, Pendry et al., 2014)." },
      { status: "Emerging" as Evidence, text: "Bilateral coordination benefits." },
    ],
  },
  {
    id: "spine",
    name: "Spine & posture",
    short: "Spine",
    points: [
      "Balance on a horse needs head, shoulders and hips on one axis.",
      "The walk moves the pelvis the way human walking does, without feet striking a hard floor.",
      "The inner-ear balance system works every stride.",
    ],
    evidence: [{ status: "Supported" as Evidence, text: "Hippotherapy gait research (American Hippotherapy Association)." }],
  },
  {
    id: "muscle",
    name: "Muscles",
    short: "Muscle",
    points: ["Deep spinal stabilisers and the abdominal wall work continuously.", "Inner thighs and glutes hold the seat.", "Grip and fine hand control steer."],
    evidence: [{ status: "Supported" as Evidence, text: "Rider biomechanics literature." }],
  },
  {
    id: "heart",
    name: "Heart & lungs",
    short: "Heart",
    points: [
      "Trot and canter raise the heart rate into a training zone.",
      "Breath must stay slow and deep or the horse gets anxious.",
      "Low impact on knees and ankles: the horse takes the ground.",
    ],
    evidence: [{ status: "Emerging" as Evidence, text: "BSAH is collecting session heart-rate data." }],
  },
] as const;

export const comparison = {
  cols: ["A BSAH session", "A court-sport session"],
  rows: [
    { k: "Stress", a: "Calm is required for the horse to cooperate", b: "Adrenaline spikes; calm isn't required" },
    { k: "Posture", a: "Upright, stacked spine for the whole session", b: "Repeated forward hunching and twisting" },
    { k: "Core", a: "Deep stabilisers work continuously", b: "Major limb muscles; deep core less engaged" },
    { k: "Joints", a: "Low impact; the horse absorbs the ground", b: "Repeated hard landings on court surfaces" },
    { k: "Empathy", a: "A living partner to read and care for", b: "Fast reflexes, no partner to read" },
  ],
  note: "This compares what each activity demands, not measured outcomes. BSAH is collecting session data to measure outcomes.",
  /** Owner, 29 Nov 2026: the classroom carryover, directly under the table (verbatim). */
  carryover: "Twenty minutes of attentive horsemanship trains posture, breath, and calm focus that carry straight back into the classroom.",
};

/** `status` is an internal note for editors; the page shows each claim with its source and qualification, not a label (owner, 16 Nov 2026). */
export const claims: { claim: string; status: Evidence; source: string; href?: string }[] = [
  { claim: "Horse programmes can lower children's stress hormones", status: "Supported", source: "Pendry, Smith & Roeter, Human-Animal Interaction Bulletin, 2014 (randomised, 12 weeks, grades 5–8)", href: "https://www.sciencedaily.com/releases/2014/04/140424170556.htm" },
  { claim: "A horse's walk moves the rider's pelvis about a hundred times a minute, like human gait", status: "Supported", source: "American Hippotherapy Association", href: "https://www.americanhippotherapyassociation.org/" },
  { claim: "Riding demands an upright, stacked posture and continuous core work", status: "Supported", source: "Rider biomechanics literature" },
  { claim: "Riding may be lower impact on knees and ankles than court sports", status: "Emerging", source: "An activity comparison, not a measured result; BSAH data collection is under way and nothing is published yet" },
  { claim: "Trot and canter may raise a rider's heart rate into a training zone", status: "Emerging", source: "Being measured: BSAH session heart-rate logging is in progress, with no published result yet" },
  { claim: "We do not quote percentage drops in cortisol or counts of muscles activated", status: "Not yet published", source: "No source we can stand behind yet, so those figures are not used anywhere on this site" },
];

export const why = {
  title: { inscription: "Digital fragility", voice: "is a choice.", sub: "Character is forged in the arena." },
  glass: {
    inscription: "The glass",
    voice: "that folds a child.",
    body: "Hours bent over a screen round the shoulders, push the head forward and train attention to jump every few seconds. None of it asks a child to be calm, brave or present.",
    notifications: ["12 new messages", "You've been on for 3 hrs", "Streak lost", "4 new videos", "Battery 9%", "Are you still watching?", "Someone mentioned you", "Your daily summary is ready"],
  },
  slider: {
    inscription: "Drag from",
    voice: "crisis to cure.",
    table: [
      { k: "Physical", a: "Tech-neck slouch", b: "Regal spinal posture" },
      { k: "Focus", a: "Scattered attention", b: "Stoic composure" },
      { k: "Connection", a: "Screen isolation", b: "Equine bond" },
      { k: "Credentials", a: "A generic app log", b: "An EFI/STPCI-verified passport" },
    ],
  },
  sanctuary: [
    "A horse does not care about your title, your marks or your family name. It cannot be bought or flattered. It answers only the truth of how you feel.",
    "To command the horse, the cadet must first command themselves.",
  ],
  /** Owner, 29 Nov 2026: the grounding line between the checklist and the Sovereign Truth (verbatim). */
  anchor: "A screen rewards speed and distraction; a horse demands presence, patience, and self-command.",
  train: {
    inscription: "What we",
    voice: "train for.",
    items: [
      "Standing tall without being told",
      "Breathing slowly when something goes wrong",
      "Getting back on after a fall",
      "Caring for an animal before themselves",
      "Speaking clearly and quietly",
      "Showing up at six because a horse is waiting",
    ],
  },
};

/** The Sovereign Crucible, Variant B — internal command (Web Portal Directive 1; the core narrative engine). */
export const crucible = {
  label: "The Sovereign Crucible",
  inscription: "History is not forged by banners;",
  voice: "it is forged by internal command.",
  paras: [
    "In the late sixteenth century, the horsemen of Marwar faced the unforgiving landscape of the Thar Desert. Survival demanded a complete absence of illusion — the desert does not yield to rank, title or rhetoric. It demands absolute physical stamina, metabolic efficiency and mental stillness.",
    "Today's battlefield is invisible, but no less severe.",
  ],
  crises: [
    { name: "The crisis of focus", text: "Attention shattered by rapid algorithmic stimulation, eroding the capacity for deep work, patience and long-term mastery." },
    { name: "The crisis of agility", text: "Passive digital comfort breeding low stress-tolerance, emotionally fragile responses and an instant-gratification mindset." },
    { name: "The crisis of agency", text: "Superficial virtual metrics replacing authentic self-worth, leaving a generation connected to screens, yet disconnected from physical command." },
  ],
  stallion:
    "A Marwari stallion, several hundred kilograms of muscle, cannot be controlled by a screen swipe, an algorithmic shortcut or an inflated ego. It demands calm authority, emotional regulation, spatial presence and decisive action in real time.",
  closing: [
    "When a cadet masters a horse, they reclaim their focus and emotional poise.",
    "When a cadet reclaims their mind, they strengthen their family.",
    "And when families regain their grounding, society builds an unshakeable spine.",
  ],
};
