import { Headline } from "@/components/film/Headline";
import { Label, ReelMark } from "@/components/film/Marks";
import { Reveal } from "@/components/film/Reveal";
import { app } from "@/lib/content/app";
import { reelNo } from "@/lib/content/site";
import { PhoneShowcase } from "./PhoneShowcase";
import { PaintedBackdrop } from "@/components/film/PaintedBackdrop";

/** Title card · The Sovereign App (Chapter 14, The Guardian). A leather field and the two-voice title; the phone waits for the signature scene below. */
export function AppTitle() {
  return (
    <section aria-labelledby="app-title" className="tone-dark surface-leather gutter relative pb-[clamp(5rem,12vh,9rem)] pt-[clamp(8rem,18vh,12rem)]">
      <ReelMark n={reelNo("/app")} act="ledger" />
      <Headline id="app-title" as="h1" size="1" animate="mount" className="mt-6 max-w-5xl" inscription={app.inscription} voice={app.voice} />
      <p className="t-story mt-8 max-w-2xl text-lede text-sand">{app.intro}</p>
      <div className="mt-10 max-w-2xl border-t border-line pt-6">
        <p className="label text-gold">{app.status}</p>
        <p className="t-ui mt-3 text-sm leading-relaxed text-sand">{app.availability}</p>
        <ul className="t-ui mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-sand" aria-label="What the app will do">
          {app.willDo.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="t-ui mt-4 text-sm text-dust">{app.questions}</p>
      </div>
    </section>
  );
}

/** §1 · Three audiences, one record: an editorial three-column list. */
export function AppPillars() {
  return (
    <PaintedBackdrop slot="app-pillars" aria-labelledby="app-pillars-h" className="gutter relative py-[clamp(6rem,14vh,12rem)]">
      <Label>Who it serves</Label>
      <Headline id="app-pillars-h" className="mt-4" inscription="One record," voice="three audiences." />
      <ol className="mt-14 grid gap-12 border-t border-line pt-10 md:grid-cols-3 md:gap-10">
        {app.pillars.map((p, i) => (
          <Reveal as="li" key={p.n} delay={i * 0.1}>
            <p className="label text-brass"><span className="font-mono text-gold">{p.n}</span> · {p.who}</p>
            <h3 className="t-voice mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight text-bone">{p.title}</h3>
            <p className="t-story mt-4 text-sand">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </PaintedBackdrop>
  );
}

/** §2 · The signature: the phone with three tabs. */
export function AppPhone() {
  return (
    <section aria-labelledby="app-phone-h" className="tone-dark gutter relative bg-night py-[clamp(6rem,14vh,12rem)]">
      <Label>Inside the app</Label>
      <Headline id="app-phone-h" className="mt-4" inscription="Every ride," voice="on the record." />
      <div className="mt-14">
        <PhoneShowcase />
      </div>
    </section>
  );
}
