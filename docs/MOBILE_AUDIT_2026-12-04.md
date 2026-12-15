# Phone audit and speed pass, 4 Dec 2026 (change 24)

Owner's request: the site must load and run fast on phones, Android and iOS, and phone bugs must be fixed. Decision: keep the look,
lighten what phones download; desktop is unchanged.

## How it was measured
- `scripts/measure-mobile.mjs`: each page as a first visit on a Pixel 7 profile in Chromium, with **applied** throttling over the
  DevTools protocol: 1.6 Mbit/s down, 150 ms round trip (Lighthouse's "slow 4G"), CPU 4× slower. Recorded before any scroll.
  One run per page before and after, same machine, back to back. Raw data: `docs/perf/mobile-before-2026-12-04.json`,
  `docs/perf/mobile-after-2026-12-04.json`.
- `scripts/mobile-matrix.mjs`: every public route (39 + a passport page) at six sizes: 320 (small Android), 375 (iPhone SE),
  390 (iPhone 14), 412 (Pixel 7), 430 (iPhone 14 Pro Max), 768 (iPad Mini).
- **Limits.** Lab numbers from a container with no GPU; compare before with after, do not read them as field data. Only Chromium is
  installed here, so the iPhone rows use the iPhone's screen, touch and user agent in Chromium: they catch layout bugs, not Safari
  engine bugs. A check on one real iPhone and one real Android phone is still needed (list at the end).

## Speed: before → after (first visit, slow 4G, slow CPU)

"Main picture" is the browser's Largest Contentful Paint: when the biggest thing on the first screen has appeared.

| Page | Main picture | Downloaded before scrolling | Pictures | Script | Requests |
| --- | --- | --- | --- | --- | --- |
| `/` | 6.9 s → **5.8 s** | 3.07 → **2.68 MB** | 888 → 485 KB | 421 → 425 KB | 56 → 57 |
| `/parents` | 4.8 s → **2.5 s** | 2.31 → **1.24 MB** | 1564 → 462 KB | 393 → 400 KB | 50 → 52 |
| `/contact` | 5.2 s → **2.3 s** | 1.53 → **1.03 MB** | 776 → 253 KB | 383 → 390 KB | 46 → 48 |
| `/curriculum` | 7.2 s → **2.9 s** | 1.44 → **1.06 MB** | 669 → 267 KB | 393 → 400 KB | 47 → 49 |
| `/cadets` | 10.2 s → **5.2 s** | 3.00 → **1.23 MB** | 2261 → 446 KB | 392 → 397 KB | 54 → 53 |
| `/vote` | 4.6 s → **3.3 s** | 1.44 → **1.05 MB** | 709 → 307 KB | 364 → 371 KB | 44 → 46 |
| `/p/BSAH-DEMO-26-AAAA` | 2.0 s → **2.0 s** | 2.08 → **0.98 MB** | 632 → 230 KB | 988 → 365 KB | 97 → 48 |
| `/legend` | 2.2 s → **2.3 s** | 1.88 → **1.50 MB** | 1001 → 599 KB | 387 → 394 KB | 52 → 54 |
| `/journal` | 2.2 s → **2.2 s** | 1.50 → **1.11 MB** | 662 → 260 KB | 362 → 369 KB | 45 → 47 |
| `/anatomy` | 2.6 s → **2.2 s** | 1.88 → **1.47 MB** | 999 → 575 KB | 386 → 394 KB | 49 → 51 |
| `/history/marwar` | 2.1 s → **2.2 s** | 1.43 → **1.04 MB** | 675 → 272 KB | 371 → 378 KB | 46 → 48 |
| `/why` | 7.0 s → **4.6 s** | 1.43 → **0.98 MB** | 675 → 209 KB | 378 → 385 KB | 44 → 46 |
| `/schools` | 8.9 s → **4.5 s** | 1.65 → **1.26 MB** | 588 → 185 KB | 674 → 678 KB | 47 → 48 |

Layout shift is 0 on every page, before and after.

## What was slowing phones down, and what changed

1. **The loader's own pictures competed with each page's main picture.** On every first visit the loader fetched six paintings
   (385 KB, the first at high priority) and a 164 KB animated mask, on the same slow line as the page's script, fonts and hero.
   Below 768 px it now uses a 300 px mask (58 KB) and 360 px paintings (89 KB for the six), none at high priority
   (`lib/opening/config.ts`, `RunningHorse.tsx`, `lib/opening/boot.ts`). The loader looks the same: on a phone the horse is about
   150 px wide. It now leaves about a second sooner (/why 6.5 → 5.0 s, /vote 6.1 → 5.6 s).
2. **Phones downloaded 2048 px stills.** `FilmImage` served the same file to every screen. 109 stills now have a 960 px phone copy
   (`public/media/sm/`, 18% of the bytes: 20.7 MB → 3.8 MB for the set), offered below 768 px (`phoneTwin`,
   `scripts/make-still-phone.mjs`). Picture bytes before scrolling fell by half to four fifths on picture-heavy pages.
3. **/cadets loaded four below-the-fold pictures ahead of its hero** (they were marked `priority`); its hero now loads first.
   /vote's hero is now `priority` too.
4. **GSAP's parallax arrived before the page was usable on every page.** It now loads after hydration (`SiteParallaxLazy.tsx`).
5. **The footer prefetched every chapter.** On a short page such as a passport page that was 30 extra scripts (988 KB of script in
   total); the footer links no longer prefetch (a link still prefetches on touch). /p script: 988 → 365 KB.

## Layout and touch: six sizes × 40 pages
- **Clean:** no sideways scroll, no broken pictures, no page errors, no form field under 16 px (so iPhones do not zoom on focus),
  no film without `playsinline`, no heading under the fixed header, on any size.
- **Fixed, touch targets:** the footer's chapter links, e-mail links and legal links were 18 px high on every page; on touch screens
  they are now about 43 to 50 px. Standalone label links (15 to 21 px) and the /anatomy points and /statue chapter dots keep
  their look but have a larger hit area.
- Not bugs (checked): the "clipped text" hits were screen-reader-only headings; the /stride points already had a larger hit area.

## Not done in this pass (candidates, in order of expected gain)
1. **The loader still covers the page until the script has arrived** (about 5 s on slow 4G; the page itself has painted at 2.2 s
   underneath). Showing the page as soon as it paints on slow connections, with the loader only on fast ones, would be the single
   biggest remaining gain. It changes the opening the owner approved, so it needs his decision.
2. **Home page:** the opening film is 1.4 MB on a phone and starts by itself on a first visit. A shorter or lower-bitrate phone cut
   would bring the home page's first screen forward.
3. **Fonts: 302 KB on every page**, six files preloaded. One (Plus Jakarta Sans italic, 30 KB) is used on one page only.
4. **/schools: 678 KB of script** (the 3D campus and the map). Mounting the 3D only when it is tapped on phones would halve it.
5. A "lite" mode for weak phones (little memory, Data Saver): posters instead of 3D, simple fades instead of WebGL transitions.
6. Idle work: canvases (button light, WebGL) that keep drawing off screen. Not measured as a problem here (blocking time is
   70 to 360 ms), so left alone.

## What to check on real phones
On one iPhone (Safari) and one Android phone (Chrome), on mobile data, not Wi-Fi:
1. Open the home page fresh: the loader, then the film; the page scrolls smoothly afterwards.
2. /vote: fill and send a vote; the keyboard must not zoom the page.
3. /legend and /journal: films play inside the page (not full screen on their own) and the Sound buttons work.
4. /anatomy and /stride: tap the numbered points; play/pause and full screen.
5. /schools: the map and the 3D campus respond to touch without freezing.
6. The footer: every link is easy to tap with a thumb.
7. Scan a printed passport QR: the page opens within about two seconds.

## Addendum, 13 Dec 2026: lite mode and the cowboy film
Candidate 1 (the loader covering the page) is now done for slow and weak phones, by the owner's decision of 13 Dec 2026.
- **Lite mode:** Data Saver, 2G or 3G, or 2 GB of memory or less.
  - It skips the loader and the intro film.
  - It also covers candidate 5 for those phones: posters instead of films, the still medal instead of WebGL, no button light.
- **Measured** on the same profile as above, as the time the page is visible, before → lite:
  - `/` 4.7 → 2.1 s
  - `/parents` 5.0 → 2.2 s
  - `/contact` 4.9 → 2.2 s
  - `/schools` 4.8 → 2.1 s
  - `/tournaments` 5.8 → 2.2 s, with script 954 → 685 KB and blocking time 2.8 → 0.29 s
- **Cowboy film:** the Command's guide film has a 1.2 MB phone copy (the full one is 5.7 MB), fetched on the first touch.
- **Still open:**
  - Candidate 2: a lighter phone cut of the opening film for fast phones.
  - Candidate 3: fonts.
  - Candidate 4 no longer applies: the 3D campus is off /schools.
- **Real-device check to add:** on an Android phone with Data Saver on, the home page appears at once, with no running horse and no film.
