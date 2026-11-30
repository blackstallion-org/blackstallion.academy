# The Desert Ancestry · keyframes for the five-scene film (/legend)

The founder's Lineage & Heritage directive (30 Nov 2026) asks for a painterly, historically grounded five-scene sequence. The art
rules:
- no garbled map text;
- no plastic CGI sheen;
- no genetic percentages;
- no mention of Mokila.

Both image services were out of credits on 30 Nov 2026. The film therefore ships with:
- interim art, every frame labelled "Illustration";
- scene 02 drawn in code (`components/sections/legend/AncestryMap.tsx`), so its labels are crisp by construction. Scene 02 is **not**
  to be generated.

Generate these four keyframes when Higgsfield has credits:
- model `gpt_image_2_6`, 16:9, quality high, 2k;
- one style across all four.

## Scene 01 · The Arabian sands (founder's prompt, verbatim)
> Painterly historical editorial illustration in warm ochre, burnt umber, and twilight indigo tones. A noble dark bay Arabian stallion
> stands calmly atop wind-swept golden desert dunes under an evening sky, finely sculpted head, arched neck, natural glossy coat, and calm
> intelligent eyes. Subtle wind-blown sand motes, classical museum-grade gouache and fine-line ink aesthetic, authentic equine anatomy,
> zero text, zero watermarks, no plastic CGI.

## Scene 03 · The union in Marwar (same style, from the directive's composition)
> Painterly historical editorial illustration in warm ochre, burnt umber, and twilight indigo tones. A Marwari warhorse stands before the
> sandstone battlements of a Marwar fort above the dunes of the Thar, a refined head and spirited stance, the unmistakable inward-curving
> lyre ears meeting at the tips, natural glossy coat. Classical museum-grade gouache and fine-line ink aesthetic, authentic equine
> anatomy, zero text, zero watermarks, no plastic CGI.

## Scene 04 · Brotherhood in the saddle
> Painterly historical editorial illustration in warm ochre, burnt umber, and twilight indigo tones. Marwari, Mughal-Deccan and Rajput
> horsemen ride side by side in a disciplined formation across open terrain, calm posture and light rein contact, no banners, no
> insignia, no weapons raised, no battle. Classical museum-grade gouache and fine-line ink aesthetic, authentic equine anatomy, zero text,
> zero watermarks, no plastic CGI.

## Scene 05 · The BSAH connection
> Painterly historical editorial illustration in warm ochre and soft morning tones. A modern young cadet in a navy riding uniform and
> helmet stands calmly beside a black Marwari stallion in a sand school arena at dawn, one open hand raised toward the horse's muzzle,
> mutual trust, the lyre ears clear. Classical museum-grade gouache and fine-line ink aesthetic, authentic equine anatomy, zero text,
> zero watermarks, no plastic CGI.

## Install
1. Save each keyframe as `public/images/desert-ancestry/0N-<name>.webp`, plus `.avif`.
2. In `lib/content/desert-ancestry.ts`, point each scene's `photo.src` at its file and keep `credit: "Illustration"`.
3. Run `node scripts/media-manifest.mjs`.
