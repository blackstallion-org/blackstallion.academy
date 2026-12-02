"""Remove the Gemini app's visible sparkle from delivered images (1 Dec 2026).

The Gemini app stamps a semi-transparent white four-point sparkle, 48 px square, 96 px in from the bottom-right corner, on every
image it exports at these sizes (1376x768, 1200x896, 1024x1024, 896x1200, 928x1152). It is alpha-blended:
    shown = a * 255 + (1 - a) * original
so it can be reversed exactly with the alpha map measured on pure-black corners (scripts/gemini-sparkle-alpha.png):
    original = (shown - a * 255) / (1 - a)
Nothing is painted over or guessed: the pixels under the mark come back.

    python3 scripts/gemini-unmark.py <in-dir> <out-dir>      every PNG in <in-dir>, written to <out-dir>
Then copy the results to output/gemini/<job id>.png and run `node scripts/gemini-image.mjs --install`.
Check a few corners by eye: an image of another size may place the mark elsewhere.
"""
import glob, os, sys
import numpy as np
from PIL import Image

N, INSET = 48, 96
A = np.asarray(Image.open(os.path.join(os.path.dirname(__file__), "gemini-sparkle-alpha.png")), dtype=float)[..., None] / 255


def unmark(src: str, dst: str) -> None:
    img = Image.open(src)
    mode = img.mode
    rgba = np.asarray(img.convert("RGBA"), dtype=float)
    h, w = rgba.shape[:2]
    y, x = h - INSET - N, w - INSET - N
    patch = rgba[y : y + N, x : x + N, :3]
    rgba[y : y + N, x : x + N, :3] = np.clip((patch - A * 255) / (1 - A), 0, 255)
    out = Image.fromarray(rgba.round().astype("uint8"), "RGBA")
    out.convert(mode if mode in ("RGB", "RGBA") else "RGB").save(dst)


if __name__ == "__main__":
    src_dir, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(src_dir, "*.png"))):
        unmark(f, os.path.join(out_dir, os.path.basename(f)))
        print("unmarked", os.path.basename(f))
