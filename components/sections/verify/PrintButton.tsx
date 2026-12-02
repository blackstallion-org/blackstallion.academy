"use client";

import { BrassBorder } from "@/components/motion/fx/BrassBorder";

/** Prints the current page with the print stylesheet (diploma / MOU). */
export function PrintButton({ label = "Print diploma" }: { label?: string }) {
  return (
    <BrassBorder type="button" onClick={() => window.print()} light="--color-night" className="no-print border-transparent bg-gold px-6 py-4 text-night hover:bg-bone hover:text-night">
      {label}
    </BrassBorder>
  );
}
