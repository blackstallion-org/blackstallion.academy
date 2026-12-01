/**
 * The student vote (owner, 1 Dec 2026): a landing page for the Meta campaign asking students whether BSAH should come to their
 * school. Anonymous by design: a vote, a school name, a city and an optional class; never a name, e-mail or phone, so no personal
 * data is collected from minors. The academy uses the tallies (staff only, /admin/schools) when approaching schools.
 */
export const vote = {
  label: "Bring BSAH to your school",
  inscription: "Should the academy",
  voice: "ride into your school?",
  lede: "Horses, a cavalry-trained instructor and a riding arena on your own campus, before or after classes. Tell us if you want it, and where. The more votes a school gets, the sooner we knock on its door.",
  privacy: "Anonymous. We never ask for your name, e-mail or phone number: only your answer, your school, your city and your class.",
  classes: ["6", "7", "8", "9", "10", "11", "12"],
  consent: "I agree that BSAH may count this vote for my school. I have not entered any personal details.",
  thanks: "Vote counted. Share this page with your classmates: every vote moves your school up the list.",
  points: [
    { n: "01", title: "On your campus", text: "The arena, the horses and the instructors come to the school. No travel, no extra day." },
    { n: "02", title: "Before or after class", text: "Batches run outside school hours, so riding never takes a lesson's place." },
    { n: "03", title: "A real circuit", text: "Cadets earn ranks in a passport and ride for the school in interschool tent pegging." },
  ],
};
