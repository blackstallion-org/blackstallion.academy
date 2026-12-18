"use client";

import { useEffect } from "react";
import { rememberFirstTouch } from "@/components/sections/shared/LeadFormExtras";

/** Site-wide: keeps the landing page's campaign tags for this tab (see rememberFirstTouch). Renders nothing. */
export function FirstTouch() {
  useEffect(() => {
    rememberFirstTouch();
  }, []);
  return null;
}
