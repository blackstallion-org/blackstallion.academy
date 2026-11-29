/**
 * Single source of truth for fees (Master Refinement §9.1). Every page, form, receipt and
 * Terminal answer reads from here. Amounts are before GST.
 * 16 Nov 2026 (owner): one plan only; the former ₹8,500 plan and the "Sovereign Elite" name are retired.
 * 29 Nov 2026 (founder's launch directive): "Core Cadets" is ₹12,500 + 18% GST a month (₹14,750), collected in advance by the 5th of
 * each month; the mandatory Cadet Welcome Kit is a one-time ₹5,000 + GST (₹5,900), not a tier.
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
