# Audio sources and licences

Checked 2 November 2026. Each Freesound page was fetched and shows "Creative Commons 0" with a link to
http://creativecommons.org/publicdomain/zero/1.0/ (raw record: `docs/claude-site-brief-2026-11-02/audio-sources/freesound-ledger.json`).
CC0 needs no attribution; authors are credited here anyway. All files below were trimmed, faded and loudness-normalised with ffmpeg
(effects about −20 LUFS, beds about −25 LUFS, music −21.5 LUFS); nothing was time-stretched or re-composed.

## Music (sitewide, loops for the whole visit)

| File | Work | Licence | Credit shown |
| --- | --- | --- | --- |
| `music/open-range.mp3` | "A Melody from the Open Range | Peaceful Cowboy Music for Relaxation", channel *Music of the Valley* | **Not verified.** Supplied by the owner on 3 Nov 2026; neither the video nor the channel publishes a licence or reuse terms | Title and channel in the site footer and on the nav Sound control |

The supplied recording is 61 min 40 s (65 MB). The site plays all of it (loudnorm to about -21.5 LUFS, 2 s fade in, 6 s fade out,
64 kbps stereo, 29.6 MB), streamed by range requests (`preload="metadata"`) and looped. Nothing was time-stretched or re-composed.
The original is kept outside the repo.
Before a public launch the owner should obtain written permission or a licence file from the channel; until then this is a placeholder
in the same sense as the Higgsfield imagery. The previous track, "Windswept" (Kevin MacLeod, CC BY 4.0), was removed on 3 Nov 2026.

## Opening film (home page, first visit of a session): "The Lineage" since 17 Nov 2026

The first-visit intro is "The Lineage" (`public/video/the-lineage*.mp4`, one minute): its music and horse sounds are in the
"Intro film soundtrack" table below. It replaced the 37.5 s film described next as the opening; that film now plays on /about
(owner, 17 Nov 2026), so its score stays in use and is credited in the footer.

### Illustrated film score (the opening film 16 to 17 Nov 2026, on /about since 17 Nov 2026)

Since 16 Nov 2026 the opening film (`public/video/intro-film*.mp4`) carries "Sovereign of the Marwar", an original score the
owner supplied for the site (88.8 s master, kept out of the web build). The film uses its first 37.5 s, faded out over the last
4 s and loudness-normalised to about -16 LUFS, muxed into the video files (scripts/build-intro-film.mjs). Credited in the footer.
The previous opening trailer's track ("Epic Indian Orchestral Fusion", vjgalaxy, Pixabay Content License) was removed with the
trailer the same day.

A third Pixabay-licensed candidate was downloaded and not used: "Indian - Epic Indian" (HitsLab, 540948). "India Epic Cinematic
Music" (414595) became the Marwar Journey film's soundtrack (below).

## The Marwari film (`video/marwari-film-full*.mp4`, on /legend; until 1 Dec 2026 the home hero film `video/hero-rider-lesson*.mp4`)

The owner's edit ("From the beginning of 12 century… the Marwars… known for their… courage and bravery"), committed on 15 Nov 2026 with no
source page, licence file or credit for its picture or its soundtrack. **Not verified**: the owner should confirm the right to
publish the footage and the music (and any credit the providers require) before a public launch. No credit or watermark appears in
the film (frames checked every 1.5 s), so cutting its end card removed no attribution.

16 Nov 2026 (owner): the film's own end card ("BLACK STALLION" on smoke, 58.04 to 61.0 s) and its black tail (to 63.30 s) were cut.
Both files now end on the last frame of the white-horse close-up (frame 1390, 57.958 s): the desktop picture is stream-copied
(no re-encode), the phone cut is re-encoded with x264 from the desktop file (960×480, CRF 23); the sound is faded out over the last
1.4 s (AAC 128/96 kb/s). The removed card carried only the academy's name, which the site now sets as a title over the held frame
(`components/sections/home/HeroFilm.tsx`). Originals are in git history.

