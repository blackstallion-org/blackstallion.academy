# /schools on phones: tap-to-load 3D (proposal, not implemented)

Status: **proposal only.** Nothing on `/schools` was changed. The brief said to stop at a written proposal if the task needs a design change
to an approved page, and this one does, and its premise has also changed since the 4 Dec audit.

## What the page actually loads today (from source; nothing measured)

`docs/MOBILE_AUDIT_2026-12-04.md` item 4 says `/schools` ships 678 KB of script because "the 3D campus and the map" mount at once.
Reading `app/schools/page.tsx` and its imports on `finish/20261209`:

- **The 3D campus is no longer on the page.** The Chapter 13 directive (29 Nov 2026) took `CampusExperience` off it; the page comment says so,
  and nothing under `app/` or `components/` imports `CampusExperience`, `CampusScene`, `India3DMap` or `CitadelScene` except each other.
- **The two heavy client-only layers still reachable are:**
  1. the satellite map (`SatelliteZoneMap`, MapLibre GL JS), loaded with `next/dynamic` and mounted when its frame is within one screen
     (`useNearViewport`), with its chunk prefetched three screens ahead (`"300% 0px"`, `HubMap` in `SchoolScenes.tsx`);
  2. the sealed envelope in `SealedInvitation`: `ModelPlate` (react-three-fiber and three.js, plus `public/models/sealed-envelope.glb`,
     846,492 bytes), also `next/dynamic`, mounted at `"200% 0px"`, with the drawn `FlatEnvelope` as its fallback.
- Both are already lazy by scroll position. So the 678 KB figure was probably taken after scrolling the whole page (or the audit named the
  3D piece loosely). **Not verified**: it needs the chunk list from a build and a phone-sized run.

## What "mount the 3D only when tapped on phones" would change

On a coarse-pointer, phone-sized screen the envelope would show its poster (the existing `FlatEnvelope`) with a visible control such as
"View the envelope in 3D"; the three.js layer and the 846 KB model would load only after the tap. The map is untouched and keeps working.

That adds a visible control to an approved page and changes what a phone visitor sees by default, so it is the owner's call. Suggested shape if approved:

1. `ModelPlate` gets an opt-in prop `onDemand` (default off, so `/stpci`, `/about`, `/fleet`, `/tournaments` are unchanged).
2. With `onDemand`, mount waits for a button press when `matchMedia("(pointer: coarse)")` and `(max-width: 767px)` both match; desktop and
   tablets keep today's near-viewport behaviour. The button is a real `<button>` (48 px target, visible focus, text label, not colour alone),
   placed over the fallback; after the tap it is removed and focus moves to the frame.
3. Reduced data (`navigator.connection.saveData`) is treated like a phone.
4. Tests (source level, repo style): the prop exists and defaults to off; `SealedInvitation` is the only caller that turns it on; the
   button is a `<button type="button">` with an accessible name; the canvas import stays behind `next/dynamic`.

## A smaller option that needs no design decision

Keep today's look and only change when the map's chunk is fetched on phones: on a coarse pointer use the nearer margin for the map
prefetch (`"100% 0px"` instead of `"300% 0px"`). It saves nothing for a visitor who scrolls to the map, and it could make the map appear later;
measure before choosing it.

## To measure before deciding (not done here)

Script bytes on `/schools` at load and after a full scroll, phone profile; whether the MapLibre and three.js chunks are what make up the 678 KB;
time to interactive with and without the tap gate. Not claimed: any speed gain.
