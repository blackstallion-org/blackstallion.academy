import { asset } from "./asset";
import type { Chapter, ChapterFilm } from "@/components/motion/fx/CurtainChapters";

/**
 * The Desert Ancestry (founder's Lineage & Heritage directive, 30 Nov 2026): the Arabian horse and its place in the Marwari story,
 * on Chapter 01 /legend with a compact mirror on /about beside "The Thar — Born of the desert".
 *
 * Owner's decision (30 Nov 2026): framed as tradition. The headline, eyebrow, subtitle, the Arabian paragraph, the four pillars, the
 * quote and the five scene captions are the founder's, verbatim. The two sentences that stated Arabian descent as settled fact are
 * reworded as trade history (the Ain-i-Akbari lists horses from Arabia beside India's own) and as the account Marwar's horsemen tell,
 * with the debate stated plainly, so the section agrees with /legend's "Three accounts of an origin no one has settled" and
 * docs/audits/PRELAUNCH-FACT-CHECK.md #1 (breed writers find little Arab influence in the Marwari).
 * Never: genetic percentages, the shipwreck as an origin, a Haldighati outcome, or the stable name the site retired.
 */
export const desertAncestry = {
  id: "desert-ancestry",
  eyebrow: "The Desert Ancestry · From the Arabian Sands to Marwar",
  inscription: "Before the crest of Marwar,",
  voice: "there was the wind of Arabia.",
  subtitle:
    "How the ancient warhorses of the Arabian peninsula crossed maritime trade routes and desert corridors to shape India’s most legendary cavalry mount.",
  body: [
    "Long before the fortresses of Marwar echoed with the thunder of hooves, the Arabian horse stood as the world’s enduring standard of speed, intelligence, and desert survival. Forged across harsh, waterless sands where horse and rider shared the same tent, the same rations, and the same fate, the Arabian developed extraordinary lung capacity, dense bone, soaring courage, and an almost human bond with its keeper.",
    "Centuries ago, across ancient Arabian Sea maritime routes and overland Silk Road corridors into Sindh, Gujarat, and western Rajasthan, fine Arabian warhorses arrived on Indian shores; the Ain-i-Akbari lists horses from Arabia beside India’s own. As Marwar’s horsemen tell it, under the Rathores that noble desert blood met the hardy, sure-footed indigenous horses of the Thar.",
    "In that telling, the Marwari inherited the Arabian’s fire, endurance, refined head, and fearless heart, while keeping the unmistakable inward-curved ears and desert resilience of Rajasthan. Breed historians still debate how much Arabian blood the Marwari carries; the tradition holds that one bloodline carried the spirit across the sea, and the other crowned it on Indian soil.",
  ],
  quote: "The Arabian gave the fire, the breath, and the courage; Marwar gave the crown, the loyalty, and the soil.",
  bsah: "At The Black Stallion Academy of Horsemanship, every cadet rides within that living lineage—learning the same quiet trust, breath, and partnership that bound desert horsemen to their mounts centuries ago.",
  pillarsLabel: "Four pillars of the inheritance",
  pillarsHead: { pillar: "Lineage pillar", arabian: "The Arabian foundation", marwari: "The Marwari expression" },
  pillars: [
    {
      n: "01",
      title: "Desert Stamina & Breath",
      arabian: "Large windpipe, deep ribcage, and unmatched heat endurance bred across arid Arabian dunes.",
      marwari: "Tireless across Rajasthan’s Thar Desert, sustaining long marches without losing composure.",
    },
    {
      n: "02",
      title: "Courage & Loyalty",
      arabian: "Raised inside Bedouin encampments as a trusted companion—fearless, alert, and deeply bonded to its rider.",
      marwari: "Renowned across Indian cavalry history for standing firm beside its rider under pressure.",
    },
    {
      n: "03",
      title: "Refinement & Carriage",
      arabian: "Sculpted head, arched neck, high tail carriage, and light, floating athleticism.",
      marwari: "Noble head profile and proud crest crowned with Marwar’s signature inward-curving lyre ears.",
    },
    {
      n: "04",
      title: "Dense Bone & Sure Footing",
      arabian: "Clean, hard tendons and balanced proportions built for speed and rapid recovery.",
      marwari: "Sure-footed agility across deep sand and uneven terrain—ideal for precision arena work.",
    },
  ],
  filmLabel: "The desert ancestry, in five scenes",
  more: { label: "The full story on Chapter 01 · The Marwari", href: "/legend#desert-ancestry" },
} as const;

