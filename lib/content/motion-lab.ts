/**
 * Motion Lab framing (owner's Act II directive, 29 Nov 2026: "Coaching & Movement Awareness Lab — Read in motion."). The owner's
 * copy is kept, made accurate to the tool: the models track the horse (posture and stride landmarks, gait, cadence), not the
 * rider, so rider alignment, slump and grip are named as what the instructor coaches alongside the video review. Agreed with
 * the owner's developer on 29 Nov; the owner's wording said the model maps the rider too.
 */
export const motionLabCopy = {
  label: "Coaching & movement awareness lab",
  inscription: "Read",
  voice: "in motion.",
  lead: "Point a camera at a training session or upload a short riding clip. Our on-device movement awareness model maps the horse's posture and stride landmarks in real time—helping cadets and instructors observe balance and stride cadence during video review, while the instructor reads the rider's alignment alongside it. Everything runs locally on your device; nothing is uploaded unless you choose to save a session.",
  note: "Gait and posture angle readouts are training observation aids for coaching awareness only, not a veterinary or medical diagnosis.",
  uses: {
    title: "How BSAH uses Motion Lab",
    body: "Built to pair visual feedback with live instructor coaching. The lab shows the horse's rhythm and stride; the instructor, watching the same replay, helps a cadet spot a forward slump, uneven shoulder, or tense grip and correct it calmly.",
    points: [
      { title: "Check rider & stride rhythm", body: "Watch the horse's cadence and balance frame by frame during training and video review, while the instructor checks the rider's posture and alignment against it." },
      { title: "Build self-correction habits", body: "Pair the replay with instructor coaching, so a cadet learns to see a forward slump or tense grip in their own riding and correct it calmly." },
      { title: "Keep expectations clear", body: "Motion Lab is a training observation aid: it does not diagnose lameness, injury or health, in horse or rider." },
    ],
  },
} as const;
