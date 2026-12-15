/** What a browser reports about the connection. Only Chromium-based browsers expose it; elsewhere there is simply no signal. */
type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * True when the visitor turned on Data Saver or is on a 2G link. For them the heavy extras hold back: the autoplaying films
 * stay on their poster, the 3D stage uses its light model and nothing is fetched ahead of need. The page itself is unchanged.
 */
export function isSaveData(connection: Connection | undefined): boolean {
  return connection?.saveData === true || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g";
}

/**
 * Lite mode (13 Dec 2026, owner: make the site faster on Android phones). True for Data Saver and 2G as above, and also for a
 * 3G-class link or a phone with 2 GB of memory or less. Chrome on Android reports both (`navigator.connection.effectiveType`,
 * `navigator.deviceMemory`); Safari and Firefox report neither, so for them this is always false and nothing changes.
 * Lite visitors skip the opening loader and film (the page shows as soon as it draws), and the heavy extras hold back.
 */
export function isLiteDevice(connection: Connection | undefined, deviceMemory: number | undefined): boolean {
  return isSaveData(connection) || connection?.effectiveType === "3g" || (typeof deviceMemory === "number" && deviceMemory > 0 && deviceMemory <= 2);
}

/**
 * The same rule as {@link isLiteDevice}, as an inline-script expression for the <head> boot scripts (lib/opening). Tolerates a
 * missing navigator. Keep the two in step: tests/lite-mode.test.mjs runs both on the same inputs.
 */
export const liteTest =
  `(function(n){var c=(n&&n.connection)||{},m=n&&n.deviceMemory;return c.saveData===true||/^(slow-2g|2g|3g)$/.test(c.effectiveType||"")||(typeof m==="number"&&m>0&&m<=2)})(typeof navigator!=="undefined"?navigator:null)`;

/**
 * Browser-side reading: true in lite mode (see {@link isLiteDevice}); false while rendering on the server. The boot script also
 * marks <html data-lite="1"> so CSS can hold back too.
 */
export function saveDataMode(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { connection?: Connection; deviceMemory?: number };
  return isLiteDevice(nav.connection, nav.deviceMemory);
}
