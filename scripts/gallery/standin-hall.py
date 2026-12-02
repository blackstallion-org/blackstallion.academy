"""TEMPORARY stand-in hall for the Sovereign Gallery (2 Dec 2026), until the AI-painted hall is made (scripts/gallery/hall-jobs.json).

It is the layout guide itself, enlarged to the painted hall's size with a soft window light, so compose.py can run end to end.
It reads as a collage, not as one painting: replace it with the painted hall, then re-run compose.py and tiles.mjs.
    python3 scripts/gallery/standin-hall.py output/gallery/standin-hall.png
"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter

here = os.path.dirname(os.path.abspath(__file__))
W, H = 5504, 3072
g = Image.open(os.path.join(here, "guide.png")).resize((W, H), Image.BICUBIC)
a = np.asarray(g, np.float32)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
light = 0.75 + 0.45 * np.exp(-(((xx - 1400) / 2600) ** 2 + ((yy - 400) / 1800) ** 2))
a = a * light[..., None] + np.random.default_rng(1).normal(0, 3, a.shape)
out = sys.argv[1]
os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
Image.fromarray(np.clip(a, 0, 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2)).save(out)
print("stand-in hall ->", out)
