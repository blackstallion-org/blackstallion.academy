import { asset } from "./asset";
import type { RankId } from "./curriculum";

/**
 * The four rank medals (owner, 3 Dec 2026): professional enamel-and-metal lapel medals made in Gemini from the owner's pin photo
 * (docs/IMAGE_PROMPTS_2026-12-03.md, jobs rank-medal-* in scripts/gemini-jobs.json). They replace the drawn rank pins of 1 Dec,
 * which looked like toys. Until a medal's file is delivered (`ready: false`) the rank card shows no picture, only its level and name.
 * Flip `ready` to true in the same commit that adds public/images/ranks/medal-<rank>.webp.
 */
export const rankMedals: Record<RankId, { src: string; ready: boolean }> = {
  squire: { src: asset("/images/ranks/medal-squire.webp"), ready: false },
  rider: { src: asset("/images/ranks/medal-outrider.webp"), ready: false },
  knight: { src: asset("/images/ranks/medal-cavalier.webp"), ready: false },
  lancer: { src: asset("/images/ranks/medal-sovereign.webp"), ready: false },
};
