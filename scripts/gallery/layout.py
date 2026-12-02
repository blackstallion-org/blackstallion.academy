"""The Sovereign Gallery's geometry (owner, 1 Dec 2026): one source for the guide sent to Gemini and for the composite.

All positions are canvas-normalised (0..1 across, 0..1 down) on a 16:9 canvas, one-point perspective.
    python3 scripts/gallery/layout.py <out-dir>      writes scene-layout.json and guide.png (the blockout Gemini paints over)
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw

W, H = 16, 9                     # aspect units
VP = (0.5, 0.55)                 # vanishing point
BACK = (0.25, 0.16, 0.75, 0.78)  # back wall x0, y0, x1, y1 (y1 = floor line)

def line_x(p, x):
    """Where the ray from VP through p meets the vertical x."""
    t = (x - VP[0]) / (p[0] - VP[0])
    return (x, VP[1] + (p[1] - VP[1]) * t)

def wall_quad(side):
    """Side wall as a quad in image space: near-floor, far-floor, far-top, near-top."""
    x0, y0, x1, y1 = BACK
    if side == "left":
        far_top, far_floor = (x0, y0), (x0, y1)
        return [line_x(far_floor, 0.0), far_floor, far_top, line_x(far_top, 0.0)]
    far_top, far_floor = (x1, y0), (x1, y1)
    return [line_x(far_floor, 1.0), far_floor, far_top, line_x(far_top, 1.0)]

def homography(src, dst):
    A = []
    for (x, y), (u, v) in zip(src, dst):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y, -u], [0, 0, 0, x, y, 1, -v * x, -v * y, -v]]
    _, _, vt = np.linalg.svd(np.array(A, float))
    return vt[-1].reshape(3, 3) / vt[-1][-1]

def apply(Hm, pts):
    out = []
    for x, y in pts:
        p = Hm @ [x, y, 1]
        out.append((p[0] / p[2], p[1] / p[2]))
    return out

# Wall-plane coordinates for the side walls: u = 0 near (canvas edge) .. 1 far (back corner), v = 0 floor .. 1 cornice.
# Real proportions: the wall plane is DEPTH long and 1 high; a frame of aspect a needs width a·h·(1/DEPTH) in u.
DEPTH = 2.2
WALL_SQ = [(0, 0), (1, 0), (1, 1), (0, 1)]

def side_frames(side, ids, cols, u0, u1, tiers, door=None):
    Hm = homography(WALL_SQ, wall_quad(side))
    out = []
    gap = 0.035
    colw = (u1 - u0 - gap * (cols - 1)) / cols
    k = 0
    for t, (v0, v1) in enumerate(tiers):
        for c in range(cols):
            if k >= len(ids):
                break
            aid, aspect = ids[k]
            # fit the frame in the cell keeping its aspect (cell is colw·DEPTH wide, (v1-v0) high in wall units)
            cw, ch = colw * DEPTH, (v1 - v0)
            fw, fh = (cw, cw / aspect) if cw / aspect <= ch else (ch * aspect, ch)
            cu = u0 + c * (colw + gap) + colw / 2
            cv = (v0 + v1) / 2
            du, dv = fw / DEPTH / 2, fh / 2
            uu = [cu - du, cu + du] if side == "left" else [cu - du, cu + du]
            quad = apply(Hm, [(uu[0], cv - dv), (uu[1], cv - dv), (uu[1], cv + dv), (uu[0], cv + dv)])
            # image-space order: top-left, top-right, bottom-right, bottom-left (as seen)
            tl, tr, br, bl = quad[3], quad[2], quad[1], quad[0]
            if side == "right":
                tl, tr, br, bl = quad[2], quad[3], quad[0], quad[1]
            out.append({"id": aid, "wall": side, "quad": [tl, tr, br, bl]})
            k += 1
    door_q = None
    if door:
        (du0, du1, dv1) = door
        q = apply(Hm, [(du0, 0), (du1, 0), (du1, dv1), (du0, dv1)])
        door_q = [q[3], q[2], q[1], q[0]] if side == "left" else [q[2], q[3], q[0], q[1]]
    return out, door_q

LAND, PORT = 1376 / 768, 896 / 1200

def back_frames():
    """Salon hang on the frontal back wall, in wall pixels of a 6144 x 4258 wall, mapped to the canvas."""
    x0, y0, x1, y1 = BACK
    WW, WH = 6144, 4258
    rows = [
        # (y_top, height, [(id, aspect)]) ; widths follow from height and aspect, the row is centred
        (420, 560, [("B08", PORT), ("A02", LAND), ("A03", LAND), ("A04", LAND), ("A05", LAND), ("B10", PORT)]),
        (1200, None, None),  # the middle tier is laid out by hand below
        (2720, 470, [("B02", LAND), ("B03", LAND), ("B06", LAND), ("B07", LAND), ("B09", LAND), ("A08", LAND)]),
    ]
    out = []
    def put(aid, x, y, w, h):
        out.append({"id": aid, "wall": "back", "quad": [
            (x0 + (x / WW) * (x1 - x0), y0 + (y / WH) * (y1 - y0)), (x0 + ((x + w) / WW) * (x1 - x0), y0 + (y / WH) * (y1 - y0)),
            (x0 + ((x + w) / WW) * (x1 - x0), y0 + ((y + h) / WH) * (y1 - y0)), (x0 + (x / WW) * (x1 - x0), y0 + ((y + h) / WH) * (y1 - y0))]})
    for ytop, h, items in rows:
        if items is None:
            continue
        ws = [h * a for _, a in items]
        gap = 140
        total = sum(ws) + gap * (len(ws) - 1)
        x = (WW - total) / 2
        for (aid, a), w in zip(items, ws):
            put(aid, x, ytop + (h - w / a) / 2, w, w / a)
            x += w + gap
    # middle tier: A01 / A06 stacked | B01 | 00 | B04 | B05
    cy, ch = 1180, 1360
    cw = 2160
    cx = (WW - cw) / 2
    put("00", cx, cy + (ch - cw / LAND) / 2, cw, cw / LAND)
    pw = ch * 0.78 * PORT * 1.25 / 1.25
    ph = pw / PORT
    put("B01", cx - 150 - pw, cy + (ch - ph) / 2, pw, ph)
    put("B04", cx + cw + 150, cy + (ch - ph) / 2, pw, ph)
    sw = cx - 150 - pw - 150 - 150   # remaining width on each side, minus the outer margin
    lw, lh = sw, sw / LAND
    put("A01", 150, cy + ch / 2 - lh - 60, lw, lh)
    put("A06", 150, cy + ch / 2 + 60, lw, lh)
    bh = min(ch, sw / PORT)
    put("B05", WW - 150 - bh * PORT, cy + (ch - bh) / 2, bh * PORT, bh)
    return out

def ceiling():
    # A07: an oval coffer, a foreshortened circle in the vault above the back wall
    return {"id": "A07", "wall": "ceiling", "ellipse": (0.5, 0.075, 0.105, 0.052)}

def scene():
    tiers = [(0.66, 0.88), (0.40, 0.62), (0.14, 0.36)]
    left_ids = [("C01", LAND), ("C02", PORT), ("C03", PORT), ("C04", LAND), ("C05", LAND), ("C06", PORT), ("C07", LAND), ("C08", LAND),
                ("E01", PORT), ("E02", LAND), ("E03", LAND), ("E04", LAND)]
    right_ids = [("D01", LAND), ("D02", LAND), ("D03", LAND), ("D04", LAND), ("D05", LAND), ("D06", PORT), ("D07", LAND), ("D08", LAND),
                 ("E05", PORT), ("E06", LAND), ("E07", LAND), ("E08", PORT)]
    left, door = side_frames("left", left_ids, 4, 0.36, 0.82, tiers, door=(0.86, 0.97, 0.62))
    right, _ = side_frames("right", right_ids, 4, 0.36, 0.97, tiers)
    return {"aspect": [W, H], "vp": VP, "back": BACK, "walls": {"left": wall_quad("left"), "right": wall_quad("right")},
            "frames": back_frames() + left + right, "ceiling": ceiling(), "door": door}

def guide(sc, w=1376, h=768):
    im = Image.new("RGB", (w, h), (52, 36, 28))
    d = ImageDraw.Draw(im)
    P = lambda pts: [(x * w, y * h) for x, y in pts]
    x0, y0, x1, y1 = sc["back"]
    # floor, ceiling, walls
    d.polygon(P([(0, 1), (1, 1), (x1, y1), (x0, y1)]), fill=(120, 78, 50))
    d.polygon(P([(0, 0), (1, 0), (x1, y0), (x0, y0)]), fill=(92, 64, 40))
    d.polygon(P(sc["walls"]["left"]), fill=(98, 30, 40))
    d.polygon(P(sc["walls"]["right"]), fill=(98, 30, 40))
    d.rectangle([x0 * w, y0 * h, x1 * w, y1 * h], fill=(108, 34, 44))
    cx, cy, rx, ry = sc["ceiling"]["ellipse"]
    d.ellipse([(cx - rx) * w - 6, (cy - ry) * h - 4, (cx + rx) * w + 6, (cy + ry) * h + 4], fill=(176, 132, 64))
    d.ellipse([(cx - rx) * w, (cy - ry) * h, (cx + rx) * w, (cy + ry) * h], fill=(128, 128, 128))
    if sc["door"]:
        d.polygon(P(sc["door"]), fill=(60, 34, 20))
    for f in sc["frames"]:
        q = P(f["quad"])
        c = np.mean(q, axis=0)
        grow = [((x - c[0]) * 1.10 + c[0], (y - c[1]) * 1.10 + c[1]) for x, y in q]
        d.polygon(grow, fill=(184, 140, 62))
        d.polygon(q, fill=(128, 128, 128))
    return im

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    sc = scene()
    json.dump(sc, open(os.path.join(out, "scene-layout.json"), "w"), indent=1)
    guide(sc).save(os.path.join(out, "guide.png"))
    print(len(sc["frames"]), "frames +", "A07 ceiling")
