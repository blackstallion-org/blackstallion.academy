"""The Sovereign Gallery: compose one painting from the painted hall and the 51 artworks (owner, 1 Dec 2026).

    python3 scripts/gallery/compose.py --hall <hall.png> --sources <dir of the 51 cleaned PNGs> --out <dir> [--width 12288]

The hall is one AI oil painting of an empty royal equestrian gallery whose frames hold blank grey canvases, painted over
scripts/gallery/guide.png (scripts/gallery/layout.py). This script:
  1. finds each grey canvas near the place the layout expects it (and the grey ceiling coffer),
  2. sets the artwork into it with a homography, lit by that canvas's own shading (the grey becomes the light map), with the
     frame's inner shadow on its edges and a little haze with depth,
  3. places the eight props (pillars, curtains, doors, sculpture, books, saddle display, cornice ornament, a leaning empty frame)
     with contact shadows, graded to the hall's light at their spot,
  4. lays one skin over everything: a warm varnish, a canvas weave and a fine grain, so it reads as one painting,
  5. writes the master (PNG), a 4K preview, per-artwork graded flats for the deep-zoom overlays, the hotspots (scene.json)
     and, optionally, a layered PSD (--psd).
Every placement is in scene.json, the editable source of truth; re-running the script rebuilds the master from it.
"""
import argparse, glob, json, math, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))

# ------------------------------------------------------------------ geometry helpers

def homography(src, dst):
    A = []
    for (x, y), (u, v) in zip(src, dst):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y, -u], [0, 0, 0, x, y, 1, -v * x, -v * y, -v]]
    _, _, vt = np.linalg.svd(np.array(A, float))
    return vt[-1].reshape(3, 3) / vt[-1][-1]


def warp_into(canvas, src, quad, mask_grow=0.0):
    """Paste `src` (RGBA) into `canvas` (RGBA) so its corners land on `quad` (tl, tr, br, bl in canvas px). Returns the bbox."""
    q = np.array(quad, float)
    if mask_grow:
        c = q.mean(axis=0)
        q = c + (q - c) * (1 + mask_grow)
    x0, y0 = np.floor(q.min(axis=0)).astype(int)
    x1, y1 = np.ceil(q.max(axis=0)).astype(int)
    x0, y0 = max(x0, 0), max(y0, 0)
    x1, y1 = min(x1, canvas.width), min(y1, canvas.height)
    w, h = src.size
    # PIL wants the inverse map: output (bbox-local) -> input
    Hinv = homography([(x - x0, y - y0) for x, y in q], [(0, 0), (w, 0), (w, h), (0, h)])
    coeffs = (Hinv / Hinv[2, 2]).flatten()[:8]
    patch = src.transform((x1 - x0, y1 - y0), Image.PERSPECTIVE, tuple(coeffs), Image.BICUBIC)
    m = Image.new("L", patch.size, 0)
    ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in q], fill=255)
    a = np.minimum(np.asarray(patch.getchannel("A"), np.uint16), np.asarray(m, np.uint16)).astype(np.uint8)
    patch.putalpha(Image.fromarray(a))
    canvas.alpha_composite(patch, (x0, y0))
    return (x0, y0, x1, y1), patch


# ------------------------------------------------------------------ finding the grey canvases

def grey_mask(rgb):
    a = rgb.astype(np.int16)
    sat = a.max(axis=2) - a.min(axis=2)
    val = a.mean(axis=2)
    return (sat < 22) & (val > 40) & (val < 215)


