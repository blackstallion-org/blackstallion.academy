import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Terminal } from "./Terminal";
import { homeQuestions, knowledge } from "@/lib/content/command";
import { command } from "@/lib/content/home";
import styles from "./CommandExperience.module.css";
import { CursorScrubVideo } from "./CursorScrubVideo";
import { reelNo } from "@/lib/content/site";

/**
 * The desk. `guide` adds the Command's guide (the cowboy and his horse, scrubbed by the cursor) above the terminal: the owner's
 * directive of 30 Nov 2026 makes him the signature of every Command terminal. /command leaves it off because its hero is the guide.
 */
export function CommandExperience({ guide = false }: { guide?: boolean }) {
  return (
    <section id="desk" aria-labelledby="cmd-h" className={styles.page} data-parallax-skip>
      <div className={styles.main}>
        <p className={styles.eyebrow}>The desk</p>
        {guide ? (
          <div className={styles.guide}>
            <CursorScrubVideo className="absolute inset-0" fit="contain" objectPosition="50% 50%" />
          </div>
        ) : null}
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
      {/* 30 Nov 2026 (owner): the Command's guide, the cowboy and his horse from /command, is the signature of every Command
          terminal, so he replaces the pasture still here. Moving the cursor across the section turns their heads. */}
      <div className={styles.teaserHero}>
        <CursorScrubVideo className="absolute inset-0" fit="contain" objectPosition="50% 50%" />
      </div>
    </figure>
    <div className={styles.teaserIntro}>
      <p className={styles.eyebrow}>Chapter {reelNo("/command")} / The Command Terminal</p>
      <h2 id="command-h">{command.inscription}<br /><span>{command.voice}</span></h2>
      <p>For parents, principals and trustees: fees, safety, ages, school partnerships and the national pathway, answered on the spot.</p>
      <Link href="/command">Find an answer <ArrowRight size={20} strokeWidth={1} /></Link>
      <div className={styles.folio}><span>{String(reelNo("/command")).padStart(2, "0")}</span><p>Discipline<br />Character<br />Leadership</p></div>
    </div>
    <Terminal variant="editorial" titleAs="h3" chips={homeQuestions} visibleChips={command.visibleChips} className={styles.teaserTerminal} />
  </section>;
}
