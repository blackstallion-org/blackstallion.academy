import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { paintedFor, type PaintedId, type Scrim } from "@/lib/content/backdrops";
import { cn } from "@/lib/utils";

type Props<T extends ElementType> = {
  /** The slot in lib/content/backdrops.ts `painted` (none: always the plain section, for shared components). */
  slot?: PaintedId;
  /** The element the section already renders ("section" by default; "li" for a timeline beat). */
  as?: T;
  /** Stretch the painting to the full viewport width when the element sits inside a padded (gutter) container. */
  bleed?: boolean;
  /** Classes the section always has. */
  className?: string;
  /** Classes the section has only while it is NOT painted (its paper or umber ground, a tone-dark switch). */
  plainClassName?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

const SCRIM: Record<Scrim, string> = {
  left: "painted-scrim-left",
  right: "painted-scrim-right",
  center: "painted-scrim-center",
  full: "painted-scrim-full",
};

/**
 * A dark oil painting behind a text-only story section (owner, 1 Dec 2026: "a background image, something like this", after their
 * mock-ups of the Sovereign Creed and "Why we exist"). No hooks or state: it renders on the server, and inside the client sections that import it.
 *
 * Until the slot's painting is delivered (lib/content/backdrops.ts `ready`) it renders exactly the element the section had, so a
 * section changes only when its own picture arrives and no picture repeats. Once painted: photo tokens (.tone-photo) for light ink,
 * an `aria-hidden` layer holding the painting (AVIF, WebP fallback; lazy, low priority) over a warm-black ground, and a scrim that
 * keeps the text at AA (globals.css `.painted-scrim-*`). `overflow: clip` rather than hidden, so sticky children keep working.
 * Sticky slots pin the painting while a long section scrolls over it; reduced motion turns that off.
 */
export function PaintedBackdrop<T extends ElementType = "section">({ slot, as, bleed, className, plainClassName, children, ...rest }: Props<T>) {
  const Tag = (as ?? "section") as ElementType<{ className?: string; children?: ReactNode; [prop: string]: unknown }>;
  const art = slot ? paintedFor(slot) : null;
  if (!art) {
    return (
      <Tag className={cn(className, plainClassName)} {...rest}>
        {children}
      </Tag>
    );
  }
  return (
    <Tag className={cn(className, "painted tone-photo relative isolate", bleed ? "overflow-y-clip overflow-x-visible" : "overflow-clip")} data-painted={slot} {...rest}>
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-y-0 -z-10 bg-night", bleed ? "left-1/2 w-screen -translate-x-1/2" : "inset-x-0")}
      >
        <div className={cn("relative h-full w-full", art.sticky && "md:sticky md:top-0 md:h-[100svh] motion-reduce:md:static motion-reduce:md:h-full")}>
          <picture>
            <source srcSet={art.avif} type="image/avif" />
            <img
              src={art.webp}
              alt=""
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: art.focus }}
            />
          </picture>
          <div className={cn("absolute inset-0", SCRIM[art.scrim])} />
        </div>
      </div>
      {children}
    </Tag>
  );
}
