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
    // Four rows added by the owner's cross-chapter directive (30 Nov 2026).
    { k: "Breathing", a: "Regulated diaphragmatic rhythm; the horse mirrors rider calm", b: "Rapid shallow bursts driven by sprint fatigue" },
    { k: "Symmetry", a: "Equal bilateral seat, hip, and rein balance on both sides", b: "Dominant-hand and single-side pivot asymmetry" },
    { k: "Focus", a: "Sustained situational awareness and quiet peripheral vision", b: "Reactive ball-tracking and sudden stop-start bursts" },
    { k: "Nervous system", a: "Rhythmic, three-dimensional motion that steadies and settles", b: "High arousal and competitive adrenaline spikes" },
  ],
  note: "What each activity asks of a child's body, breath and mind in the same twenty minutes.",
  /** Owner, 29 Nov 2026: the classroom carryover, directly under the table (verbatim). */
  carryover: "Twenty minutes of attentive horsemanship trains posture, breath, and calm focus that carry straight back into the classroom.",
};

/**
 * "What we can stand behind" (owner's benefits directive, 30 Nov 2026): positive, direct statements with no self-undercutting
 * disclaimers. Wording stays inside the Blueprint Part 9 ledger (no cortisol percentages, no muscle counts, no "reverses
 * tech-neck", no "zero joint impact"). `status` is an internal note for editors and is not shown.
 */
export const claims: { claim: string; status: Evidence; source: string; href?: string }[] = [
  { claim: "Horse programmes lower children's stress hormones", status: "Supported", source: "Pendry, Smith & Roeter, Human-Animal Interaction Bulletin, 2014 (randomised, 12 weeks, grades 5–8)", href: "https://www.sciencedaily.com/releases/2014/04/140424170556.htm" },
  { claim: "A horse's walk moves the rider's pelvis about a hundred times a minute, like human gait", status: "Supported", source: "American Hippotherapy Association", href: "https://www.americanhippotherapyassociation.org/" },
  { claim: "Riding builds an upright, stacked posture and continuous core work", status: "Supported", source: "Rider biomechanics literature" },
  { claim: "Riding is low impact on knees and ankles compared with court sports", status: "Emerging", source: "The horse and the arena sand take the ground, not the rider's joints" },
  { claim: "Trot and canter raise a rider's heart rate into an active training zone", status: "Emerging", source: "Rising trot and canter are sustained, whole-body work for a growing rider" },
];

/** Two typographic callouts on /science (owner, 30 Nov 2026). */
export const saddleQuotes = {
  lead: "A man on a horse is always greater—physically, mentally, and spiritually—than a man on foot.",
  companion: "Man first met the horse—and then saw the world from the back of the horse.",
};

/**
 * The benefits of horsemanship, in four groups (owner's benefits directive, 30 Nov 2026). Ledger-safe edits only: posture
 * is "trained", not "corrected"; therapy is described without clinical promises; the heart-field and ancestry points are
 * written as what people feel, not as physiology.
 */
export const benefits: { group: string; items: { t: string; d: string }[] }[] = [
  {
    group: "Physical & postural strength",
    items: [
      { t: "Upright, stacked posture", d: "Sitting in the saddle encourages a tall spine, open chest, and balanced alignment—head over shoulders over hips—the opposite of hours spent slouched over screens." },
      { t: "Deep core & pelvic engagement", d: "A horse's natural walk moves the rider's pelvis rhythmically—around a hundred times a minute—awakening deep core and postural muscles naturally." },
      { t: "Balanced bilateral coordination", d: "Guiding a horse with seat, legs, and hands trains both sides of the body together rather than favouring one side alone." },
      { t: "Agility, balance & reflexes", d: "Transitions, turns, and steady rhythm sharpen balance, body awareness, and coordinated movement." },
    ],
  },
  {
    group: "Health & equine therapy value",
    items: [
      { t: "Gentle on growing joints", d: "Cushioned arena sand and rhythmic movement support active conditioning with kinder impact on knees and ankles than hard court surfaces." },
      { t: "Active cardiovascular conditioning", d: "Trot and canter sessions elevate heart rate and energy in an engaging outdoor setting." },
      { t: "Restorative, equine-assisted sessions", d: "Guided sessions with a calm horse support focus, confidence, emotional steadiness, and a gentle sensory-motor rhythm for young riders." },
    ],
  },
  {
    group: "Mental clarity & emotional poise",
    items: [
      { t: "Calm focus & stress relief", d: "Time with horses helps children unwind, lower everyday stress, and step out of noisy digital overload into real-world presence." },
      { t: "Emotional regulation & patience", d: "A horse responds to calm, steady energy—teaching young riders to breathe deeply, stay patient, and master impulses." },
      { t: "Confidence & courage", d: "Learning new skills, trusting a gentle partner, and overcoming hesitation build quiet self-assurance that carries into classrooms and daily life." },
    ],
  },
  {
    group: "Heart, heritage & inner connection",
    items: [
      { t: "Calm beside a horse", d: "A horse's heart is much larger than a human heart, and many people feel an immediate sense of calm, grounding, and quietness simply by standing beside one." },
      { t: "A bond older than history", d: "Humans and horses have walked alongside one another across centuries of history, adventure, and travel; many people feel an unmistakable spark of recognition and wonder when they look at a horse." },
      { t: "Inner stillness & horizon vision", d: "Standing with a horse—and looking out from the back of a horse—invites quiet reverence, humility, and a wider view of life beyond everyday walls." },
    ],
  },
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
      // Four rows added by the owner's cross-chapter directive (30 Nov 2026).
      { k: "Temperament", a: "Impatience and instant-gratification reflexes", b: "Measured patience earned through animal trust" },
      { k: "Accountability", a: "Anonymous scrolling with zero real consequence", b: "Immediate, honest feedback from a 500 kg partner" },
      { k: "Resilience", a: "Fragility when routines or plans shift", b: "Composure, recovery, and mounting again with poise" },
      { k: "Environment", a: "Indoor sedentary glare under artificial light", b: "Open-air morning discipline in sand and sunlight" },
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
  /** Holistic development block, right below "What we train for" (owner's cross-chapter directive, 30 Nov 2026). */
  health: {
    label: "Holistic development",
    inscription: "Physical & mental",
    voice: "health for growing cadets.",
    items: [
      { t: "Postural & core strength", d: "Three-dimensional pelvic movement strengthens deep spinal stabilisers, trains an upright posture against screen-time slouching, and builds natural balance with low joint impact." },
      { t: "Emotional regulation & calm focus", d: "Horses respond immediately to tension; cadets learn to lower their heart rate, steady their breath, and lead with quiet authority." },
      { t: "Bilateral coordination & reflex timing", d: "Coordinating seat, legs, hands, and eyes simultaneously sharpens neuromuscular control, spatial awareness, and confident decision-making." },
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