/**
 * The five-scene film (Part 03): captions verbatim; scene 02 is drawn in code so every label is spelled cleanly. 30 Nov 2026: scenes
 * 01, 03, 04 and 05 are the directive's keyframes, generated in Gemini from the founder's prompts (docs/reference/generation/
 * ANCESTRY.md); painted illustrations; 1 Dec 2026 (owner) the "Illustration" credit is gone.
 */
export const seaLanesFilm: ChapterFilm = {
  wide: asset("/video/sea-lanes.mp4"),
  tall: asset("/video/sea-lanes-tall.mp4"),
  posterWide: asset("/video/sea-lanes-poster.webp"),
  posterTall: asset("/video/sea-lanes-tall-poster.webp"),
  title: "Across the sea lanes: an antique chart of the crossing",
  alt: "An antique engraved chart of Arabia, the Arabian Sea and the Thar: dhows sail from Aden and Muscat to Sindh and Gujarat, and a caravan of horses crosses the mountain passes to Marwar.",
  seconds: 24,
};

/**
 * The film beside the narrative on /legend (owner, 2 Dec 2026: "replace the Arabian image with this video"). It is the owner's clip,
 * 15 s, and it shows a black horse in harness galloping hard along a cobbled road through a ruined, smoking battlefield, filmed low
 * and close from beside its hooves, ending on a close view of its eye. It is NOT an Arabian horse and not the desert: the words
 * below say what it shows, so a screen reader and the caption never name the wrong breed or place. Source and licence of the clip
 * are unknown (public/audio/LICENSES.md). Sound is brought to about -18 LUFS (the file was -14).
 */
export const gallopFilm = {
  wide: asset("/video/gallop.mp4"),
  phone: asset("/video/gallop-mobile.mp4"),
  poster: asset("/video/gallop-poster.webp"),
  title: "A horse in harness at the gallop through a ruined battlefield",
  alt: "A black horse in harness gallops hard along a cobbled road through a ruined, smoking battlefield, filmed low and close from beside its hooves; the film ends on a close view of its eye.",
  caption: "A horse at the gallop. A 15-second film that plays without sound while you read.",
  seconds: 15,
};

export const ancestryScenes: Chapter[] = [
  {
    photo: { src: asset("/images/desert-ancestry/01-arabian-sands-v2.webp"), alt: "", position: "43% 45%" },
    time: "Scene 01",
    kicker: "The Arabian sands",
    title: "Forged in silence.",
    line: "“Forged in the silence of the Arabian sands—where horse and rider shared one breath.”",
  },
  {
    // 2 Dec 2026 (owner): the flat chart became a 24 s film of an antique chart, with a song of its own, played once to the end.
    art: "sea-lanes-film",
    film: seaLanesFilm,
    time: "Scene 02",
    kicker: "The sea & Silk Road crossing",
    title: "Across the sea lanes.",
    line: "“Across ancient sea lanes and Silk Road trails, the desert bloodline reached Indian shores.”",
    credit: "Chart drawn for this page · routes indicative, no borders",
  },
  {
    photo: { src: asset("/images/desert-ancestry/03-marwar-union-v2.webp"), alt: "", position: "59% 45%" },
    time: "Scene 03",
    kicker: "The union in Marwar",
    title: "Crowned in Marwar.",
    line: "“United with the hardy stock of Rajasthan, a new warhorse rose—crowned with the lyre ears of Marwar.”",
  },
  {
    photo: { src: asset("/images/desert-ancestry/04-brotherhood-v2.webp"), alt: "", position: "62% 55%" },
    time: "Scene 04",
    kicker: "Brotherhood in the saddle",
    title: "One lineage of courage.",
    line: "“One lineage of courage, balance, and quiet command across centuries of Indian horsemanship.”",
  },
  {
    photo: { src: asset("/images/desert-ancestry/05-cadet-dawn-v2.webp"), alt: "", position: "46% 50%" },
    time: "Scene 05",
    kicker: "The BSAH connection",
    title: "The living lineage.",
    line: "“Today, every BSAH cadet steps into that living lineage.”",
  },
];
