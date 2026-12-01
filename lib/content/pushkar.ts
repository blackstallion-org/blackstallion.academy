import { asset } from "./asset";

/**
 * The Pushkar Fair (owner, 1 Dec 2026: "an entire page… a miniature page for the Pushkar fair… Rajasthan art style"). A sub-page of
 * Chapter 06 · Horses of India & The World (lib/content/site.ts `subpages`), opened from the India scroll's tenth scene.
 *
 * The copy grows from the India scroll's own Pushkar scene (lib/content/history/india.ts IN09) and says only what is well
 * established: the fair falls each autumn around the full moon of Kartik, at Pushkar near Ajmer, on the edge of the Thar; camels and
 * cattle are the main trade, and horses, Marwaris among them, are shown, judged and sold; decorated horses are ridden through the
 * fairground in the evening. Its early history is poorly documented, and the page says so. No religious imagery is asked of the
 * plates (Blueprint Part 8).
 *
 * Plates: five Rajasthani miniatures from the 1 Dec Gemini pack (docs/reference/generation/GEMINI_PROMPTS_2026-12-01.md), shipped as
 * public/images/pushkar/<slug>.webp + .avif. A plate shows once `ready`; the title plate uses the India scroll's Pushkar painting
 * until its own arrives.
 */
export type PushkarPlate = { slug: string; ready: boolean; alt: string };

const plate = (slug: string, alt: string): PushkarPlate => ({ slug, ready: false, alt });

export const plateSrc = (p: PushkarPlate) => ({
  webp: asset(`/images/pushkar/${p.slug}.webp`),
  avif: asset(`/images/pushkar/${p.slug}.avif`),
});

export const pushkar = {
  route: "/history/pushkar",
  title: "The Pushkar Fair",
  description:
    "Each autumn, around the full moon of Kartik, the desert town of Pushkar near Ajmer holds a fair where horses, Marwaris among them, are shown, judged and sold.",
  label: "Rajasthan · each autumn, in the month of Kartik",
  inscription: "The Pushkar Fair,",
  voice: "where the breed is judged in public.",
  lede: "Each autumn, around the full moon of the month of Kartik, the desert town of Pushkar near Ajmer fills with herders, breeders and their animals. Camels and cattle are the main trade; horses are brought to be shown, judged and sold.",
  titlePlate: {
    ...plate("pushkar-01-fairground", "A Rajasthani miniature: the fairground at Pushkar at dusk, tents and herds on the sand beside the lake, a rider on a decorated white horse in the foreground."),
    interim: {
      background: asset("/images/history/india/in09-b.webp"),
      subject: asset("/images/history/india/in09-s.webp"),
      alt: "A Rajasthani miniature: the lake at Pushkar at sunset, tents and camels on the far shore; a rider in an orange turban on a decorated white horse.",
    },
  },
  sections: [
    {
      id: "thar",
      numeral: "I",
      inscription: "On the edge",
      voice: "of the Thar.",
      body: [
        "Pushkar lies west of Ajmer, where the Aravalli hills give way to the sand. For the days of the fair the dunes outside the town become a market: tents, herds and cooking fires spread across them, and buyers walk the lines from first light.",
      ],
      plate: plate("pushkar-02-dunes", "A Rajasthani miniature: tents and herds of camels across the dunes outside Pushkar at first light, herders in bright turbans walking the lines."),
    },
    {
      id: "horse-lines",
      numeral: "II",
      inscription: "The horse",
      voice: "lines.",
      body: [
        "Horses are tethered in rows, groomed and dressed for the buyers. A Marwari is read the way its breeders have always read it: first the ears, curving inward until the tips nearly meet, then the head, the neck, the bone, and the way the horse carries itself when it moves.",
      ],
      plate: plate("pushkar-03-horse-lines", "A Rajasthani miniature: a line of Marwari horses tethered at the fair, a breeder in a white turban lifting a black stallion's head to show its curving ears to a buyer."),
    },
    {
      id: "evening",
      numeral: "III",
      inscription: "The ride",
      voice: "at evening.",
      body: [
        "In the evening light decorated horses are ridden through the fairground, their paces shown to the crowd. Breeders, dealers and families come for days; it is one of the places where the breed is still seen, judged and talked about in public.",
      ],
      plate: plate("pushkar-04-evening-ride", "A Rajasthani miniature: riders on decorated Marwari horses parade through the fairground at sunset, crowds and tents on either side."),
    },
    {
      id: "cadet",
      numeral: "IV",
      inscription: "What a cadet",
      voice: "learns from it.",
      body: [
        "To look at a horse the way its breeders do: ears, eye, bone and temper before speed. The judging at Pushkar is the same patient reading every cadet is taught at the academy before the first ride, an open hand, a pause, and attention to what the horse is saying.",
      ],
      plate: plate("pushkar-05-reading", "A Rajasthani miniature: an old breeder and a young rider in a navy jacket stand at a Marwari's head, the breeder pointing to the horse's ear."),
    },
  ],
  qualification: "A present-day view. The fair is often described as very old, but its early history is poorly documented.",
  sources: ["Rajasthan Tourism: Pushkar Fair", "Indigenous Horse Society of India: Marwari breed notes"],
  back: { href: "/history/india#the-pushkar-fair", label: "Back to Horses of India" },
} as const;
