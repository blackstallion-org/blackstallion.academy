import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Terminal } from "./Terminal";
import { homeQuestions, knowledge } from "@/lib/content/command";
import { command } from "@/lib/content/home";
import styles from "./CommandExperience.module.css";
import { FilmImage } from "@/components/film/FilmImage";
import { reelNo } from "@/lib/content/site";

export function CommandExperience() {
  return (
    <section id="desk" aria-labelledby="cmd-h" className={styles.page} data-parallax-skip>
      <div className={styles.main}>
        <p className={styles.eyebrow}>The desk</p>
        <div className={styles.workspace}>
          <Terminal variant="editorial" titleAs="h2" titleId="cmd-h" chips={knowledge.map((entry) => entry.ask)} />
        </div>
      </div>
    </section>
  );
}

/** Homepage presentation follows the supplied split-screen information reference. */
export function CommandTeaser() {
  return <section id="home-command" aria-labelledby="command-h" className={styles.teaser} data-parallax-skip>
    <figure className={styles.teaserBackground}>
      {/* 15 Nov 2026 (owner): one large, sharp original (2400 px) replaces the soft 1080p film frame, and the picture is held still:
          it used to zoom 2% on hover, so a cursor resting on the page made it swell and settle as the section scrolled past. */}
      <div className={styles.teaserHero}>
        <FilmImage name="bondField" sizes="100vw" position="68% 45%" />
      </div>
    </figure>
    <div className={styles.teaserIntro}>
      <p className={styles.eyebrow}>Chapter {reelNo("/command")} / The Command Terminal</p>
      <h2 id="command-h">{command.inscription}<br /><span>{command.voice}</span></h2>
      <p>For parents, principals and trustees: fees, safety, ages, the revenue share and the national pathway, answered on the spot.</p>
      <Link href="/command">Find an answer <ArrowRight size={20} strokeWidth={1} /></Link>
      <div className={styles.folio}><span>{String(reelNo("/command")).padStart(2, "0")}</span><p>Discipline<br />Character<br />Leadership</p></div>
    </div>
    <Terminal variant="editorial" titleAs="h3" chips={homeQuestions} visibleChips={command.visibleChips} className={styles.teaserTerminal} />
  </section>;
}
