/**
 * Sovereign Passport tokens (founder's engineering directive, 30 Nov 2026). The printed passport carries a token and a QR code for
 * https://blackstallion.academy/p/<TOKEN>.
 *
 * Cadet tokens are `BSAH-<CITY>-<YY>-XXXXXX` and school demonstration specimens are `BSAH-DEMO-<YY>-XXXX`. The suffix is drawn from
 * an unambiguous set: no 0, O, 1, I or L. The founder's written set lists an L by mistake while saying L is excluded, so the set here
 * has 31 characters. The same set is used by scripts/lib/passport-tokens.mjs and the database check constraint
 * (supabase/live/migrations/20261130002000_passport_tokens.sql).
 */
export const TOKEN_CHARSET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

const SET = `[${TOKEN_CHARSET}]`;
export const TOKEN_PATTERN = new RegExp(`^BSAH-(DEMO-\\d{2}-${SET}{4}|[A-Z]{3}-\\d{2}-${SET}{6})$`);

/** Upper-cases and trims what a person typed or a scanner passed; returns null when it is not a passport token. */
export function normalizeToken(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null; // a malformed escape such as "%E0" is simply not a token (review, 30 Nov 2026)
  }
  const code = decoded.trim().toUpperCase();
  return TOKEN_PATTERN.test(code) ? code : null;
}

export const isDemoToken = (code: string) => code.startsWith("BSAH-DEMO-");

export const passportUrl = (code: string, base = "https://blackstallion.academy") => `${base}/p/${code}`;
