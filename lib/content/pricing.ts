/**
 * Single source of truth for fees (Master Refinement §9.1). Every page, form, receipt and
 * Terminal answer reads from here. Amounts are before GST.
 * 28 Nov 2026 (owner's blueprint): monthly cadet tuition is ₹12,500 + 18% GST (₹14,750), billed in advance at the start of each
 * month; the one-time, mandatory Sovereign Welcome Kit (formerly "onboarding kit") is ₹5,000 + GST (₹5,900). One plan only.
 * STATUS: supplied by the Chairman's directive; mark "pending business confirmation" if terms change.
 */
export const GST_RATE = 0.18;
export const price = { core: 12500, kit: 5000 } as const;

export const inr = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;
export const withGst = (n: number) => Math.round(n * (1 + GST_RATE));

/** What a family pays, GST included: ₹14,750 each month, ₹5,900 for the kit once, ₹20,650 for the first month. */
export const total = {
  monthly: withGst(price.core),
  kit: withGst(price.kit),
  firstMonth: withGst(price.core + price.kit),
} as const;

export const priceLabel = {
  core: `${inr(price.core)} + GST`,
  kit: `${inr(price.kit)} + GST`,
} as const;

/** What the ₹5,000 Sovereign Welcome Kit contains (owner's blueprint, 28 Nov 2026). */
export const welcomeKit = [
  "ASTM/SEI-certified safety helmet",
  "Heeled riding boots",
  "Reinforced riding gloves",
  "Schooling whip",
  "Blazer crest brooch",
  "32-page Sovereign Cadet Passport",
  "64-page Sovereign Cadet Handbook",
] as const;
