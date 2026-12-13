import { crawlerTest } from "./crawler";
import { liteTest } from "@/lib/motion/save-data";
import { LOADER_HORSE, LOADER_IMAGE, LOADER_IMAGE_SM, LOADER_PHONE_QUERY, type LoaderHorse } from "./config";

/** sessionStorage key meaning "this session has already seen the loader (and so the opening)". */
export const LOADER_SESSION_KEY = "bsah-loaded";

/**
 * The script that runs in <head> before first paint (see app/layout.tsx) and decides whether the loader shows.
 *
 *  - Seen the loader this session, reduced motion, or ?noload  ->  <html data-bsah-loaded> : no loader (so no opening either).
 *  - Lite mode (Data Saver, a 2G or 3G link, or 2 GB of memory or less; lib/motion/save-data.ts)  ->  <html data-lite data-bsah-loaded>:
 *    the page shows as soon as it draws instead of waiting behind the loader for its script (owner, 13 Dec 2026).
 *  - Otherwise the loader shows, and its picture (the running-horse WebP, its smaller phone copy below 768 px, or the earlier pixel
 *    horse's script) is requested at once.
 *
 * A pure function so the same text can be tested with a stand-in browser (tests/opening.test.mjs).
 */
export function buildLoaderBootScript({ sessionKey, horse }: { sessionKey: string; horse: LoaderHorse }): string {
  return [
    `try{`,
    `var d=document.documentElement,s=sessionStorage,lite=${liteTest};`,
    `if(lite){d.dataset.lite="1"}`,
    `if(lite||s.getItem("${sessionKey}")||matchMedia("(prefers-reduced-motion: reduce)").matches||location.search.indexOf("noload")!==-1||${crawlerTest}){d.dataset.bsahLoaded="1"}`,
    `else{`,
    `var l=document.createElement("link");l.rel="preload";l.as="${horse === "pixel" ? "script" : "image"}";${horse === "pixel" ? "" : 'l.crossOrigin="anonymous";'}l.href=${horse === "pixel" ? '"/animations/pixel-horse.js"' : `matchMedia("${LOADER_PHONE_QUERY}").matches?"${LOADER_IMAGE_SM}":"${LOADER_IMAGE}"`};document.head.appendChild(l)`,
    `}`,
    `}catch(e){}`,
  ].join("");
}

/** The script for this build, inlined in <head> by app/layout.tsx. */
export const loaderBootScript: string = buildLoaderBootScript({ sessionKey: LOADER_SESSION_KEY, horse: LOADER_HORSE });
