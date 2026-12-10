import Link from "next/link";
import { Headline } from "@/components/film/Headline";
import { Label } from "@/components/film/Marks";
import { MotionLab } from "@/components/sections/motion-lab/MotionLab";
import { motionLabCopy as copy } from "@/lib/content/motion-lab";

/**
 * Chapter 09 · Motion Lab, framed as a Coaching & Movement Awareness Lab (owner's Act II directive, 29 Nov 2026). The models track
 * the horse only (YOLOX-Nano + RTMPose-m AP-10K), so the copy says so: the rider's alignment is read by the instructor alongside
 * the video. Everything on the tool itself comes from the camera or the uploaded video.
 */
export default function MotionLabPage() {
  return (
    <main id="main" data-parallax-skip className="gutter relative pb-[clamp(4rem,10vh,8rem)] pt-[clamp(7rem,14vh,9rem)]">
      <header className="mb-[clamp(2rem,5vh,3.5rem)] max-w-3xl">
        <Label>{copy.label}</Label>
        <Headline id="motion-h" as="h1" className="mt-4" inscription={copy.inscription} voice={copy.voice} animate="none" />
        <p className="t-story mt-6 max-w-2xl text-lede text-sand">{copy.lead}</p>
        <p className="t-ui mt-5 max-w-2xl border-l-2 border-gold bg-ember/60 py-2 pl-3 pr-3 text-sm text-bone">
          <strong className="font-semibold">Not a diagnosis.</strong> {copy.note}
        </p>
      </header>

      <MotionLab />

      <section aria-labelledby="bsah-h" className="mt-[clamp(3rem,8vh,6rem)] border-t border-line pt-8">
        <h2 id="bsah-h" className="label text-gold">{copy.uses.title}</h2>
        <p className="t-story mt-3 max-w-3xl text-lede text-sand">{copy.uses.body}</p>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {copy.uses.points.map((p, i) => (
            <li key={p.title} className="border-t border-line pt-4">
              <p className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-voice mt-2 text-[1.45rem] leading-tight text-bone">{p.title}</h3>
              <p className="t-ui mt-2 text-sm leading-relaxed text-sand">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="how-h" className="mt-[clamp(3rem,8vh,6rem)] grid gap-8 border-t border-line pt-8 md:grid-cols-3">
        <div>
          <h2 id="how-h" className="label text-gold">How it works</h2>
          <p className="t-ui mt-3 text-sm leading-relaxed text-sand">A small detector (YOLOX-Nano, trained on everyday photographs) finds animals in each frame and names the species (horse, dog, cat and six others it can only box). A tracker keeps one number per animal. A pose model (RTMPose-m, trained on the AP-10K animal data set) then places 17 points inside the box of a tested species (horse, dog, cat): eyes, nose, neck, root of tail, and for each leg the shoulder or hip, elbow or knee and paw. Both run in your browser with LiteRT.js. The rider is not tracked: the instructor reads the rider.</p>
        </div>
        <div>
          <h2 className="label text-gold">What it can and cannot do</h2>
          <p className="t-ui mt-3 text-sm leading-relaxed text-sand">Gait is read from how each paw moves along the body over about four seconds, so it needs a steady side or three-quarter view. An animal seen head-on, far away, in a crowd, or hidden by a rider or rail will track badly or not at all, and the page says so rather than guessing. Horses can be named walk, trot, canter or gallop; dogs and cats are reported only as stationary or moving. A species the detector confuses (it sees wild dogs from behind as horses) will be named wrongly. The points are generic animal landmarks, not hoof, fetlock and hock markers.</p>
        </div>
        <div>
          <h2 className="label text-gold">Your recordings</h2>
          <p className="t-ui mt-3 text-sm leading-relaxed text-sand">Sessions are kept in this browser. Export them as CSV, JSON or a PDF report, or sign in and save them to your private account space. Only record people and animals you have permission to record. <Link href="/privacy" className="text-gold underline underline-offset-2 hover:text-bone">Privacy notice</Link>.</p>
        </div>
      </section>
    </main>
  );
}