1 Dec 2026 (owner): the film moved to /legend and plays whole again: the untrimmed 15 Nov originals (commit 0678965, 63.3 s, end
card and tail included) are `video/marwari-film-full.mp4` and `-mobile.mp4`; the trimmed files were removed. The licence above is
still **not verified**.

## Storm film score (`video/storm-herd*.mp4`, /journal), 2 Dec 2026

An original 16.46 s cue built by `scripts/build-storm-score.py` (numpy + ffmpeg; the WAV is written to `output/`, outside the
web build) and muxed into both cuts (picture stream-copied, AAC 128/96 kb/s, loudnorm about -18 LUFS). It is folded so the loop
has no seam.

| Part | Source | Licence |
| --- | --- | --- |
| Drone (tanpura-style, on D), nagara-style drum pulse, thunder on the four lightning flashes (4.8, 7.4, 11.7, 14.9 s) | Synthesised in the script | Original, owned by BSAH |
| Distant herd | `ambience/cavalry-gallop.mp3` | CC0 1.0 (see below) |
| One neigh (8.1 s), one snort (15.6 s) | `interactions/neigh.mp3`, `interactions/snort.mp3` | Mixkit free licence (as supplied; see below) |

## Marwar Journey film soundtrack (`video/marwar-journey*.mp4`, /legend and /worlds)

| Part | Source | Licence |
| --- | --- | --- |
| Music | "India Epic Cinematic Music" by u_hlhpc1qr1p, https://pixabay.com/music/india-india-epic-cinematic-music-414595/ (downloaded 15 Nov 2026), 0:03 to 0:33 | Pixabay Content License: free for commercial use, no attribution required |
| Gallop bed, neigh | `ambience/cavalry-gallop.mp3`, `interactions/neigh.mp3` (see the tables below) | as listed below |

Mixed with ffmpeg on 15 Nov 2026 (music loudnorm to -18 LUFS, 0.6 s fade in, 2 s fade out; gallop bed at 32 % for 0 to 19.6 s; neigh
at 22.9 s; limiter), AAC 160 kb/s, about -16.6 LUFS, remuxed onto both cuts (picture not re-encoded). It replaces the earlier bed built
on "Open Range", whose licence is unverified.

17 Nov 2026: the film's picture was replaced (desert, palace, BSAH gate; `video/marwar-journey-v2*.mp4`). The same mix was carried over,
trimmed to 28.83 s with a 1.5 s fade out; no new audio source.

1 Dec 2026 (owner, v5: `video/marwar-journey-v5*.mp4`, /legend and /worlds): the picture ends on the Black Stallion gate (cut at
21.8 s with a 0.6 s fade to black; the run into the palace grounds is gone). New music, the opening film's track:

| Part | Source | Licence |
| --- | --- | --- |
| Music | "Desert Rajasthan Folk Music" by alex-morgan, https://pixabay.com/music/folk-desert-rajasthan-folk-music-583283/ (the 0:00 to 1:01 excerpt in `video/audio/`), 0:24 to 0:46 | Pixabay Content License: free for commercial use, no attribution required |
| Gallop bed, neigh | `ambience/cavalry-gallop.mp3` (32 %, 0 to 19.6 s), `interactions/neigh.mp3` (at 20.2 s, as the horse reaches the gate) | as listed below |

Mixed with ffmpeg (music loudnorm -18 LUFS, 0.8 s fade in, 1.8 s fade out, limiter, final loudnorm to -16.1 LUFS, the opening film's
level); both cuts re-encoded from the v4 picture (desktop 1920×1080 CRF 22, phone 1280×720 CRF 25), AAC 160/128 kb/s. "India Epic
Cinematic Music" is no longer used.

## Intro film soundtrack (`video/the-lineage*.mp4`, /film)

