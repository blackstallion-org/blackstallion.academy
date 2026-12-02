"use client";

import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { PinnedScene } from "@/components/film/PinnedScene";
import { Reveal } from "@/components/film/Reveal";
import { HorseTearReveal } from "@/components/motion/HorseTearReveal";
import { whyPlate } from "@/lib/content/fx-scenes";

/**
 * §1b · The same child, beside a horse. Since 2 Dec 2026 (owner) the Plate I photograph is replaced by the horse tear reveal:
 * a sheet reading SCROLL tears in two as the visitor scrolls and a black Marwari looks through the gap, its eyes following
 * the pointer. The words stay where they were. Signature: the feed's one command ripping open onto a living animal.
 * Reduced motion: not pinned; the sheet is already torn and the horse is looking ahead.
 */
export function HorsePlate() {
  const copy = (
    <Reveal>
      <Label>{whyPlate.label}</Label>
      <Headline id="why-plate-h" className="mt-4" inscription={whyPlate.inscription} voice={whyPlate.voice} />
      <p className="t-story mt-5 max-w-md text-sand max-lg:text-[0.95rem] lg:mt-6">{whyPlate.body}</p>
    </Reveal>
  );
  const stage = "relative mx-auto aspect-[10/9] w-full max-w-[38rem] overflow-hidden border border-line lg:mx-0 lg:justify-self-end max-lg:max-h-[42svh] max-lg:w-auto";
  return (
    <PinnedScene
      label={`${whyPlate.inscription}, ${whyPlate.voice}`}
      length={2.6}
      className="bg-night"
      reducedFallback={
        <div className="gutter grid gap-12 py-[clamp(6rem,14vh,12rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-[6vw]">
          {copy}
          <HorseTearReveal still label={whyPlate.caption} className={stage} />
        </div>
      }
    >
      {(progress) => (
        <div className="gutter grid h-full content-center gap-6 pb-8 pt-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-[6vw] lg:pb-12 lg:pt-28">
          {copy}
          <HorseTearReveal progress={progress} label={whyPlate.caption} className={stage} />
        </div>
      )}
    </PinnedScene>
  );
}
