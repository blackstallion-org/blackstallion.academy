import Image from "next/image";
import type { RankId } from "@/lib/content/curriculum";
import { rankMedals } from "@/lib/content/rank-medals";
import { cn } from "@/lib/utils";

/** The rank's medal photograph, or nothing until it has been delivered (lib/content/rank-medals.ts). */
export function RankMedal({ rank, name, className }: { rank: RankId; name: string; className?: string }) {
  const m = rankMedals[rank];
  if (!m.ready) return null;
  return <Image src={m.src} alt={`The ${name} rank medal`} width={240} height={240} sizes="120px" className={cn("h-28 w-28 object-contain", className)} />;
}
