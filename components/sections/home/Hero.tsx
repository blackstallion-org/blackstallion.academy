"use client";


import { Fragment } from "react";
import { Cta } from "@/components/film/Marks";
import { hero } from "@/lib/content/home";
import { LOGO } from "@/lib/content/site";
import styles from "./Hero.module.css";

/**
 * §1 Hero: who we are and what we do. 2 Dec 2026 (owner): the opening film under the doctrine screen moved to /legend, the Marwari
 * page (components/sections/legend/MarwariOrigins.tsx), where it belongs; the home page has no video. The doctrine is the first
 * screen after the opening zoom, so it clears the fixed nav itself.
 */
export function Hero() {
  return <HeroContentSection />;
}

function HeroContentSection() {
  return (
    <section id="doctrine" tabIndex={-1} aria-label="Who we are" className={styles.hero}>
      <div className={styles.content}>
        {/* A plain picture: next/image refuses the ?v= cache key on a local file. The logo is the BSAH crest (4 Nov 2026 update). */}
        {/* eslint-disable-next-line @next/next/no-img-element -- see the note above */}
        <img
          src={LOGO.lg}
          alt="The Black Stallion Academy of Horsemanship crest"
          width={900}
          height={900}
          fetchPriority="high"
          className={styles.crest}
        />
        <p className={styles.quote}>{hero.quote}</p>
        <h1 className={styles.statement}>
          {hero.statement.map((sentence, index) => {
            const words = sentence.split(" ");
            return (
              <span key={sentence} className={index === 1 ? styles.emphasis : undefined}>
                {words.map((word, w) => (
                  <Fragment key={w}>
                    <span className={styles.word} style={{ animationDelay: `${0.2 + index * 0.9 + w * 0.12}s` }}>{word}</span>
                    {w < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            );
          })}
        </h1>
        <p className={styles.intro}>{hero.sub}</p>
        <p className={styles.intro}>{hero.audience}</p>
        <div className={styles.actions}>
          <Cta href={hero.ctas[0].href} variant="solid" className={styles.primary}>{hero.ctas[0].label}</Cta>
          <Cta href={hero.ctas[1].href} className={styles.secondary}>{hero.ctas[1].label}</Cta>
        </div>
        <ol className={styles.pillars} aria-label="The three pillars">
          {hero.pillars.map((pillar) => (
            <li key={pillar.n}>
              <span className={styles.pillarNo}>{pillar.n}.</span>
              <span className={styles.pillarTitle}>{pillar.title}</span>
              <span className={styles.pillarText}>{pillar.text}</span>
            </li>
          ))}
        </ol>
        <dl className={styles.forWhom} aria-label="Who the academy is for">
          {hero.forWhom.map((row) => (
            <div key={row.who}>
              <dt>{row.who}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
