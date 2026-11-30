import { TextAnimate } from "@/components/motion/TextAnimate";
import { fleet, foundationLines } from "@/lib/content/fleet";

/**
 * "Foundation lines & temperament. One standard." (Chapter 14 directive, 29 Nov 2026; it replaced the pedigree-led heading): the
 * roster's twelve stallions as a plain index, numbered rows with a hairline between each, the name large in the display serif, the
 * temperament title in gold and the breed and coat in small capitals. It replaced the bento studbook (pinned GSAP gallery, cards on photographs), which broke on scroll.
 * On the page's own ivory, no images, no cards: the names carry it. Each name arrives once (blur-in-up, by character).
 */
export function BloodlineIndex() {
  return (
    <section aria-labelledby="bloodlines-title" className="bg-night px-5 py-24 sm:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 border-b border-line pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="label text-brass">{foundationLines.label}</p>
            <h2 id="bloodlines-title" className="mt-5 font-display text-bone">
              <TextAnimate as="span" animation="slideUp" className="t-inscribe block text-display-2">
                {foundationLines.inscription}
              </TextAnimate>
              <TextAnimate as="span" animation="blurIn" delay={0.35} className="t-voice block text-display-2 text-gold">
                {foundationLines.voice}
              </TextAnimate>
            </h2>
          </div>
          <p className="t-story max-w-sm text-lg italic text-sand">{foundationLines.lede}</p>
        </div>

        <ol className="divide-y divide-line">
          {fleet.map((b) => (
            <li key={b.id} className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-6 md:py-8 lg:grid-cols-[4rem_1fr_16rem_14rem]">
              <span className="font-mono text-xs text-dust">{b.n}</span>
              <TextAnimate
                as="h3"
                animation="blurInUp"
                className="font-display text-[clamp(2rem,6vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.01em] text-bone transition-colors duration-500 group-hover:text-gold"
              >
                {b.name}
              </TextAnimate>
              <p className="t-voice col-start-2 text-lg text-gold lg:col-start-auto">{b.title}</p>
              <p className="label col-start-2 text-dust lg:col-start-auto lg:text-right">
                {b.family} · {b.coat}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
