/**
 * Media manifest. Every image on the site is referenced by key.
 *
 * All files are AI placeholders (Higgsfield Cinema Studio Image 2.5, Oct 2026) until the
 * commissioned shoot replaces them one-for-one (Blueprint Part 8 and 11.4).
 * Local files live in public/media (fetch with `sh scripts/fetch-media.sh` on the Mac and set
 * NEXT_PUBLIC_LOCAL_MEDIA=1). Until then the browser loads the Higgsfield CDN copy (`remote`).
 * `focus` is the CSS object-position that keeps the subject in frame on narrow screens.
 */

import { asset, MEDIA_REMOTE } from "./asset";
import { PHONE_STILLS } from "./media-phone";

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3KHOl32PLtCsaNMEkJTP0HHT06X/";

type Media = { file: string; remote: string | null; alt: string; focus?: string };

const m = (file: string, id: string | null, alt: string, focus?: string): Media => ({
  file: `/media/${file}`,
  remote: id ? `${CDN}${id}` : null,
  alt,
  focus,
});

export const media = {
  /* ---------------------------------------------------- first set (9 Oct 2026) */
  heroDust: m("hero-dust.png", "hf_20261009_002316_a9ac0234-9080-4a64-8d92-cf0705055f6b.png", "A Marwari stallion emerging from a towering cloud of golden dust", "62% 45%"),
  rearing: m("rearing.png", "hf_20261009_002317_1504aa62-05a7-47df-9bf5-fbb2b0c78ecc.png", "A Marwari stallion rearing against a molten gold sky"),
  // 17 Nov 2026 (owner: "add this at" the home ledger band): a painting of a rider resting his face against his horse's neck, a hill fort
  // glowing behind them. Replaces `gallop` (the sunset herd, file kept) in LedgerAscent.
  ledgerBond: m("ledger-bond.png", null, "A painting: a Rajput rider in an orange turban rests his face against his horse's neck, a hill fort glowing on a ridge behind them", "50% 38%"),
  gallop: m("gallop.png", "hf_20261009_002435_48940254-f4cb-49fe-9236-d84b15570955.png", "A Marwari stallion at full gallop across desert sand"),
  eye: m("eye.png", "hf_20261009_002317_26761800-94f0-40d6-a6b2-a35941ddc7e0.png", "Close-up of a Marwari's eye and inward-curving ear"),
  riderLance: m("rider-lance.png", "hf_20261009_002435_480a7609-4bd8-46c6-83b4-8c740f8aaf4b.png", "A young rider lowering a tent-pegging lance at a gallop at dusk"),
  duneSilhouette: m("dune-silhouette.png", "hf_20261009_002317_0f749476-7e8d-47bf-b57a-9adcb7b21741.png", "A lone Marwari silhouetted on a dune at dusk"),
  bgFort: m("bg-fort.png", "hf_20261009_002435_531c9a37-9fa8-4152-ad47-e0d3d35105a4.png", "Ruins of a sandstone Rajput fort above the Thar at dusk"),
  bgArena: m("bg-arena.png", "hf_20261009_002435_e0aa5fef-e93d-4950-a155-e4c8a2883ae4.png", "An empty riding arena at dusk with tent-pegging pegs and a lance"),
  /* 2 Nov 2026 (R27): the European barn of non-Marwari horses was replaced by a Rajasthan stable row. */
  bgStable: m("stable-rajasthan.png", "hf_20261101_232018_8fe17b4f-b3cb-49a0-a0fa-4cd2bc445a25.png", "Black, bay and grey Marwari horses look out over the half-doors of a red sandstone stable row at dusk, lanterns lit", "35% 45%"),
  // 16 Nov 2026 image-only replacement (output/imagegen/school-campus-v2, indian-horsemanship): local files only, no CDN copy.
  bgPavilion: m("bg-pavilion.png", null, "Families watch a riding lesson from a shaded pavilion beside a school arena", "40% 55%"),
  bgPassport: m("bg-passport.png", "hf_20261009_002640_5e132524-4ec5-4185-8dc4-76b49caab8e4.png", "A leather passport and a brass seal on dark wood"),
  bgCharge: m("bg-charge.png", null, "At the gallop a cadet lowers the lance to the peg, schoolchildren watching from a covered stand behind", "55% 12%"),
  dustPlume: m("dust-plume.png", "hf_20261009_002905_56886768-0acc-459c-ae40-a8356254a871.png", ""),
  dustWall: m("dust-wall.png", "hf_20261009_002905_226a4699-2319-45c7-ac8d-3d48708a5a42.png", ""),

  /* Neutrality pass 11 Oct 2026: legendCavalry, legendChetak and legendBahadur were regenerated as banner-free, non-sectarian imagery (Directive §2). Keys kept to avoid churn. */
  /* ---------------------------------------------------- second set (Blueprint 8.2) */
  legendSand: m("legend-sand.png", "hf_20261009_133620_b9556c78-8c2d-482f-97cc-c5dc976e7787.png", "A Marwari's hooves lifting out of deep desert sand"),
  /* 2 Nov 2026 (R04): the backlit ears seen from behind were replaced by a three-quarter head with the tips touching. */
  legendEars: m("legend-ears-2026-11.png", "hf_20261101_232018_0e267353-3d97-45ad-8feb-635e2f5b34c8.png", "A black Marwari stallion's head in three-quarter view at golden hour, its lyre-shaped ears curving inward until the tips touch", "70% 40%"),
  legendGrey: m("legend-grey.png", "hf_20261009_134207_2579fc71-30ad-44d5-9a75-48d29801a99c.png", "A dappled grey Marwari stallion with a silver bridle by lantern light"),
  legendBlack: m("legend-black.png", "hf_20261009_134210_875318e8-ba4f-4012-86bd-3a472486c8a1.png", "A black Marwari stallion traced by a thin line of gold light"),
  legendCavalry: m("legend-cavalry.png", "hf_20261011_125701_03894133-4ebe-4853-bbf3-fb8b894c5b42.png", "Marwari horsemen as dark silhouettes riding through a plume of golden desert dust"),
  legendChetak: m("legend-chetak.png", "hf_20261011_123831_2b8dbd56-ff58-4874-94f2-9f3582efc329.png", "Weathered leather tack and oxidized bronze stirrups on dark stone, wind-blown sand"),
  legendBahadur: m("legend-bahadur.png", "hf_20261011_125701_e77bf110-1d6e-4276-b777-a60ccce661b9.png", "A lone Marwari stallion silhouetted on a desert dune ridge at sunset"),
  /* Lore reel (11 Oct 2026): original studio portraits; replace with commissioned photography. */
  journalKala: m("journal-kala.png", null, "A black Marwari stallion looks out over a weathered stable half-door, its ears curving inward", "50% 40%"),
  kalaPortrait: m("lore-kala.png", "hf_20261011_142335_cc424b5d-501a-4bc6-9af2-edce6dba169a.png", "Black-and-white portrait of a black Marwari stallion with lyre-shaped ears and a white blaze", "60% 35%"),
  nukraPortrait: m("lore-nukra.png", "hf_20261011_142423_18de8c55-e9b9-4415-970e-a1d04f0176ce.png", "A pure white Marwari horse in a dark stone courtyard at dusk", "40% 40%"),
  legendNachni: m("legend-nachni.png", "hf_20261009_133621_81837c50-d744-4170-a4c4-28e23c303420.png", "A Marwari dancing at a night wedding procession in Rajasthan"),
  legendFall: m("legend-fall.png", "hf_20261009_134450_fded19b4-ef5f-47e2-ad72-61dfcc13a8d8.png", "A thin Marwari harnessed to a village cart, 1950s"),
  legendRevival: m("legend-revival.png", "hf_20261009_134452_071b671c-3a71-467c-b01b-41fdd53c797c.png", "A herd of Marwari horses galloping across Rajasthan at golden hour"),
  legendToday: m("legend-today.png", "hf_20261009_134451_6575fc93-f93a-4d03-91fc-2a48c3788c1e.png", "A young cadet touching the curled ear of a Marwari stallion at dawn"),
  /* 17 Nov 2026 (owner): the owner's studio portrait of a black Marwari stallion (1663 x 946) replaces the white-blaze film frame. */
  anatomyProfile: m("anatomy-black-stallion.webp", null, "A black Marwari stallion with a small white star and inward-curving ears stands in side profile in a dark brown studio", "45% 50%"),
  scienceRider: m("science-rider.png", "hf_20261009_134843_2997d278-9f94-43e0-854d-6c3eb7a2a9dc.png", "A young rider at sitting trot with an upright, stacked spine"),
  whyCrisis: m("why-crisis.png", "hf_20261009_134843_16f45299-ccbc-40e7-96ca-4e98043950f5.png", "A boy hunched over a glowing phone in a dark room"),
  whyCure: m("why-cure.png", "hf_20261009_134844_7b2cb2d5-6500-480c-adde-9f8228400906.png", "A boy in cadet uniform sitting tall on a Marwari at golden hour", "32% 50%"),
  currLedger: m("curr-ledger.png", "hf_20261009_134844_7b97867f-70f4-4951-ab67-431ea34426e0.png", "An open leather ledger with brass seals and a dip pen"),
  currGroundcare: m("curr-groundcare.png", "hf_20261009_135529_e66154c5-95fe-4ef1-a9a1-3151e8922bfb.png", "A cadet picking a horse's hoof in a sunlit stable"),
  // 2 Dec 2026 (owner's picture, pasted into the chat): four cadets in navy jackets and helmets ride abreast across sand at sunset.
  currFormation: m("curr-formation-v2.webp", null, "Four cadets in navy jackets and riding helmets ride bay and black horses abreast across an arena at sunset, dust rising behind them", "50% 50%"),
  currArchery: m("curr-archery.png", "hf_20261009_135529_82e3b89c-dc84-460f-8a19-492bdde28650.png", "A girl cadet drawing a bow at the canter"),
  currBarrel: m("curr-barrel.png", "hf_20261009_135529_999194db-d45f-44f3-92b9-14705f8a541b.png", "A rider turning tightly around a barrel in spraying sand"),
  currTentpeg: m("curr-tentpeg.png", "hf_20261009_135919_5cdba949-174d-44b4-a0e3-8711c8804e35.png", "A lance tip piercing a wooden peg at full gallop"),
  currBatch: m("curr-batch.png", "hf_20261009_135918_ea6a7908-2bc9-4820-b462-887cf11ddfc2.png", "A batch of cadets standing with their horses at dusk"),
  // 2 Dec 2026 (owner's studio portrait, 1536 x 2048): Shoorveer, a bay with a wide white blaze, against a grey studio wall.
  fleetChetak: { file: "/images/fleet/portraits/shoorveer-v2.webp", remote: null, alt: "Shoorveer, a bay Marwari stallion with a wide white blaze and inward-curving ears, in a leather halter against a grey studio wall", focus: "50% 10%" },
  fleetVeer: m("fleet-veer.png", "hf_20261009_135918_2230edd8-75d6-4133-9449-ca7c6e1b1fee.png", "Ranbanka, a chestnut-gold Kathiawari stallion"),
  fleetKesar: m("fleet-kesar.png", "hf_20261009_140621_aeee0f2d-2fd4-4714-867f-a68aaf3e58c1.png", "Kesar, a skewbald Marwari stallion"),
  fleetArbudh: m("fleet-arbudh.png", "hf_20261009_140620_a883058c-4b10-47ea-a035-0d79c6a905fc.png", "Arbudh, a light bay Marwari with four white socks"),
  /* 2 Dec 2026 (owner's four stall-camera pictures): one per feed on /fleet, in the order of `feeds` (lib/content/fleet.ts). They replace
     the single `fleetStallcam` still that was cropped four ways. */
  cctvShoorveer: m("cctv-shoorveer.webp", null, "A night-vision camera view from above of a horse lying down to rest on straw in a whitewashed stall"),
  cctvRanbanka: m("cctv-ranbanka.webp", null, "A night-vision camera view of a rider schooling a horse at a trot in a floodlit sand arena at night"),
  cctvZilzal: m("cctv-zilzal.webp", null, "A night-vision camera view of a pale horse standing on straw in a brick-walled stall beside a feed manger"),
  cctvGajraj: m("cctv-gajraj.webp", null, "A night-vision camera view of a dark horse eating from a rack on the wall of a brick stall"),
  cadetZayd: m("cadet-zayd.png", "hf_20261009_140621_9304b554-87e1-40ee-ba27-2a2c0b351aac.png", "A teenage cadet holding a tent-pegging lance at dusk", "50% 30%"),
  cadetAnanya: m("cadet-ananya.png", "hf_20261009_141028_766382f0-05ba-42d5-957b-b8622aa7aae8.png", "A teenage girl cadet holding a recurve bow", "50% 30%"),
  cadetRohan: m("cadet-rohan.png", "hf_20261009_141028_3f4df039-307f-4ce9-a666-0190a88bd61d.png", "A young cadet cantering a bay Marwari"),
  /* 14 Nov 2026 (owner): the instructor in the ring now wears the academy uniform; the campaign's ring-visit still replaces the old dusk rail. */
  parentsRail: m("parents-rail-uniform.webp", null, "Parents at the arena rail watch their daughter, in the academy's navy riding uniform, ride a black horse while a uniformed instructor walks beside her", "62% 50%"),
  /* 16 Nov 2026 (owner's image): the brass stamp over the academy's leather-bound record; the words baked into the supplied
     picture were removed so the live headline is the only text. */
  verifySeal: m("verify-seal.webp", null, "A brass seal stamp lifts from a leather-bound book embossed with the Black Stallion Academy of Horsemanship crest", "60% 45%"),
  /* 16 Nov 2026 (owner): the vest and chaps are cropped out; the academy does not promise body protectors or chaps. */
  safetyKit: m("safety-helmet-gloves.webp", null, "A riding helmet and leather riding gloves on a wooden bench under a lantern", "40% 60%"),
  // 30 Nov 2026 (Chapter 10 directive §03): the clean saddle-room still-life (no horse) for the stable-care plate; Gemini.
  safetySaddleRoom: m("safety-saddle-room.webp", null, "A tidy saddle room at first light: leather saddles on wall racks, bridles on hooks, folded saddle pads and a wooden tack trunk on a swept stone floor", "45% 55%"),
  /* 29 Nov 2026 (Act II directive): the render of the 32-page Sovereign Cadet Passport, navy leatherette with gold foil
     (public/images/sovereign-passport-book.webp, cropped clear of the generator's corner mark). */
  /* 3 Dec 2026 (owner): the navy Sovereign Cadet Passport that fronts the Welcome Kit on the home page. Flat ivory edge (232 223 205). */
  passportBlue: m("passport-blue.webp", null, "The navy Sovereign Cadet Passport with the gold academy crest and the words Dominus sui, dominus equi", "50% 50%"),
  passportCover: m("passport-cover.webp", null, "The Sovereign Cadet Passport: a navy leather cover stamped in gold foil with the academy crest", "52% 50%"),
  safetyInstructor: m("safety-instructor.png", "hf_20261009_141351_e69b0e16-1d9e-4dd5-85b0-15829cb72991.png", "A former cavalry instructor fastening a cadet's helmet"),
  safetyVet: m("safety-vet.png", "hf_20261009_141351_8460100f-8409-461f-83f6-b3cd555c58f1.png", "A veterinarian examining a Marwari's hoof"),
  schoolAerial: m("school-aerial.png", null, "Aerial view of a school campus with a new riding arena at dusk"),
  /* 17 Nov 2026 (owner): an Indian cadet on a school campus for the home "Campus Partnership" door (output/imagegen/bsah-2026-masters/tournament-04-gallop). */
  // 3 Dec 2026 (owner's picture, pasted into the chat): replaces the white-shirt cadet on the home page's Campus Partnership door.
  schoolPartnership: m("school-partnership-v2.webp", null, "A cadet in a navy jacket, helmet and cream breeches rides a bay horse at a canter across a school arena, a row of uniformed students watching from the rail behind and an official in khaki standing at the edge of the sand", "50% 50%"),
  // 3 Dec 2026 (owner's second picture): replaces `bgCharge` on the home page's circuit band only; /tournaments keeps `bgCharge`.
  homeCircuitCadet: m("bg-charge-v2.webp", null, "A cadet in a navy blazer, tie and helmet rides a bay horse at a canter across a school arena, students and teachers watching from behind the rail and an official in khaki standing beside the track", "50% 80%"),
  schoolArenaNight: m("school-arena-night.png", null, "Three cadets ride at a walk in a floodlit school arena at dusk while an instructor watches from the centre"),
  schoolCircuitHub: m("school-circuit-hub.webp", null, "Aerial view of a school riding arena with a covered spectator stand, a warm-up track and horse trailers"),
  // 2 Dec 2026 (owner's two stall pictures): the six-stall block seen from outside, and one stall inside. They replace `schoolStables`.
  schoolStallsExterior: m("stalls-exterior.webp", null, "Two horses look out of a whitewashed stable block with a corrugated roof and barred stall windows on a school campus, trees behind", "35% 50%"),
  schoolStallsInterior: m("stalls-interior.webp", null, "Inside a whitewashed brick stall a chestnut horse stands on deep straw beside a wall hay rack and a water bucket, under a corrugated roof", "45% 55%"),
  schoolTrainingGround: m("school-training-ground.webp", null, "A cadet rides a bay horse at a walk in a fenced sand arena beside a covered stand", "50% 55%"),
  tournCup: m("tourn-cup.png", "hf_20261009_141653_3ffd5740-6fa9-4d99-890c-edc64312a25c.png", "A silver and brass trophy with crossed lances beside gold medals"),
  /* 2 Nov 2026 (R17, R27): the Western crowd was replaced by Indian parents and schoolchildren at a school tent-pegging fixture. */
  tournCrowd: m("tourn-crowd-india.png", null, "A cadet gallops a bay Marwari toward the peg, lance upright, past a covered stand of watching schoolchildren", "45% 45%"),
  tournPodium: m("tourn-podium.png", null, "Three cadets in riding jackets and helmets receive medals on a low podium in a school arena"),
  journalReins: m("journal-reins.png", "hf_20261009_141653_ed15a453-da1c-4f1a-9507-25f09b028615.png", "Gloved hands holding leather reins lightly"),
  contactGate: m("contact-gate.png", "hf_20261009_142018_b4e92a4f-3602-4c04-85ce-1c80dfda6af5.png", "A studded Rajput fort gate at night between two lanterns"),

  /* 14 Nov 2026: the four peg-run stages are shipped as local WebP (public/media/peg-*.webp, 1920 px), so the WebGL morph between
     them is no longer blocked by the CDN's CORS and the run dissolves smoothly instead of snapping.
     Session 24 Oct 2026: peg-run stages and the academy day. 30 Nov 2026: the four academy-day masters were downloaded from
     the CDN and shipped as WebP + AVIF (public/media/day-*.webp, 2048 px), so no still depends on the provider's CDN any more
     (launch gate G13); the CDN id stays so scripts/fetch-media.sh can re-fetch the master. */
  // 2 Dec 2026 (owner's four pictures, one scene so the WebGL morph between the stages reads as one ride): a cadet in a navy jacket,
  // helmet and white breeches on a black horse, a sand lane at a school under flowering trees. Rider and horse sit near the middle.
  pegApproach: m("peg-approach-v2.webp", null, "A cadet in a navy jacket, helmet and white breeches gallops a black horse down a school's sand lane, the lance held upright and a peg standing in the sand ahead", "47% 55%"),
  pegAlign: m("peg-align-v2.webp", null, "At the gallop the cadet lowers the lance point toward the peg standing in the sand", "47% 55%"),
  pegLift: m("peg-lift-v2.webp", null, "The lance tip lifts the peg at the gallop, sand kicked up behind the black horse's hooves", "47% 55%"),
  pegCarry: m("peg-carry-v2.webp", null, "The cadet carries the lance high at the gallop past a line chalked across the sand", "47% 55%"),
  dayTack: m("day-tack.png", "hf_20261023_203352_a7760386-3847-4ed6-bc9f-3d7efe70d9da.png", "A girl cadet tightens the girth on a bay Marwari at dawn", "55% 40%"),
  dayWalk: m("day-walk.png", "hf_20261023_203351_4fc9f9c0-0a42-440b-aa8b-4af5cc6777cc.png", "Cadets lead their horses along a sandy path to the arena in the early morning"),
  dayBrief: m("day-brief.png", "hf_20261023_203029_e66b7be6-0324-4bc9-b409-5bc170280fea.png", "A former cavalry instructor points down the lane while cadets stand by their horses", "45% 40%"),
  dayGroom: m("day-groom.png", "hf_20261023_203028_bea6d903-f6d7-45e0-82fd-b9a0ca3cf91a.png", "A young cadet brushes the neck of a black Marwari in the stable", "40% 40%"),

  /* Preserved supplemental assets */
  curriculumHeroStatue: {
    file: "/images/curriculum-hero-statue.webp",
    remote: "/images/curriculum-hero-statue.webp",
    alt: "Classical marble and bronze equestrian sculpture of a warrior riding a rearing stallion against deep black",
    focus: "50% 35%",
  },
  /* The black-and-white kneeling photograph was replaced (28 Oct 2026, owner's request) by a Higgsfield still in colour. */
  bondField: m("bond-field-cadet.png", "hf_20261028_165202_785301b3-d007-481f-b45e-41a31582485c.png", "A young cadet and a bay Marwari stallion stand forehead to forehead in an open pasture", "50% 50%"),

  /* ---------------------------------------------------- 28 Oct 2026 (Higgsfield cinematic_studio_2_5, 2K, PHOTO style) */
  covenantStillness: m("covenant-stillness.png", "hf_20261028_165311_3eef4701-086f-447f-90dc-2018d1049416.png", "A young cadet holds an open palm toward a black Marwari stallion's muzzle at dawn, the horse's breath misting between them", "52% 50%"),
  covenantTouch: m("covenant-touch.png", "hf_20261028_165411_9837d093-a560-4da8-a991-06b702a718b8.png", "A cadet's hand rests on a bay Marwari stallion's muzzle, the sleeve of a black riding jacket and a brass button at the wrist", "58% 45%"),
  // 30 Nov 2026 (Chapter 14 directive, frame III): Gemini, from the directive prompt; the cuff is the navy uniform's.
  covenantTouchGlove: m("covenant-touch-glove.webp", null, "A cadet's hand in a brown leather riding glove rests on the neck of a calm bay Marwari, a navy cuff with gold braid and a brass button at the wrist", "45% 45%"),
  covenantProfile: m("covenant-profile.png", "hf_20261028_165202_b503b969-ec7b-4546-8554-4c9909647898.png", "A young cadet in a velvet riding helmet rests his face against a black stallion's muzzle, eyes closed", "45% 50%"),
  covenantEye: m("covenant-eye.png", "hf_20261028_165311_6e109eee-9e49-4762-a1d4-8ee31ce8c952.png", "Close on a black Marwari stallion's eye and the curved tips of its ears, lit gold from behind, dust in the air", "62% 45%"),
  // 17 Nov 2026 (owner: "replace this image with new school generated one"): bsah-2026-masters/schools-01-master-plan.png.
  hubStandard: m("hub-campus.png", null, "A modern Indian school campus: a fenced sand arena with a cadet riding, timber stables, students on the path and the school buildings behind", "50% 55%"),
  hubRoyal: m("hub-royal.png", "hf_20261028_165411_bea08e4f-3833-4673-b3a2-a16739c2b55e.png", "Horses look out from carved sandstone arches around a sand courtyard on a Rajasthan estate", "62% 50%"),
  nightField: m("night-field.png", "hf_20261030_161740_399cc8d2-f3ce-492d-9d13-42f540684205.png", "A black Marwari stallion in a dark field at night, rim-lit gold along the mane by a glow on the horizon", "70% 45%"),
  hubSignature: m("hub-signature.png", "hf_20261028_165203_8c685475-6c10-4e1e-8d1f-d4a7752ab2f6.png", "Riders working in a large covered timber-roofed arena on a school campus", "50% 60%"),
  /* ---------------------------------------------------- 2 Nov 2026 (Higgsfield gpt_image_2_5, high, 2K): one picture, one place */
  homeHorseman: m("home-horseman.png", "hf_20261101_232050_95b7b7f2-8816-46ff-aeb0-2a33e181560d.png", "An elderly Marwar horseman in a white kurta and saffron turban rests his palm on the neck of a black Marwari stallion in a sandstone courtyard at sunrise", "50% 40%"),
  whyThreshold: m("why-threshold.png", "hf_20261101_232049_b25bff3d-f66a-46a0-919b-97a345239952.png", "A boy walks out of a dark corridor toward an open stable door full of morning light, where a black Marwari waits", "50% 50%"),
  journalStream: m("journal-stream.png", "hf_20261101_232050_73ebc351-9f4c-4e32-83b8-f242b60ad938.png", "A saddled, riderless black Marwari stands calmly at the edge of a desert stream at dawn", "45% 50%"),
  journalEarTouch: m("journal-ear-touch.png", "hf_20261101_232018_354145c8-8afd-4091-acd8-45e6193d6bf5.png", "An elderly breeder's fingers touch the curved tip of a bay Marwari's ear, the two tips almost meeting", "40% 40%"),
  // 2 Dec 2026 (owner's picture, pasted into the chat): the grey Marwari under a carved arch and a lantern; the swirls of hair on its neck.
  journalWhorl: m("journal-whorl-v2.webp", null, "A grey Marwari looks out from under a carved sandstone arch lit by a hanging lantern, the swirls of hair on its neck catching the light", "62% 45%"),
  journalRein: m("journal-rein.png", "hf_20261101_232018_0a8199f8-cc6c-4341-b5c1-e8549b93cba6.png", "A young cadet's hands hold a leather rein lightly beside the black mane of a Marwari", "40% 50%"),
  journalLane: m("journal-jodhpur-lane.png", "hf_20261101_232216_b78890b3-8d46-4228-a23d-3e042bcd331d.png", "A young woman breeder leads a bay Marwari colt down a blue lane in Jodhpur, an old tonga cart against the wall", "30% 50%"),
  journalDance: m("journal-wedding-dance.png", "hf_20261101_232214_6e22c914-48e7-4a8c-b0c2-8e46afc6696f.png", "The raised, belled foreleg of a decorated black Marwari dancing in a night wedding procession", "35% 50%"),
  // 30 Nov 2026 (Navigation & Cross-Chapter Audit directive, p. 4, Part 04 §5.2): the groom is replaced by a uniformed instructor,
  // from the owner's exact prompt (Gemini). The earlier still was "equipment-saddling.png".
  equipmentSaddling: m("equipment-tack-fit.webp", null, "In a stable corridor an instructor in olive checks the saddle fit behind a dark bay Marwari's shoulder while a cadet in a black helmet and navy jacket holds the lead rein at the horse's head", "50% 45%"),
  fleetWorldCavalry: m("fleet-world-cavalry-manuscript.png", null, "A painted Marwar miniature: a column of cavalry with red pennants rides below a sandstone hill fort at sunset", "50% 70%"),
  fleetWorldVillage: m("fleet-world-village-manuscript.png", null, "A painted Marwar miniature: a village lane with thatched mud houses, a stepwell, a camel cart and an elder on his charpai", "50% 70%"),
  fleetWorldField: m("fleet-world-field-manuscript-v2.png", null, "A painted miniature in an ornate border: hay racks under neem trees, a striped shamiana and a tent-pegging lane", "50% 70%"),
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;

export const heroVideo = { file: "/media/hero-loop.mp4", remote: `${CDN}hf_20261009_002919_571f23fa-14a9-4d0b-bbe3-19f4311054d8.mp4` };

export const LOCAL_MEDIA = process.env.NEXT_PUBLIC_LOCAL_MEDIA === "1";

/**
 * Deployed builds ship the WebP copy of every still (public/media/*.webp, tracked in git). The PNG masters are
 * git-ignored and exist only on the Mac, so they are used only when NEXT_PUBLIC_LOCAL_MEDIA=1.
 * tests/media.test.mjs checks that every key resolves to a file that is in the repository.
 */
export const shippedFile = (file: string) => file.replace(/^(\/media\/[^/]+)\.(png|jpe?g)$/i, "$1.webp");

/**
 * The URL the browser should load for a key, or null if nothing exists yet.
 * With NEXT_PUBLIC_MEDIA_BASE_URL set, site paths come from the media bucket (lib/content/asset.ts). That bucket mirrors
 * the shipped WebP copies, never the PNG masters, so the masters are used only when the media stays on this site.
 */
/**
 * The AVIF copy of a shipped still (scripts/make-still-avif.mjs): the same pixels at about a third of the bytes. Only for
 * stills this site serves as /media/<name>.webp. A remote URL, the provider's resizer, the PNG masters (NEXT_PUBLIC_LOCAL_MEDIA)
 * and the media bucket (it mirrors the manifest, which lists no twins) get null and keep their own file.
 */
export const avifTwin = (src: string): string | null =>
  !LOCAL_MEDIA && !MEDIA_REMOTE && /^\/media\/[^/?#]+\.webp$/.test(src) ? src.replace(/\.webp$/, ".avif") : null;

/**
 * The 960 px phone copy of a shipped still (scripts/make-still-phone.mjs, 4 Dec 2026): offered below 768 px, where the full 2048 px
 * still is about four times the bytes a phone screen can show. Same rules as `avifTwin` (this site's own /media stills only), and only
 * for the stills listed in lib/content/media-phone.ts; anything else gets null and keeps its full file.
 */
export const phoneTwin = (src: string): string | null => {
  if (LOCAL_MEDIA || MEDIA_REMOTE) return null;
  const m = /^\/media\/([^/?#]+)\.webp$/.exec(src);
  return m && PHONE_STILLS.has(m[1]) ? `/media/sm/${m[1]}.avif` : null;
};
/** Phones and small tablets in portrait: the same breakpoint the films use for their phone cuts. */
export const PHONE_MEDIA_QUERY = "(max-width: 767px)";

export function mediaSrc(key: MediaKey): string | null {
  const item: Media = media[key];
  if (!item) return null;
  const path = LOCAL_MEDIA && !MEDIA_REMOTE ? item.file || item.remote : item.file ? shippedFile(item.file) : item.remote;
  return path ? asset(path) : null;
}
