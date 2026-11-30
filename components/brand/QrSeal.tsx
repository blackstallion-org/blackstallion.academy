import { encodeQr, qrPath } from "@/lib/qr";
import { cn } from "@/lib/utils";

const ORIGIN = "https://blackstallion.academy";

/**
 * The Passport QR seal: a real, scannable QR code that resolves to the public verification page for
 * a passport code. It encodes only the public code (never names or private records).
 */
export function QrSeal({ code, href, label = "Scan to verify", className, tone = "dark" }: { code?: string; href?: string; label?: string; className?: string; tone?: "dark" | "light" }) {
  // Without a code (a blank passport page), the seal opens the public verification page itself, where a code is typed in.
  const url = href ?? (code ? `${ORIGIN}/verify/${encodeURIComponent(code)}` : `${ORIGIN}/verify`);
  const { d, size } = qrPath(encodeQr(url));
  const fg = tone === "dark" ? "#171513" : "#F3EDE2";
  const bg = tone === "dark" ? "#F3EDE2" : "#171513";
  return (
    <figure className={cn("inline-flex flex-col items-center gap-2", className)}>
      <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full" role="img" aria-label={`QR code linking to ${url}`} shapeRendering="crispEdges">
        <rect width={size} height={size} fill={bg} />
        <path d={d} fill={fg} />
      </svg>
      <figcaption className="font-mono text-[0.6rem] tracking-[0.12em] text-current">
        {code ? `${label} · ${code}` : label}
      </figcaption>
    </figure>
  );
}
