import { ChapterBreadcrumb } from "@/components/seo/ChapterBreadcrumb";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Headline } from "@/components/film/Headline";
import { Label, ReelMark } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { plateSrc, pushkar, type PushkarPlate } from "@/lib/content/pushkar";
import { reelNo } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: pushkar.route },
  title: "The Pushkar Horse Fair",
  description: "Each autumn, around the full moon of Kartik, the desert town of Pushkar near Ajmer holds a fair where horses, Marwaris among them, are shown and sold.",
};

/** A miniature's mount: a chestnut double rule, a thin gold rule inside it, on the parchment. */
function Miniature({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("border-[6px] border-double border-[color:var(--color-chestnut)] bg-parchment p-2 sm:p-3", className)}>
      <div className="relative overflow-hidden border border-gold/70">{children}</div>
    </div>
  );
}

/** One plate: a single WebP with its AVIF twin (no width set to choose from, so no `sizes`). */
function Plate({ plate }: { plate: PushkarPlate }) {
  const src = plateSrc(plate);
  return (
    <picture>
      <source srcSet={src.avif} type="image/avif" />
      <img src={src.webp} alt={plate.alt} loading="lazy" decoding="async" className="aspect-[4/3] h-auto w-full object-cover" />
    </picture>
  );
}

/**
 * The Pushkar Fair (owner, 1 Dec 2026), a sub-page of Chapter 06: a Rajasthani miniature page. Parchment ground, plates in a
 * double-ruled mount, the four parts of the fair told beside them (a part whose plate is still being painted runs full width).
 * Copy and plates: lib/content/pushkar.ts.
 */
export default function PushkarPage() {
  const t = pushkar.titlePlate;
  return (
    <div className="surface-paper">
      <ChapterBreadcrumb path="/history/pushkar" />
      <header className="gutter relative pb-[clamp(3rem,7vh,5rem)] pt-[clamp(7rem,14vh,10rem)]">
        <ReelMark n={reelNo(pushkar.route)} />
        <Label className="mt-8">{pushkar.label}</Label>
        <Headline id="pushkar-h" as="h1" size="1" animate="mount" className="mt-4 max-w-5xl" inscription={pushkar.inscription} voice={pushkar.voice} />
        <p className="t-story mt-8 max-w-3xl text-xl leading-relaxed text-sand">{pushkar.lede}</p>
        <Miniature className="mt-12">
          {t.ready ? (
            <Plate plate={t} />
          ) : (
            <div className="relative aspect-[16/9]">
              <Image src={t.interim.background} alt={t.interim.alt} fill preload sizes="100vw" className="object-cover" />
              <Image
                src={t.interim.subject}
                alt=""
                width={1168}
                height={880}
                sizes="40vw"
                className="absolute bottom-[3%] right-[5%] h-auto w-[40%]"
              />
            </div>
          )}
        </Miniature>
      </header>

      <div className="gutter pb-[clamp(5rem,12vh,9rem)]">
        {pushkar.sections.map((s, i) => {
          const painted = s.plate.ready;
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-h`}
              className={cn(
                "grid scroll-mt-24 gap-10 border-t border-line py-[clamp(3.5rem,8vh,6rem)]",
                painted && "lg:grid-cols-2 lg:items-center lg:gap-16",
              )}
            >
              <Reveal className={cn(painted && i % 2 === 1 && "lg:order-last")}>
                <p className="t-inscribe text-[clamp(2rem,4vw,3.4rem)] leading-none text-brass" aria-hidden>
                  {s.numeral}
                </p>
                <Headline id={`${s.id}-h`} as="h2" size="3" className="mt-4" inscription={s.inscription} voice={s.voice} />
                {s.body.map((p) => (
                  <p key={p.slice(0, 24)} className="t-story mt-5 max-w-2xl text-lg leading-relaxed text-sand">
                    {p}
                  </p>
                ))}
              </Reveal>
              {painted && (
                <Miniature>
                  <Plate plate={s.plate} />
                </Miniature>
              )}
            </section>
          );
        })}

        <div className="border-t border-line pt-10">
          <p className="t-story max-w-2xl italic text-dust">{pushkar.qualification}</p>
          <p className="t-ui mt-4 text-xs text-dust">Sources: {pushkar.sources.join(" · ")}</p>
          <Link href={pushkar.back.href} className="label mt-10 inline-flex min-h-11 items-center gap-2 text-gold hover:text-bone">
            ← {pushkar.back.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
