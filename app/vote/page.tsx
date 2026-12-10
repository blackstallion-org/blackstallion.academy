import type { Metadata } from "next";
import { Headline } from "@/components/film/Headline";
import { FilmImage } from "@/components/film/FilmImage";
import { Label } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { VoteForm } from "@/components/sections/vote/VoteForm";
import { vote } from "@/lib/content/vote";

export const metadata: Metadata = {
  alternates: { canonical: "/vote" },
  title: "Bring BSAH to Your School",
  description: "Should the Black Stallion Academy bring horse riding to your school? Vote anonymously with your school and your city.",
};

/**
 * The student vote (owner, 1 Dec 2026): the landing page for the Meta campaign. Outside the chapter menus on purpose (it is
 * reached from ads). Anonymous: see lib/content/vote.ts and app/vote/actions.ts.
 */
export default function VotePage() {
  return (
    <>
      <section aria-labelledby="vote-h" className="tone-photo relative isolate overflow-hidden bg-night pb-[clamp(3rem,8vh,6rem)] pt-[clamp(7rem,14vh,10rem)]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <FilmImage name="schoolPartnership" grade="deep" priority sizes="100vw" position="60% 50%" />
          {/* a dark scrim holds the words on the photograph in both themes (the ivory shade gradients are too light for this picture) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15 max-md:from-black/70 max-md:via-black/65 max-md:to-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="gutter">
          <Label>{vote.label}</Label>
          <Headline id="vote-h" as="h1" className="mt-4 max-w-4xl" inscription={vote.inscription} voice={vote.voice} />
          <p className="t-story mt-6 max-w-xl text-lg text-sand">{vote.lede}</p>
        </div>
      </section>

      <section aria-label="Cast your vote" className="gutter relative grid gap-12 py-[clamp(4rem,10vh,8rem)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ol className="flex flex-col gap-8">
          {vote.points.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 0.1} className="border-t border-brass/60 pt-5">
              <p className="font-mono text-xs tracking-[0.14em] text-gold">{p.n}</p>
              <h2 className="t-voice mt-2 text-2xl text-bone">{p.title}</h2>
              <p className="t-story mt-2 text-sand">{p.text}</p>
            </Reveal>
          ))}
        </ol>
        <div>
          <VoteForm />
        </div>
      </section>
    </>
  );
}