| Part | Source | Licence |
| --- | --- | --- |
| Music | "Desert Rajasthan Folk Music" by alex-morgan, https://pixabay.com/music/folk-desert-rajasthan-folk-music-583283/ (downloaded 17 Nov 2026), 0:00 to 1:00 | Pixabay Content License: free for commercial use, no attribution required |
| Horse sounds | `interactions/walk.mp3`, `ambience/cavalry-gallop.mp3`, `interactions/horse-call.mp3`, `interactions/snort.mp3` | as listed below |

Mixed with ffmpeg on 17 Nov 2026 (`video/scripts/mix-audio.sh`: score loudnorm, 4.5 s fade out; walk at 4.7 s; gallop at 16.3 s and
24.3 s; horse call at 16.9 s; snorts at 31.6 s and 50.2 s; limiter), about -14.6 LUFS. The 61 s score excerpt is kept in `video/audio/`.

## Horse palette (seven sounds, `interactions/`)

| File | Role | Source | Licence |
| --- | --- | --- | --- |
| `neigh.mp3` | call | Mixkit "Scared horse neighing" (supplied by the owner, 19 Oct 2026) | Mixkit free licence (as supplied; see README) |
| `horse-call.mp3` | call | "081739_horse" (freesound_community, supplied by the owner) | Pixabay content licence (as supplied) |
| `snort.mp3` | breath | Mixkit "Horse stallion snore" (supplied by the owner), trimmed to one 0.9 s snort on 14 Nov 2026; it also plays for every breath cue | Mixkit free licence (as supplied) |
| ~~`breath.mp3`~~ | retired 14 Nov 2026 | "Horse Breathing.wav", metaepitome (its four bursts read as a cough) | CC0 1.0 |
| `gallop.mp3` | hoofbeats | "horses galloping sound effect 359255" (pwlpl, supplied by the owner) | Pixabay content licence (as supplied) |
| `walk.mp3` | hoofbeats | "Horse Clip Clopping Downhill (stereo)", swiftoid, https://freesound.org/people/swiftoid/sounds/182504/ | CC0 1.0 |
| `saddle.mp3` | interaction | "R12-63-Sitting Down on Horse Saddle.wav", craigsmith, https://freesound.org/people/craigsmith/sounds/481831/ | CC0 1.0 |
| `snorting-short.mp3` | background (every 60 s) | "Horse Snorting.mp3", supplied by the owner on 14 Nov 2026 (11.3 s) | **Not verified.** Supplied file, no source page or licence given; the owner should confirm the source and licence before a public launch. Loudness-normalised to about -18 LUFS with short fades; otherwise untouched |
| `snorting-long.mp3` | background (every 60 s) | "horse sound snorting.mp3", supplied by the owner on 14 Nov 2026 (31.8 s) | **Not verified.** As above |

`leather.wav`, `tack.wav` (synthetic UI accents) and `../bsah_keystroke.wav` are original, generated locally.
Retired on 2 Nov 2026 and no longer requested by the site: `chariot.mp3`, `herd.mp3`, `desert-chase.mp3`, `../bsah_ambient_432hz_drone.mp3`.

## Location ambience (`ambience/`, the Fleet worlds)

| File | Built from | Licence |
| --- | --- | --- |
| `cavalry-bed.mp3` | "Looping Gentle Wind Ambience on an Open Desert Plain", dhallcomposer, https://freesound.org/people/dhallcomposer/sounds/697217/ + "War Drum Loop", PearceWilsonKing, https://freesound.org/people/PearceWilsonKing/sounds/274223/ (low-passed, distant) | CC0 1.0 |
| `cavalry-gallop.mp3` | "R14-05-Horses Gallop By.wav", craigsmith, https://freesound.org/people/craigsmith/sounds/479742/ (low-passed, distant) | CC0 1.0 |
| `village-bed.mp3` | "Raigarh Village Early Afternoon" (India), kalhan, https://freesound.org/people/kalhan/sounds/553079/ (100–155 s) | CC0 1.0 |
| `village-herders.mp3` | "Goat Herders whistling, dogs barking", Anzbot, https://freesound.org/people/Anzbot/sounds/562181/ | CC0 1.0 |
| `field-bed.mp3` | "Horse outside eating breathing stomping quiet", TRP, https://freesound.org/people/TRP/sounds/574094/ (5–60 s) | CC0 1.0 |
| `field-crowd.mp3` | "072510_distant_cheer.wav", moxobna, https://freesound.org/people/moxobna/sounds/102108/ | CC0 1.0 |

