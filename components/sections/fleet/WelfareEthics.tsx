import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";
import { Reveal } from "@/components/film/Reveal";
import { welfare } from "@/lib/content/fleet";

/** Equine Welfare & Ethics (owner's blueprint, 28 Nov 2026): the standing rules of horse care, beside the stable log. */
export function WelfareEthics() {
  return (
    <PaintedBackdrop slot="fleet-welfare" id="welfare" aria-labelledby="welfare-h" className="gutter relative scroll-mt-24 py-[clamp(6rem,14vh,12rem)]">
      <Label>{welfare.label}</Label>
      <Headline id="welfare-h" className="mt-4" inscription={welfare.inscription} voice={welfare.voice} />
      <p className="t-story mt-6 max-w-xl text-lg text-sand">{welfare.lede}</p>
      <ol className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {welfare.principles.map((p, i) => (
          <Reveal as="li" key={p.n} delay={(i % 3) * 0.08}>
            <p className="font-mono text-xs tracking-[0.14em] text-gold">{p.n}</p>
            <h3 className="t-voice mt-3 text-2xl leading-tight text-bone">{p.title}</h3>
            <p className="mt-3 max-w-[38ch] text-sand">{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </PaintedBackdrop>
  );
}
