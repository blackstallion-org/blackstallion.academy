import { HomeTypography } from "@/components/sections/home/HomeTypography";
import { Hero } from "@/components/sections/home/Hero";
import { HomeDifference } from "@/components/sections/home/HomeDifference";
import { Instrument } from "@/components/sections/home/Instrument";
import { Doors } from "@/components/sections/home/Doors";
import { HomePassport } from "@/components/sections/home/HomePassport";
import { HomeCircuit } from "@/components/sections/home/HomeCircuit";
import { HomeCommand, Finale } from "@/components/sections/home/HomeClose";
import { SovereignGallery } from "@/components/sections/home/SovereignGallery";

/**
 * The home page: a composed executive lobby in nine sections (owner's Site Architectural Cleanup blueprint, 28 Nov 2026, eight
 * sections; the owner added the Sovereign Gallery as the ninth on 1 Dec 2026). Everything else lives on its own chapter: the desert film on /history/marwar, the crisis slider on /why,
 * the studbook and the five doors on /fleet, the circuit standings and hub map on /tournaments, the yield calculator on
 * /schools.
 */
/** Organisation facts only (names, domain, logo): no ratings, counts or claims that need evidence. */
const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "The Black Stallion Academy of Horsemanship",
  legalName: "The Black Stallion Academy of Horsemanship Private Limited",
  url: "https://blackstallion.academy",
  logo: "https://blackstallion.academy/icon.png",
  parentOrganization: { "@type": "Organization", name: "Vicarius Infinitum Holdings Private Limited" },
};

export default function Home() {
  return (
    <HomeTypography>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd).replace(/</g, "\\u003c") }} />
      {/* 1 · Hero and audience bridge: crest, manifesto, statement, CTAs, three pillars, three audiences */}
      <Hero />
      {/* 2 · The BSAH difference */}
      <HomeDifference />
      {/* 3 · The Marwari stallion: seven points and the full-screen anatomy explorer */}
      <Instrument />
      {/* 4 · Through the Gate: three dedicated doors */}
      <Doors />
      {/* 5 · The Sovereign Gallery: 51 works in one painting, explored by deep zoom (owner, 1 Dec 2026) */}
      <SovereignGallery />
      {/* 6 · The Sovereign Cadet Passport and the four ranks */}
      <HomePassport />
      {/* 7 · Interschool competitions and the STPCI / EFI pathway */}
      <HomeCircuit />
      {/* 8 · The Command Terminal */}
      <HomeCommand />
      {/* 9 · The closing call to action (the footer follows from the layout) */}
      <Finale />
    </HomeTypography>
  );
}
