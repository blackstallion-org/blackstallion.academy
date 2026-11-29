import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Headline } from "@/components/film/Headline";
import { Arrow, ReelMark } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import type { HubStory } from "@/lib/content/chapters";
import { reelNo } from "@/lib/content/site";

type Props = {
  route: string;
  inscription: string;
  voice: string;
  lede: string;
  stories: HubStory[];
  /** Optional words between the title card and the stories (e.g. the breed comparison). */
  children?: ReactNode;
};

/**
 * A merged chapter (owner's directive, 29 Nov 2026): the title card, then one portrait door per story it holds. Every story
 * keeps its own page; the photographs stand alone and the words sit under them (no text on photographs).
 */
export function ChapterHub({ route, inscription, voice, lede, stories, children }: Props) {
  return (
    <>
      <header className="gutter relative pb-[clamp(3rem,7vh,5rem)] pt-[clamp(7rem,14vh,10rem)]">
        <ReelMark n={reelNo(route)} />
        <Headline id="hub-title" as="h1" size="1" animate="mount" className="mt-8" inscription={inscription} voice={voice} />
        <p className="t-story mt-8 max-w-2xl text-xl leading-relaxed text-sand">{lede}</p>
      </header>
      {children}
      <section aria-label="The stories in this chapter" className="gutter relative pb-[clamp(6rem,14vh,11rem)]">
        <ol className={`grid gap-x-8 gap-y-14 ${stories.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {stories.map((s, i) => (
            <Reveal as="li" key={s.href} delay={i * 0.08} className="min-w-0">
              <Link href={s.href} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                <div className="relative aspect-[4/5] overflow-hidden bg-umber">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 32vw, 92vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-citadel)] group-hover:scale-[1.03]" />
                </div>
                <p className="label mt-6 text-brass">
                  <span className="font-mono text-gold">{String(i + 1).padStart(2, "0")}</span> · {s.kicker}
                </p>
                <h2 className="t-voice mt-2 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight text-bone transition-colors group-hover:text-gold">{s.title}</h2>
                <p className="t-story mt-3 max-w-[40ch] text-sand">{s.blurb}</p>
                <p className="label mt-5 inline-flex items-center gap-3 text-gold">
                  Read the story <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                </p>
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
