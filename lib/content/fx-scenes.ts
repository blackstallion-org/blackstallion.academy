import { asset } from "./asset";

/** Copy for the scenes added 24 Oct 2026 (Blueprint Part 4, S65–S69). */

/** /why · §1b (14 Nov 2026, owner): one plain photograph of a Marwari in place of the ASCII picture. */
export const whyPlate = {
  label: "The same child, beside a horse",
  inscription: "Nothing to scroll",
  voice: "only the horse in front of them.",
  body: "On a screen a child is fed a stream: quick, flat, endlessly refreshed, and nothing in it notices them back. Beside a horse there is one animal, breathing, ears turning to see who has arrived. It cannot be skipped or muted. It waits to be met.",
  caption: "A black Marwari stallion at rest, the breed's lyre-shaped ears turned forward.",
  /**
   * Plate I (owner, 3 Dec 2026: "find where to change this horse image"): /why's own picture, so /journal's lore plate for Kaal, which
   * shares the current photograph (media key kalaPortrait), is never touched. A professional editorial portrait made in Gemini
   * (job why-horse-plate, docs/IMAGE_PROMPTS_2026-12-03.md). Until `ready` is true the current photograph shows; flip it in the
   * commit that adds public/images/why/horse-plate.webp.
   */
  horse: { src: asset("/images/why/horse-plate.webp"), ready: false, alt: "A black Marwari stallion with a white star and lyre-shaped ears turned forward, in soft studio light on a warm ivory ground" },
};

export const cadetOpening = {
  label: "Our doctrine",
  inscription: "We do not teach children to ride.",
  voice: "We forge them to lead.",
};

export const morningCurtain = {
  label: "A morning at the academy",
  // Act II directive (29 Nov 2026): the caption below frame 04, verbatim.
  note: "Morning and late-afternoon batches scheduled by campus and age group.",
};

export const ribbon = {
  label: "The academy, in frames",
  inscription: "The academy,",
  voice: "in frames.",
};
