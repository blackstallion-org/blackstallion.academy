import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { Headline } from "@/components/film/Headline";
import { Cta, Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { letter, truths } from "@/lib/content/academy";
import { director } from "@/lib/content/director";
import { ChapterNote } from "@/components/sections/chapters/ChapterNote";
import { directorLeadership } from "@/lib/content/chapters";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";

export const metadata: Metadata = {
  alternates: { canonical: "/director" },
  title: "Saef Ullah Khan · Founder",
  description: "Saef Ullah Khan, Founder & Executive Chairman, and Mir Raza Ali Khan, Director of Operations & Athletics, lead the Black Stallion Academy in Hyderabad.",
};

/** "**bold**" runs in the owner's founding story become <strong>. */
function withBold(text: string) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-bone">{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

/**
 * /director (16 Nov 2026, owner's request). Verified facts only (see lib/content/director.ts for the sources). Chapter 15 directive
 * (29 Nov 2026): no portrait for this release; the hero carries the house's seal and charter plate, and the founding story sits
 * between his role and his leadership.
 */
export default function DirectorPage() {
  return (
    <>
      {/* Title */}
      <section aria-labelledby="director-h" className="gutter relative pb-[clamp(4rem,10vh,7rem)] pt-[clamp(7rem,14vh,10rem)]">
        <div className="grid items-end gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <Label>The Director</Label>
            <Headline id="director-h" as="h1" size="1" animate="mount" className="mt-6" inscription={director.name} voice="founder of the academy." />
            <p className="label mt-8 text-brass">{director.title}</p>
            <p className="t-story mt-5 max-w-xl text-xl leading-relaxed text-sand">{director.intro}</p>
          </div>
          {/* The seal and charter plate (owner, 29 Nov 2026): the academy's seal between gold hairlines, and the house's inscription. */}
          <Reveal as="figure" className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
            <div className="tone-dark surface-leather relative flex flex-col items-center border border-brass/40 px-6 pb-8 pt-8 text-center sm:px-8">
              <div aria-hidden className="pointer-events-none absolute inset-3 border border-brass/25" />
              <p className="label relative text-balance text-[0.66rem] leading-relaxed text-gold">{director.charter.house}</p>
              <span aria-hidden className="relative mt-5 block h-px w-full bg-gradient-to-r from-transparent via-brass/70 to-transparent" />
              <Image
                src="/brand/bsah-seal.webp"
                alt="The seal of The Black Stallion Academy of Horsemanship"
                width={900}
                height={1096}
                sizes="(min-width: 1024px) 14rem, 12rem"
                className="relative mt-6 h-auto w-[min(12rem,60%)]"
              />
              <span aria-hidden className="relative mt-6 block h-px w-full bg-gradient-to-r from-transparent via-brass/70 to-transparent" />
              <figcaption className="relative mt-5">
                <p className="t-voice text-xl text-bone">
                  {director.charter.name} <span className="text-sand">— {director.charter.role}</span>
                </p>
                <p className="t-story mt-3 text-sm italic leading-relaxed text-sand">{director.charter.motto}</p>
                <p className="t-ui mt-3 text-xs leading-relaxed text-dust">{director.charter.seat}</p>
              </figcaption>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Role */}
      <section aria-labelledby="role-h" className="gutter relative border-t border-line py-[clamp(5rem,12vh,9rem)]">
        <Label>His role</Label>
        <h2 id="role-h" className="sr-only">His role</h2>
        <ol className="mt-10 grid gap-x-16 md:grid-cols-2">
          {director.roles.map((r, i) => (
            <Reveal as="li" key={r.org} delay={i * 0.08} className="border-t border-line pb-10 pt-7">
              <p className="t-voice text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight text-bone">{r.org}</p>
              <p className="t-story mt-3 text-[0.95rem] uppercase tracking-[0.06em] text-sand">{r.role}</p>
              <p className="t-story mt-4 max-w-md text-lg text-sand">{r.line}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* The Origin (owner's founding story, 29 Nov 2026): why the academy exists, between his role and his leadership. */}
      <PaintedBackdrop slot="director-origin" aria-labelledby="origin-h" className="gutter relative border-t border-line py-[clamp(5rem,12vh,9rem)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <Label>{director.origin.label}</Label>
            <Headline id="origin-h" className="mt-4" inscription={director.origin.inscription} voice={director.origin.voice} />
          </div>
          <div>
            <Reveal as="p" className="t-voice text-[clamp(1.5rem,1.1rem+1.4vw,2.2rem)] leading-snug text-bone">
              &ldquo;{director.origin.quote}&rdquo;
            </Reveal>
            {director.origin.paragraphs.map((para, i) => (
              <Reveal as="p" key={i} delay={0.08 * (i + 1)} className="t-story mt-6 max-w-2xl text-lg leading-relaxed text-sand">
                {withBold(para)}
              </Reveal>
            ))}
          </div>
        </div>
      </PaintedBackdrop>

      {/* Leadership */}
      <section aria-labelledby="lead-h" className="tone-dark surface-leather relative py-[clamp(6rem,14vh,11rem)]">
        <div className="gutter">
          <Headline id="lead-h" inscription="Leadership," voice="in three lines." size="2" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {director.leadership.map((l, i) => (
              <Reveal as="li" key={l.n} delay={i * 0.1} className="border-t border-brass/40 pt-6">
                <span className="font-mono text-xs text-brass">{l.n}</span>
                <p className="t-voice mt-3 text-2xl text-bone">{l.title}</p>
                <p className="mt-3 leading-relaxed text-sand">{l.line}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership & Direction (chairman's Master Update Document, Dec 2026): the academy's directors beside the founder. No
          director photographs for now (same brief): a ruled plate with the name, the office and the disciplines. */}
      <section aria-labelledby="directors-h" className="gutter relative py-[clamp(5rem,12vh,9rem)]">
        <Label>Leadership &amp; Direction</Label>
        <Headline id="directors-h" className="mt-4" inscription="The directors" voice="on the ground." />
        <ul className="mt-12 flex flex-col gap-12">
          {director.directors.map((d) => (
            <Reveal as="li" key={d.name} className="plate grid gap-8 p-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-14 md:p-12">
              <div>
                <h3 className="t-voice text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight text-bone">{d.name}</h3>
                <p className="label mt-4 text-brass">{d.title}</p>
                <span aria-hidden className="mt-6 block h-px w-24 bg-gradient-to-r from-brass/70 to-transparent" />
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2" aria-label="Disciplines">
                  {d.disciplines.map((s) => (
                    <li key={s} className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-dust">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-5">
                {d.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="t-story text-lg leading-relaxed text-sand">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Vision: the founder's letter, the academy's standing charter */}
      <section aria-labelledby="vision-h" className="gutter relative py-[clamp(6rem,14vh,11rem)]">
        <Label>His vision</Label>
        <Reveal className="parchment mx-auto mt-10 max-w-3xl px-8 py-12 md:px-16 md:py-16">
          <p className="label text-[#6b5130]">{letter.note}</p>
          <h2 id="vision-h" className="t-inscribe mt-3 text-2xl text-ink md:text-3xl">
            The Mandate
          </h2>
          <div className="mt-8 flex flex-col gap-5">
            {letter.body.map((p) => (
              <p key={p} className="text-lg leading-[1.75] text-ink/90">
                {p}
              </p>
            ))}
          </div>
          <p className="t-voice mt-10 text-3xl text-ink">{letter.sign}</p>
          <p className="label mt-1 text-[#6b5130]">{letter.title}</p>
        </Reveal>
        {/* Owner, 29 Nov 2026: clean spacing; aligned to the letter sheet's width, even row and column gaps, balanced lines. */}
        <ul className="mx-auto mt-16 grid max-w-3xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {truths.map((t) => (
            <li key={t} className="t-voice text-balance border-t border-line pt-4 text-xl leading-snug text-bone">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          <Cta href="/about" variant="solid">
            The Mandate
          </Cta>
          <Cta href="/contact">Write to the academy</Cta>
        </div>
      </section>
      {/* Chapter 15 (29 Nov 2026): the academy's ex-cavalry instructional leadership. */}
      <ChapterNote note={directorLeadership} layout="ledger" />
    </>
  );
}
