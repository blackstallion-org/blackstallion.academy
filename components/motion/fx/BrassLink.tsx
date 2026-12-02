"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { BrassBorder } from "./BrassBorder";

/**
 * A BrassBorder button that is a Next link. `next/link` is a plain function in a server module and cannot be passed down as the
 * `as` prop from one, so server components (the `Cta` in components/film/Marks.tsx) use this client wrapper instead.
 */
export function BrassLink({ href, children, ...rest }: { href: string } & Omit<ComponentProps<typeof BrassBorder>, "as" | "href">) {
  return (
    <BrassBorder as={Link} href={href} {...rest}>
      {children}
    </BrassBorder>
  );
}
