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

    python3 scripts/gemini-unmark.py --fit <in-dir> <out-dir>
fits the mark's opacity per image (the 2 Dec 2026 batch: most 2720 px exports match the map, but peg-3-lift and peg-4-carry carry a mark
about 1.6x as strong, which leaves a ghost at gain 1). The gain is the one that makes the repaired patch uncorrelated with the sparkle's shape;
the chosen gain is printed. Without --fit the gain is 1, as before.
"""
import glob, os, sys
import numpy as np
from PIL import Image

N, INSET = 48, 96
A = np.asarray(Image.open(os.path.join(os.path.dirname(__file__), "gemini-sparkle-alpha.png")), dtype=float)[..., None] / 255


def fit_gain(patch: np.ndarray) -> float:
    """The opacity multiplier that leaves no trace of the sparkle's shape in the repaired patch (zero correlation, scanned 0.5 to 2.5)."""
    shape = A[..., 0] - A[..., 0].mean()
    best, best_c = 1.0, 9.0
    for g in np.arange(0.5, 2.5, 0.02):
        a = np.clip(A * g, 0, 0.95)
        r = np.clip((patch - a * 255) / (1 - a), 0, 255).mean(axis=2)
        r = r - r.mean()
        c = abs((r * shape).sum() / np.sqrt((r**2).sum() * (shape**2).sum() + 1e-9))
        if c < best_c:
            best, best_c = float(g), c
    return best


def unmark(src: str, dst: str, fit: bool = False) -> None:
    img = Image.open(src)
    mode = img.mode
    rgba = np.asarray(img.convert("RGBA"), dtype=float)
    h, w = rgba.shape[:2]
    y, x = h - INSET - N, w - INSET - N
    patch = rgba[y : y + N, x : x + N, :3]
    g = fit_gain(patch) if fit else 1.0
    a = np.clip(A * g, 0, 0.95)
    rgba[y : y + N, x : x + N, :3] = np.clip((patch - a * 255) / (1 - a), 0, 255)
    if fit:
        print(f"  gain {g:.2f}", end=" ")
    out = Image.fromarray(rgba.round().astype("uint8"), "RGBA")
    out.convert(mode if mode in ("RGB", "RGBA") else "RGB").save(dst)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--fit"]
    fit = "--fit" in sys.argv[1:]
    src_dir, out_dir = args[0], args[1]
    os.makedirs(out_dir, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(src_dir, "*.png"))):
        unmark(f, os.path.join(out_dir, os.path.basename(f)), fit)
        print("unmarked", os.path.basename(f))