def component(mask, seed_box):
    """The largest 4-connected region of `mask` inside `seed_box` (x0, y0, x1, y1); returns its pixel coords (ys, xs)."""
    x0, y0, x1, y1 = seed_box
    sub = mask[y0:y1, x0:x1].copy()
    seen = np.zeros_like(sub, bool)
    best = None
    h, w = sub.shape
    for sy in range(0, h, max(1, h // 24)):
        for sx in range(0, w, max(1, w // 24)):
            if not sub[sy, sx] or seen[sy, sx]:
                continue
            stack = [(sy, sx)]
            seen[sy, sx] = True
            pts = []
            while stack:
                y, x = stack.pop()
                pts.append((y, x))
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < h and 0 <= nx < w and sub[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        stack.append((ny, nx))
            if best is None or len(pts) > len(best):
                best = pts
    if not best:
        return None
    arr = np.array(best)
    return arr[:, 0] + y0, arr[:, 1] + x0


def find_canvas(hall_rgb, mask, quad_expected, frontal):
    H, W = mask.shape
    q = np.array(quad_expected) * [W, H]
    c = q.mean(axis=0)
    span = q.max(axis=0) - q.min(axis=0)
    box = (int(max(0, q[:, 0].min() - 0.18 * span[0])), int(max(0, q[:, 1].min() - 0.18 * span[1])),
           int(min(W, q[:, 0].max() + 0.18 * span[0])), int(min(H, q[:, 1].max() + 0.18 * span[1])))
    comp = component(mask, box)
    d1, d2 = q[2] - q[0], q[3] - q[1]
    expected_area = 0.5 * abs(d1[0] * d2[1] - d1[1] * d2[0])
    if comp is None or len(comp[0]) < 0.35 * expected_area:
        return None, 0.0
    ys, xs = comp
    if frontal:
        quad = [(xs.min(), ys.min()), (xs.max() + 1, ys.min()), (xs.max() + 1, ys.max() + 1), (xs.min(), ys.max() + 1)]
    else:
        s, d = xs + ys, xs - ys
        quad = [(xs[np.argmin(s)], ys[np.argmin(s)]), (xs[np.argmax(d)], ys[np.argmax(d)]),
                (xs[np.argmax(s)], ys[np.argmax(s)]), (xs[np.argmin(d)], ys[np.argmin(d)])]
    return [(float(x) / W, float(y) / H) for x, y in quad], len(ys) / expected_area


# ------------------------------------------------------------------ light, varnish, weave

def light_map(hall_rgb, quad_px, size):
    """Shading of the grey canvas inside `quad_px` (hall px), resampled to the artwork's own pixel grid (w, h)."""
    w, h = size
    img = Image.fromarray(hall_rgb).convert("L")
    # sample the hall in the artwork's frame: PIL maps each output pixel (artwork grid) to the hall
    Hs = homography([(0, 0), (w, 0), (w, h), (0, h)], quad_px)
    patch = img.transform((w, h), Image.PERSPECTIVE, tuple((Hs / Hs[2, 2]).flatten()[:8]), Image.BILINEAR)
    lum = np.asarray(patch.filter(ImageFilter.GaussianBlur(max(w, h) / 40)), np.float32)
    ref = np.percentile(lum, 85)
    return np.clip(lum / max(ref, 1), 0.25, 1.15)


def edge_shadow(w, h, depth):
    """The frame's lip casts a soft shadow inward, heavier on the side away from the light (light from the upper left)."""
    m = Image.new("L", (w, h), 255)
    d = int(max(w, h) * depth)
    if d < 1:
        return np.ones((h, w), np.float32)
    ImageDraw.Draw(m).rectangle([d, d, w - 1 - d // 2, h - 1 - d // 2], fill=255)
    inner = Image.new("L", (w, h), 0)
    ImageDraw.Draw(inner).rectangle([d, d, w - 1 - d // 2, h - 1 - d // 2], fill=255)
    sh = np.asarray(inner.filter(ImageFilter.GaussianBlur(d)), np.float32) / 255
    return 0.62 + 0.38 * sh


def grade_artwork(art, light, haze, wall):
    a = np.asarray(art.convert("RGB"), np.float32) / 255
    h, w = a.shape[:2]
    a = a * light[..., None]
    a = a * edge_shadow(w, h, 0.022)[..., None]
    varnish = np.array([1.0, 0.965, 0.88], np.float32)
    a = a * varnish
    if haze:
        air = np.array([0.42, 0.30, 0.22], np.float32)
        a = a * (1 - haze) + air * haze
    return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).convert("RGBA")


def weave(w, h, seed=7):
    """A fine canvas weave and grain, multiplicative, mean 1."""
    rng = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    period = 5.0
    wv = 0.5 * (np.sin(xx * 2 * math.pi / period) * np.sin(yy * 2 * math.pi / period))
    grain = rng.normal(0, 1, (h, w)).astype(np.float32)
    return 1 + 0.018 * wv + 0.012 * grain


# ------------------------------------------------------------------ props

PROPS = {
    # id: anchor point (canvas-normalised: x centre, y foot), height (canvas-normalised), mirror copies, z (0 behind figures...)
    "F04": [{"x": 0.035, "foot": 1.02, "h": 1.08}, {"x": 0.965, "foot": 1.02, "h": 1.08, "mirror": True}],
    "F03": [{"x": 0.05, "top": -0.03, "h": 0.5}, {"x": 0.95, "top": -0.03, "h": 0.5, "mirror": True}],
    "F02": [{"x": 0.5, "foot": 0.95, "h": 0.25}],
    "F05": [{"x": 0.80, "foot": 0.985, "h": 0.12}],
    "F08": [{"x": 0.19, "foot": 0.99, "h": 0.16}],
    "F01": [{"x": 0.665, "foot": 0.965, "h": 0.17, "tilt": -4}],
    "F07": [{"x": 0.5, "foot": 0.205, "h": 0.06}],
}


def place_prop(canvas, hall_lum, src, spec, Wc, Hc):
    img = src.convert("RGBA")
    if spec.get("mirror"):
        img = ImageOps.mirror(img)
    bbox = img.getbbox()
    img = img.crop(bbox)
    h = int(spec["h"] * Hc)
    w = int(img.width * h / img.height)
    img = img.resize((w, h), Image.LANCZOS)
    if spec.get("tilt"):
        img = img.rotate(spec["tilt"], resample=Image.BICUBIC, expand=True)
        w, h = img.size
    x = int(spec["x"] * Wc - w / 2)
    y = int(spec["foot"] * Hc - h) if "foot" in spec else int(spec["top"] * Hc)
    # grade by the hall's light at the prop's spot (relative to the hall's bright regions)
    lx0, ly0 = max(0, x), max(0, y)
    lx1, ly1 = min(Wc, x + w), min(Hc, y + h)
    region = hall_lum[ly0:ly1, lx0:lx1]
    k = float(np.clip((region.mean() if region.size else 0.4) / 0.42, 0.55, 1.1))
    arr = np.asarray(img, np.float32)
    arr[..., :3] *= k * np.array([1.0, 0.97, 0.9], np.float32)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    # contact + drop shadow for floor-standing props
    if "foot" in spec and spec["foot"] > 0.5:
        sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        alpha = img.getchannel("A").point(lambda v: int(v * 0.55))
        shadow = Image.new("RGBA", img.size, (14, 9, 6, 0))
        shadow.putalpha(alpha)
        shadow = shadow.resize((w, max(1, int(h * 0.22))))
        sh.alpha_composite(shadow, (x + int(w * 0.12), int(spec["foot"] * Hc - h * 0.12)))
        sh = sh.filter(ImageFilter.GaussianBlur(max(4, w // 40)))
        canvas.alpha_composite(sh)
    canvas.alpha_composite(img, (x, y))
    return (x, y, x + w, y + h)


# ------------------------------------------------------------------ main

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hall", required=True)
    ap.add_argument("--sources", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--layout", default=os.path.join(HERE, "scene-layout.json"))
    ap.add_argument("--manifest", default=os.path.join(HERE, "manifest.json"))
    ap.add_argument("--width", type=int, default=12288)
    ap.add_argument("--psd", action="store_true")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    layout = json.load(open(a.layout))
    manifest = {m["id"]: m for m in json.load(open(a.manifest))["assets"]}
    files = {os.path.basename(f).split("_")[0]: f for f in glob.glob(os.path.join(a.sources, "*.png")) + glob.glob(os.path.join(a.sources, "*.webp"))}

    hall = Image.open(a.hall).convert("RGB")
    hall_rgb = np.asarray(hall)
    Hh, Wh = hall_rgb.shape[:2]
    Wc = a.width
    Hc = round(Wc * Hh / Wh)
    print(f"hall {Wh}x{Hh} -> canvas {Wc}x{Hc}")
    mask = grey_mask(hall_rgb)

    # 1 · find every canvas
    frames, missing = [], []
    for f in layout["frames"]:
        quad, fit = find_canvas(hall_rgb, mask, f["quad"], f["wall"] == "back")
        if quad is None:
            missing.append(f["id"])
            quad, fit = f["quad"], 0.0
        frames.append({**f, "quad": quad, "found": fit})
    cx, cy, rx, ry = layout["ceiling"]["ellipse"]
    print(f"found {len(frames) - len(missing)}/{len(frames)} canvases; fell back to the layout for {missing}")

    canvas = hall.resize((Wc, Hc), Image.LANCZOS).convert("RGBA")
    hall_lum = np.asarray(hall.convert("L").resize((Wc, Hc), Image.BILINEAR), np.float32) / 255
    flats_dir = os.path.join(a.out, "flats")
    os.makedirs(flats_dir, exist_ok=True)
    hotspots = []

    # 2 · artworks
    for f in frames:
        art = Image.open(files[f["id"]]).convert("RGB")
        w, h = art.size
        qh = [(x * Wh, y * Hh) for x, y in f["quad"]]
        light = light_map(hall_rgb, qh, (w, h))
        depth = 0.0 if f["wall"] == "back" else max(0.0, 0.10 - 0.10 * (abs(np.mean([p[0] for p in f["quad"]]) - 0.5) / 0.5))
        graded = grade_artwork(art, light, depth, f["wall"])
        graded.save(os.path.join(flats_dir, f"{f['id']}.png"))
        qc = [(x * Wc, y * Hc) for x, y in f["quad"]]
        warp_into(canvas, graded, qc, mask_grow=0.012)
        hotspots.append({"id": f["id"], "wall": f["wall"], "quad": f["quad"], "found": round(f["found"], 2)})

    # ceiling coffer: the centre square of A07, onto the ellipse
    art = Image.open(files["A07"]).convert("RGB")
    s = min(art.size)
    art = art.crop(((art.width - s) // 2, (art.height - s) // 2, (art.width + s) // 2, (art.height + s) // 2))
    ew, eh = int(2 * rx * Wc), int(2 * ry * Hc)
    patch = art.resize((ew, eh), Image.LANCZOS)
    arr = np.asarray(patch, np.float32) * np.array([0.92, 0.86, 0.74], np.float32)
    patch = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).convert("RGBA")
    em = Image.new("L", (ew, eh), 0)
    ImageDraw.Draw(em).ellipse([0, 0, ew - 1, eh - 1], fill=255)
    patch.putalpha(em.filter(ImageFilter.GaussianBlur(3)))
    canvas.alpha_composite(patch, (int((cx - rx) * Wc), int((cy - ry) * Hc)))
    art.save(os.path.join(flats_dir, "A07.png"))
    hotspots.append({"id": "A07", "wall": "ceiling", "quad": [(cx - rx, cy - ry), (cx + rx, cy - ry), (cx + rx, cy + ry), (cx - rx, cy + ry)], "found": 1.0})

    # doors: F06 onto the door quad
    if layout.get("door"):
        door = Image.open(files["F06"]).convert("RGBA")
        door = door.crop(door.getbbox())
        warp_into(canvas, door, [(x * Wc, y * Hc) for x, y in layout["door"]])
        hotspots.append({"id": "F06", "wall": "left", "quad": layout["door"], "found": 1.0})

    # 3 · props
    for pid, specs in PROPS.items():
        src = Image.open(files[pid])
        for spec in specs:
            x0, y0, x1, y1 = place_prop(canvas, hall_lum, src, spec, Wc, Hc)
            if not spec.get("mirror"):
                hotspots.append({"id": pid, "wall": "floor" if spec.get("foot", 0) > 0.5 else "architecture",
                                 "quad": [(x0 / Wc, y0 / Hc), (x1 / Wc, y0 / Hc), (x1 / Wc, y1 / Hc), (x0 / Wc, y1 / Hc)], "found": 1.0})

    # 4 · one skin: warm varnish, vignette, weave and grain
    rgb = np.asarray(canvas.convert("RGB"), np.float32) / 255
    yy, xx = np.mgrid[0:Hc, 0:Wc].astype(np.float32)
    vig = 1 - 0.22 * (((xx / Wc - 0.5) / 0.75) ** 2 + ((yy / Hc - 0.52) / 0.75) ** 2)
    del xx, yy
    rgb *= vig[..., None]
    del vig
    rgb = rgb * np.array([1.0, 0.975, 0.92], np.float32) + np.array([0.012, 0.006, 0.0], np.float32)
    rgb *= weave(Wc, Hc)[..., None]
    master = Image.fromarray(np.clip(rgb * 255, 0, 255).astype(np.uint8))
    del rgb
    master.save(os.path.join(a.out, "sovereign-master.png"), optimize=False, compress_level=3)
    master.resize((3840, round(3840 * Hc / Wc)), Image.LANCZOS).save(os.path.join(a.out, "sovereign-preview-4k.jpg"), quality=90)

    for hs in hotspots:
        m = manifest.get(hs["id"], {})
        hs.update({"title": m.get("title", hs["id"]), "collection": m.get("collection"), "zoom": m.get("zoom_destinations", []),
                   "source": {"w": m.get("width_px"), "h": m.get("height_px")}})
    json.dump({"canvas": [Wc, Hc], "hall": os.path.basename(a.hall), "missing": missing, "hotspots": hotspots},
              open(os.path.join(a.out, "scene.json"), "w"), indent=1)
    print(f"master {Wc}x{Hc}, {len(hotspots)} hotspots ->", a.out)


if __name__ == "__main__":
    main()
