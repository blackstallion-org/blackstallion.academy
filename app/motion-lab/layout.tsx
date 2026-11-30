import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motion Lab",
  description: "A coaching and movement awareness lab: an on-device model maps a horse's posture and stride during training review. A training observation aid, not a diagnosis.",
  alternates: { canonical: "/motion-lab" },
  // An experimental tool: reachable by link, kept out of search until the owner decides otherwise.
  robots: { index: false, follow: false },
};

export default function MotionLabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