## Four Worlds soundtrack (6 Nov 2026)

`music/four-worlds.mp3` is the track the owner supplied for the `/worlds` film (original file name `1793984615100_copy_3AAA2FC6-A982-417A-8272-F4FDEE8A00D4.mp3`, 149 s, 226 kbps). Re-encoded for the web: loudness normalised to -18 LUFS, short fade at both ends, 128 kbps, 2.4 MB. It plays on the music bus in place of the open-range recording while `/worlds` is open (`setMusicSource` in `lib/audio/mixer.ts`). The origin and licence of the recording have not been independently verified: the owner should confirm the right to publish it.

## Opening black-horse film (`video/intro-horse*.mp4`, the first 10 s of the intro, 22 Nov 2026)

The 10 s clip of a black Marwari stallion in a dark studio, silent: the film that was chapter 07 of /history/marwar until 17 Nov 2026
(AI-generated, supplied by the owner; labelled "AI-generated film"). Cropped to 1120 x 720 to remove the generator's corner mark
(`ffmpeg -vf crop=1120:720:0:0`), re-encoded H.264 without audio; the phone cut is 840 x 540. It has no soundtrack to credit.

## "Across the sea lanes" film (`video/sea-lanes*.mp4`, /legend, Desert Ancestry scene 02), 2 Dec 2026

An animated antique chart (scripts/sea-lanes/chart.html, rendered to video by scripts/sea-lanes/render.mjs), 24 s, 1600x900 and a 720x900
cut for phones. Its song is "Sovereign of the Marwar", the owner-supplied original score that is also the Illustrated film's (see above),
here 10.0 to 34.0 s of the 37.5 s that survive in `video/intro-film-v2.mp4` (the 88.8 s master is kept outside the repo): a later passage
than the one that film opens on, which ends where the score's own fade begins; 2 s fade in, 3 s fade out, loudness normalised to about
-16 LUFS (measured -15.4 LUFS, peak -2.3 dBFS). The owner asked for a different song in the same family; the track first planned for it,
"India Epic Cinematic Music" (Pixabay 414595, already licensed for the earlier Journey cut), could not be downloaded from the build
environment (pixabay.com is not reachable there). To use another track, re-run render.mjs with `--score <file> --start <seconds>`.
Paper: `public/images/backdrops/map-paper.webp` (generated for the site). Credited in the footer.


## Gallop film (`video/gallop*.mp4`, /legend, Desert Ancestry panel), 2 Dec 2026

The owner's clip, supplied on 2 Dec 2026 (15 s, 1280x720, H.264 with AAC sound): a black horse in harness galloping through a ruined, smoking
battlefield, filmed low and close, ending on a close view of its eye. **Source and licence unknown.** The file name looks like a text-to-video
prompt ("It's Monday. No time to trot. We're starting the week at full gallop, FPV-style, straight through ..."), so it is most likely AI-generated, but
which service made it, under what terms, and whether its sound is original or a licensed track are not recorded anywhere we can see. Before a public
launch the owner should confirm where it came from and that it may be published on a commercial site; until then it is a placeholder in the same
sense as the Higgsfield imagery. Re-encoded for the web (1280x720 at 4.2 MB; 854x480 for phones at 2.0 MB), sound normalised from -14.1 to about
-18.1 LUFS (peak -5.2 dBFS), nothing else altered. It is not an Arabian horse and is not in a desert; the page says what it shows. Not credited in the footer
(no author or licence to credit).
