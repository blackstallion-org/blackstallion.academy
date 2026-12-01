import { asset } from "./asset";

/**
 * The Marwar Journey ("The Desert"): since 28 Nov 2026 it plays on /history/marwar (Chapter 01, Marwar Heritage) and is the whole of
 * /worlds; it left the home page (owner's blueprint). v4 (28 Nov 2026): re-encoded from v3 to H.264 High 4:2:0 (yuv420p). v3 was
 * High 4:4:4 Predictive (yuv444p), which Safari/iOS, most Android hardware decoders and Firefox cannot play: the black, stalled box. 17 Nov 2026 (owner): the village opening is gone;
 * the film is now the owner's three Google Flow clips in this order: I the desert (a black Marwari across the Thar), II the palace,
 * III the BSAH gate. Each source is 10 s (desert and palace 1920 x 1080, gate 1280 x 720, upscaled).
 *
 * Built with ffmpeg (recorded in PROGRESS.md): every clip is cropped to x 6–1694 / y 65–1015 (gate:
 * the same share of its frame) to clear the generator's mark in the lower right, scaled to 1920 x 1080 at 24 fps, and joined with
 * 0.6 s dissolves, so there is never a black frame between scenes. The first 0.5 s fades up from charcoal and the last 0.7 s fades
 * down to it, so the loop dips through the page colour. 28.83 s. Desktop 1920 x 1080 (H.264 CRF 20, ≤ 4 Mb/s, faststart), phones
 * 1280 x 720 (CRF 23, ≤ 1.6 Mb/s). New file names so no cached copy of an earlier cut can play.
 *
 * Second cut (17 Nov 2026, owner: "slow the gate video so people can see the black stallion gate"): the gate clip's first 4 s run at half
 * speed (frame-interpolated) so the arch and the BSAH sign stay on screen about 4 s; its last 2 s are trimmed. 30.8 s. The headline
 * ("From the desert / to the citadel gate.") no longer shows over the film (screen-reader text only).
 *
 * Soundtrack (v5, 1 Dec 2026, owner): "Desert Rajasthan Folk Music" (alex-morgan, Pixabay Content License; 0:24 to 0:46, the
 * fuller passage after the opening film's quiet start) with the site's cavalry gallop bed and a neigh at the gate; -16 LUFS, AAC
 * 160 kb/s. The picture ends on the Black Stallion gate (21.8 s). The film plays muted until the visitor turns its sound on.
 * Licences: public/audio/LICENSES.md.
 */
export const journeyFilm = {
  id: "stallion",
  label: "The Marwar Journey",
  music: { title: "Desert Rajasthan Folk Music", author: "alex-morgan", licence: "Pixabay Content License" },
  desktop: asset("/video/marwar-journey-v5.mp4"),
  mobile: asset("/video/marwar-journey-v5-mobile.mp4"),
  poster: asset("/video/marwar-journey-v5-poster.jpg"),
  posterMobile: asset("/video/marwar-journey-v5-poster-mobile.jpg"),
  posterAlt: "A black Marwari canters across the dunes of the Thar, sand lifting at its hooves.",
  inscription: "From the desert",
  voice: "to the citadel gate.",
  /** Chapter starts in seconds (the middle of each dissolve); the current one is named in the film's label. */
  chapters: [
    { n: "I", title: "The desert", at: 0 },
    { n: "II", title: "The palace", at: 9.7 },
    { n: "III", title: "The gate", at: 19.1 },
  ],
} as const;
