# Listings and social profiles: copy-paste kit

For the chairman and Sting (18 Dec 2026). Every profile and listing must carry **exactly** the same name, city, phone and
website (NAP), because search engines match listings to the site by these. The site already prints this NAP in the footer and on
/contact, and in its structured data (`lib/seo/schema.ts`).

## 1. The NAP (copy exactly)

| Field | Value |
| --- | --- |
| Name | The Black Stallion Academy of Horsemanship |
| Short name | Black Stallion Academy (BSAH) |
| City | Hyderabad, Telangana, India |
| Phone | +91 94922 79786 |
| Website | https://www.blackstallion.academy |
| Email | contact@blackstallion.academy (parents@ for admissions, partners@ for schools) |
| Hours | Monday – Saturday, 09:00 – 18:00 IST |
| Governing council | School Tent Pegging Council of India (STPCI) |

No street address is published anywhere yet. When the Google Business Profile needs one, use the registered office, and send
it to the developer so the site's structured data can carry the same address.

## 2. Handles

Target handle on every platform: **@blackstallionacademy** (20 characters, within Instagram's 30). If it is taken anywhere,
use **@bsahindia** on that platform and tell the developer which one.

Root owner: chairman@blackstallion.academy and +91 94922 79786 (the chairman keeps the logins and OTPs). Add
sting@blackstallion.academy as Admin or Manager on each.

When a profile is live, send its full URL to the developer: it goes into `lib/content/site.ts` → `social`, which adds it to the
site footer and to the search-engine `sameAs` list in one edit. Empty slots never show on the site.

## 3. Descriptions

**One line (≤ 150 characters, Instagram bio):**

> Horse riding, horsemanship & tent pegging for school cadets · Marwari horses · Hyderabad, India · Enrol ↓

(Add the website link in the profile's link field: https://www.blackstallion.academy)

**Short (≤ 120 characters, LinkedIn tagline):**

> Horse riding academy for school cadets in Hyderabad: classical horsemanship, Marwari horses and tent pegging.

**Facebook Page bio (≤ 101 characters):**

> Horse riding academy for school cadets in Hyderabad. Horsemanship, Marwari horses, tent pegging.

**Medium (≤ 750 characters, Google Business Profile, YouTube "About", LinkedIn "About", Facebook "Details"):**

> The Black Stallion Academy of Horsemanship (BSAH) is a horse riding academy for school-age cadets, based in Hyderabad,
> Telangana. We bring structured horse riding classes for kids and equestrian training for schools onto partner school
> campuses across India: balance, seat and calm command of the horse first, then tent pegging, India's own royal cavalry
> sport, under the School Tent Pegging Council of India (STPCI). Cadets ride indigenous Marwari and Kathiawari horses,
> progress through four ranks, and every session is recorded in their Sovereign Passport. Parents: horse riding for children
> aged 6 to 17. Schools: a school horse riding programme your campus hosts and the academy runs. www.blackstallion.academy

**Keywords to use naturally (never as a list in a bio):** horse riding academy in Hyderabad · horse riding classes for kids
Hyderabad · equestrian training for schools India · school horse riding program Hyderabad · tent pegging training India ·
Marwari horse riding academy.

## 4. Categories

| Platform | Category |
| --- | --- |
| Google Business Profile | Primary "Riding school"; additional "Horse riding field", "Sports school" |
| Facebook Page | Education → "Sports & Recreation Venue" or "School" (choose "Horse Riding School" if offered) |
| LinkedIn Company Page | Industry "Education" (or "Sports Teams and Clubs"); company size as it is |
| Justdial / Sulekha | Horse riding classes; Horse riding schools; Sports academies |
| Crunchbase | Education, Sports, EdTech (only what is true) |

## 5. Links from each profile

| Profile | Link to |
| --- | --- |
| Instagram, YouTube, Facebook | https://www.blackstallion.academy (home) |
| LinkedIn Company Page | https://www.blackstallion.academy/schools (school partnerships) |
| Google Business Profile | https://www.blackstallion.academy/contact |
| Justdial, Sulekha | https://www.blackstallion.academy/parents (admissions) |
| NFC business cards | https://www.blackstallion.academy/card (opens the home page and marks the visit as a card tap) |

## 6. Profile picture

`docs/brand/social/profile-1080.png` (Instagram, Facebook, LinkedIn) and `profile-800.png` (YouTube): the horse and bridle
from the house logo, cropped to a circle on charcoal.

**Why not the full logo:** both existing artworks carry spelling errors that would show on every profile:
- `public/brand/bsah-logo.webp`, the side band reads "CONSTENCY" (for "CONSISTENCY");
- `public/brand/bsah-crest.webp`, the motto reads "DOMINUS EQU" (for "EQUI") and "SCHOOL, TENT PEGGING COUNCIL" has a stray
  comma.

Have the designer correct the master artwork (and supply it as a vector or at 3000 px or more). The crop here is enlarged from
the 900 px logo, so it is slightly soft; a corrected high-resolution master will be sharper. Banners for YouTube (2560 × 1440),
LinkedIn (1128 × 191) and Facebook (820 × 312) are best made from that corrected master.

## 7. Step lists (the chairman's logins)

**Google Business Profile** (business.google.com)
1. Add business → "The Black Stallion Academy of Horsemanship" → category "Riding school".
2. Location: the registered office (or "I deliver goods and services to my customers" with Hyderabad as the service area, if
   the office should not be public).
3. Phone +91 94922 79786, website https://www.blackstallion.academy/contact.
4. Verify (video, phone or postcard, whichever Google offers), then add the description (§3), hours and photos.
5. Send the profile's link to the developer for `sameAs`.

**Google Search Console** (search.google.com/search-console)
1. Add a Domain property for `blackstallion.academy` (a DNS TXT record in Cloudflare) or the URL-prefix property
   `https://www.blackstallion.academy/`.
2. Sitemaps → submit `https://www.blackstallion.academy/sitemap.xml`.
3. URL Inspection → request indexing for `/`, `/parents`, `/schools`, `/stpci` and `/tournaments` (and
   `/heritage/marwari-revival` once it is published, after the fact-check decisions).

**Bing Webmaster Tools** (bing.com/webmasters) → "Import from Google Search Console" → submit the same sitemap.

**Justdial and Sulekha:** free listing with the NAP above, the category from §4, the medium description and the /parents link.

**Crunchbase and LinkedIn:** the company page with the medium description, the LinkedIn tagline, the website and the profile
picture; link the founders' and directors' LinkedIn profiles to the company page.

## 8. What the website cannot do

Ranking above the unrelated Kochi listing ("Black Stallion Horse Riding Academy") depends on the Google Business Profile, the
matching listings and links from schools and federations, more than on the site. The site's side is done: the full name with
Hyderabad in the home title, the NAP in the footer, /contact and the structured data, and the riding phrases in titles,
descriptions and subheadings (`docs/SEO.md`).
