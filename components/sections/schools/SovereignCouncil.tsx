const seats = [
  { name: "Senior institutional stewardship", role: "Honorary Patron & Senior Governor", initials: "SG", detail: "Proposed senior stewardship seat. The appointment, approved biography, consent and portrait await confirmation." },
  { name: "Civic leadership", role: "Institutional Governance & Civic Leadership", initials: "CL", detail: "Proposed civic governance seat. The appointment, approved biography, consent and portrait await confirmation." },
  { name: "Retired Major General / Brigadier", role: "Cavalry Drills & Military Safety", initials: "MC", detail: "Proposed military seat: a retired 61st Cavalry or Remount Veterinary Corps officer. The individual and service credentials have not yet been confirmed." },
  { name: "Retired Senior IAS Officer", role: "Education Policy & School Alignment", initials: "EA", detail: "Proposed education seat: a former Education Secretary. The individual, credentials and appointment have not yet been confirmed." },
];

/**
 * The Sovereign Council: four typographic governance cards, one per proposed seat (founder's Chapter 13 directive, part 03 #3:
 * "present the four advisory pillars cleanly as typographic governance cards without empty placeholder avatars"; the grey
 * silhouettes and their placeholder captions are gone). ARCHIVED: hidden behind `council.visible` in lib/content/schools.ts until
 * the delegates formally onboard (owner, 29 Nov 2026). No name, appointment or endorsement is represented as confirmed.
 */
export function SovereignCouncil() {
  return (
    <section aria-labelledby="council-h" className="gutter relative bg-night py-[clamp(6rem,14vh,10rem)]" data-parallax-skip>
      <p className="label text-brass">Institutional governance</p>
      <h2 id="council-h" className="t-voice mt-4 text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] text-bone">The Sovereign Council</h2>
      <p className="t-story mt-6 max-w-2xl text-sand">
        Proposed advisory structure. The following seats and nominees are under consideration; no appointment or endorsement is represented as confirmed.
      </p>
      <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {seats.map((seat) => (
          <li key={seat.name} className="border-t border-gold pt-6">
            <p aria-hidden className="t-inscribe text-3xl tracking-[0.12em] text-gold">{seat.initials}</p>
            <h3 className="t-voice mt-4 text-[1.6rem] leading-snug text-bone">{seat.name}</h3>
            <p className="label mt-3 text-brass">{seat.role}</p>
            <p className="t-story mt-3 text-sm leading-relaxed text-sand">{seat.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
