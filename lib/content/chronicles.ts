/**
 * Historical horsemanship chronicles and their BSAH connection (owner's Chapter 15 directive, Part 03, 29 Nov 2026), verbatim.
 * Shown on /about after the illustrated film so the heritage the academy draws on is told across Hindu, Muslim, Sikh and
 * Christian / global traditions, grounded in documented history (no invented links between Christian riders and Marwari horses).
 */
export type Chronicle = { title: string; history: string; connection: string };

export const chronicles = {
  label: "Horsemanship chronicles",
  inscription: "Many traditions,",
  voice: "one code.",
  lede: "India’s cavalry heritage was carried by many communities. These documented histories, and what each teaches a BSAH cadet.",
  items: [
    {
      title: "Hakim Khan Sur at Haldighati (1576) — Shared Valour Alongside Maharana Pratap",
      history:
        "The Afghan/Pathan commander Hakim Khan Sur led a contingent of cavalry in the vanguard alongside Maharana Pratap and Chetak at the Battle of Haldighati in 1576, remembered across Rajasthan for loyalty, courage, and shared sacrifice.",
      connection: "Shows cadets that courage and honour in the saddle are defined by character and steadfastness—uniting communities under a shared code of discipline.",
    },
    {
      title: "Veer Durgadas Rathore & the Tireless Mounts of Marwar (17th Century)",
      history:
        "Celebrated across Marwar history for decades of desert campaigns and resistance in defense of Jodhpur’s heir, Durgadas Rathore relied on hardy Marwari horses capable of enduring harsh arid terrain, long distances, and steady composure under pressure.",
      connection: "Anchors BSAH’s respect for equine endurance, welfare, and calm resilience—teaching young riders that a horse’s stamina depends on disciplined care and steady leadership.",
    },
    {
      title: "Mughal & Deccan Cavalry Traditions and Imperial Stables",
      history:
        "From the imperial Mughal cavalry and royal stables (astabal) to the Deccan and Hyderabadi cavalry traditions, skilled horsemen valued speed, agile turning, lance/mounted drills, and disciplined horse management across centuries of Indian military history.",
      connection: "Connects directly to BSAH’s home base in Hyderabad and to tent-pegging (neza bazi) and precision arena work—where timing, balance, and control matter far more than force.",
    },
    {
      title: "Sikh Cavalry Heritage — Hari Singh Nalwa & Frontier Horsemanship",
      history:
        "Sikh cavalry commanders such as Sardar Hari Singh Nalwa became legendary in 19th-century frontier campaigns for rapid mounted mobility, bold leadership, and disciplined horsemanship across demanding terrain.",
      connection: "Reinforces alert composure, decisive action, and physical confidence for cadets progressing into higher-level riding and team drills.",
    },
    {
      title: "Christian & Global Equestrian Heritage — Classical Horsemanship & Legendary Rider-Horse Bonds",
      history:
        "Across Europe and the wider world—from classical equitation masters and Olympic/cavalry traditions to enduring stories of riders and horses across history—disciplined horsemanship has always centered on mutual trust, biomechanics, and calm communication (while remaining distinct from indigenous Marwari breed history).",
      connection: "Broadens BSAH’s global lens so cadets learn universal principles of seat, balance, and humane horsemanship alongside India’s own living heritage.",
    },
  ] satisfies Chronicle[],
} as const;
