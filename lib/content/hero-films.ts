import { asset } from "./asset";

/**
 * The films HeroFilm plays (since 1 Dec 2026 the home page plays none; the Marwari film is on /legend). Every path is already wrapped in asset(), so the player uses them as they are.
 *
 *  - OPENING_FILM: the owner's current hero film, prepared as a browser-friendly 2:1 picture with sound. It is the
 *    first film under the doctrine screen, so the frame fills the band edge to edge.
 *  - FIRST_FILM: the original opening film (Marwari stallions), kept further down the home page. It is a scope picture inside
 *    16:9 files with black bars baked in, so it keeps its wide, masked frame and starts on its title card at 2.8 s.
 */
export type HeroFilmSpec = {
  /** DOM id of the section; "top" is the anchor the site links to ("Replay opening film"). */
  id: string;
  label: string;
  poster: string;
  posterMobile: string;
  desktop: string;
  mobile: string;
  posterAlt: string;
  /** "full": the picture fills the band. "scope": the 16:9 file with baked bars, cropped by a mask (the original film). */
  layout: "full" | "scope";
  /** Seconds to jump to before the first playback (the title card), 0 for none. */
  startAt: number;
  /**
   * The closing title shown over the film's held, dimmed last frame (the film plays once, without looping). Copy is set in
   * natural case; the player sets it in capitals. Leave it out and the film loops as before.
   */
  endTitle?: { name: string; line: string; replay: string };
};

/**
 * The opening film (1 Dec 2026, owner): moved off the home page to /legend (chapter 01 · The Marwari; placed there with
 * `anchor="opening-film"` since 2 Dec), and played whole again:
 * the original 63.3 s files from 15 Nov 2026 (commit 0678965, before the 16 Nov trim), with the film's own end card ("BLACK
 * STALLION" on smoke and its black tail) restored. The film carries its own title, so the player draws none and loops.
 */
export const OPENING_FILM: HeroFilmSpec = {
  id: "top",
  label: "Opening Film",
  poster: asset("/video/hero-rider-lesson-poster.webp"),
  posterMobile: asset("/video/hero-rider-lesson-poster-mobile.webp"),
  desktop: asset("/video/marwari-film-full.mp4"),
  mobile: asset("/video/marwari-film-full-mobile.mp4"),
  posterAlt: "A black horse in silhouette against a warm sunlit background",
  layout: "full",
  startAt: 0,
};
