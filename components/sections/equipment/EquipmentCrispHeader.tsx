"use client";

import { CrispHeaderSlideshow, type CrispSlide } from "@/components/sections/shared/CrispHeaderSlideshow";
import { asset } from "@/lib/content/asset";

const EQUIPMENT_SLIDES: CrispSlide[] = [
  {
    id: "traditional-saddle",
    title: "Cavalry Saddle",
    category: "Saddlery & Tack",
    // 2 Dec 2026 (owner's studio shots, 4:3, replacing the 2:3 stills): new file names so no cached copy can show.
    image: asset("/images/equipment/cavalry-saddle-v2.webp"),
    position: "50% 60%",
    badge: "CANVAS & HIDE",
    spec: "Studded cantle · fur-lined seat · brass hardware",
    detail: "Cavalry-style saddle with a raised cantle for rider support on long patrols and mounted drills.",
  },
  {
    id: "english-stirrup",
    title: "Stirrup Iron & Pad",
    category: "Equitation Hardware",
    image: asset("/images/equipment/stirrups-stainless.webp"),
    position: "50% 60%",
    badge: "STAINLESS STEEL",
    spec: "Forged stainless iron · 12 cm tread · shock absorption pad",
    detail: "Precision-weighted irons with textured rubber tread for immediate release and ankle posture absorption at full gallop.",
  },
  {
    id: "stable-bridles",
    title: "Stable Halters & Bridle",
    category: "Tack Room Gear",
    image: asset("/images/equipment/stable-bridles.webp"),
    badge: "REINFORCED",
    spec: "Triple-ply reinforced canvas · cast-iron rings · brass snaps",
    detail: "Daily stable headstalls and lead lines stationed in the tack room for morning turnout, veterinary inspection, and grooming.",
  },
  {
    id: "horseshoe-farrier",
    title: "Forged Horseshoe",
    category: "Farrier & Ironwork",
    // 30 Nov 2026 (Navigation & Cross-Chapter Audit directive, Part 04 §5.1): the studio set replaces the mismatched stills where
    // the picture matches the slide; slides 1 and 2 were replaced by the owner's own studio shots on 2 Dec 2026 (a cavalry saddle and a pair of stainless irons).
    image: asset("/images/equipment/studio-horseshoes.webp"),
    badge: "HOT-FITTED",
    spec: "Forged steel · hot-fitted · balanced to the hoof",
    detail: "Farrier fitting that keeps each hoof balanced and its angle in line with the horse's own conformation, protecting the sole on hard ground and arena gravel.",
  },
  {
    id: "sovereign-charger",
    title: "Sovereign Charger Mount",
    category: "Cavalry Lineage",
    image: asset("/images/fleet/fleet-chetak.webp"),
    badge: "15.2 HANDS",
    spec: "Purebred Marwari · Inward lyre ears · Battleline composure",
    detail: "The living instrument that wears the steel and saddle. Microchipped, vet-checked daily and bred for sovereign equilibrium.",
  },
];

export function EquipmentCrispHeader() {
  return (
    <CrispHeaderSlideshow
      id="equipment-crisp-header"
      label="THE ARMOURY & TACK"
      headlineInscription="The Sovereign"
      headlineVoice="Armoury & Tack."
      tagline="HAND-FORGED SADDLERY · ARCHIVAL TACK · DESERT SPECS"
      slides={EQUIPMENT_SLIDES}
      replayEnabled={true}
    />
  );
}
