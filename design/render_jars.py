"""Render near-realistic glass-jar product pictures for TiffinBox (Pantry Light).

Usage: python3 render_jars.py OUT_DIR FONT_DIR
Writes one transparent PNG per item (600x600) plus a contact sheet.
"""
import math
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT, FONTS = sys.argv[1], sys.argv[2]
S = 1200            # supersampled canvas
FINAL = 600
rng_global = np.random.default_rng(7)


def noise(shape, scale, rng):
    """Smooth value noise: random grid upscaled with bicubic filtering."""
    h, w = shape
    gh, gw = max(2, int(h / scale)), max(2, int(w / scale))
    g = (rng.random((gh, gw)) * 255).astype(np.uint8)
    im = Image.fromarray(g).resize((w, h), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32) / 255.0


def fbm(shape, rng, scales=(160, 60, 22, 8, 3), weights=(0.35, 0.25, 0.18, 0.13, 0.09)):
    out = np.zeros(shape, np.float32)
    for s, w in zip(scales, weights):
        out += noise(shape, s, rng) * w
    return out / sum(weights)


def hex2rgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32)


def rounded_mask(box, r):
    m = Image.new("L", (S, S), 0)
    ImageDraw.Draw(m).rounded_rectangle(box, r, fill=255)
    return np.asarray(m, np.float32) / 255.0


# ---------------------------------------------------------------- items
ITEMS = {
    "idli":    dict(size="L", label="Idli Batter", base="#EFE8DA", dark="#D9CDB6", kind="batter", sub="Batter"),
    "dosa":    dict(size="L", label="Dosa Batter", base="#EBDDC2", dark="#D2BE98", kind="batter", sub="Batter"),
    "vada":    dict(size="L", label="Vada Batter", base="#EADCB8", dark="#CDB98A", kind="vada", sub="Batter"),
    "coconut": dict(size="M", label="Coconut", base="#E8E4CF", dark="#C9C7A4", kind="coconut", sub="Chutney"),
    "ginger":  dict(size="M", label="Ginger", base="#8A4A22", dark="#5A2A10", kind="pachadi", sub="Pachadi", fleck="#C08A4A"),
    "tomato":  dict(size="M", label="Tomato", base="#A8321E", dark="#6E1A0E", kind="pachadi", sub="Pachadi", fleck="#E07A50"),
    "peanut":  dict(size="M", label="Peanut", base="#C49A62", dark="#9A7040", kind="peanut", sub="Chutney"),
    "karam":   dict(size="S", label="Karam Podi", base="#B5482A", dark="#7A2A14", kind="podi", sub="Podi", fleck="#E8B070"),
    "ulli":    dict(size="S", label="Ulli Karam", base="#BE5A2E", dark="#83361A", kind="podi", sub="Podi", fleck="#F0C080"),
}

# jar geometry (in supersampled px), all bottoms on the same baseline
BASE = 1110
GEOM = {
    "L": dict(w=600, h=640, fill=0.80),
    "M": dict(w=560, h=560, fill=0.78),
    "S": dict(w=520, h=500, fill=0.80),
}


def content_texture(it, mask, box, rng):
    x0, y0, x1, y1 = box
    base, dark = hex2rgb(it["base"]), hex2rgb(it["dark"])
    shp = (S, S)
    kind = it["kind"]
    if kind in ("batter", "vada"):
        n = fbm(shp, rng, scales=(220, 90, 30, 10, 4), weights=(.3, .25, .2, .15, .1))
    elif kind == "podi":
        n = fbm(shp, rng, scales=(60, 14, 6, 3, 1.6), weights=(.12, .2, .25, .25, .18))
    elif kind == "pachadi":
        n = fbm(shp, rng, scales=(140, 50, 18, 6, 3), weights=(.32, .26, .2, .14, .08))
    else:
        n = fbm(shp, rng, scales=(120, 40, 12, 5, 2.4), weights=(.2, .22, .22, .2, .16))
    t = np.clip((n - 0.25) / 0.5, 0, 1)[..., None]
    rgb = base * (1 - t * 0.85) + dark * (t * 0.85)
    if kind == "podi":  # extra coarse grain contrast
        g = noise(shp, 1.3, rng)[..., None]
        rgb = rgb * (0.82 + 0.36 * g)
    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)

    def inside(x, y):
        return mask[int(y), int(x)] > 0.9

    def scatter(count, draw_fn):
        k = 0
        tries = 0
        while k < count and tries < count * 20:
            tries += 1
            x, y = rng.uniform(x0, x1), rng.uniform(y0, y1)
            if inside(x, y):
                draw_fn(x, y)
                k += 1

    if kind == "batter":   # fermentation bubbles
        def bubble(x, y):
            r = rng.choice([2, 3, 4, 5, 7], p=[.35, .3, .2, .1, .05])
            d.ellipse((x - r, y - r, x + r, y + r), fill=tuple(int(c) for c in dark * 0.92))
            d.ellipse((x - r * .5, y - r * .7, x + r * .2, y - r * .1), fill=(250, 246, 236))
        scatter(260, bubble)
    if kind == "vada":     # coarse urad grain, green chilli, curry leaf, onion
        def grain(x, y):
            r = rng.uniform(2, 5)
            c = tuple(int(v) for v in (dark * rng.uniform(.85, 1.05)))
            d.ellipse((x - r, y - r * .8, x + r, y + r * .8), fill=c)
        scatter(900, grain)
        scatter(40, lambda x, y: d.rectangle((x, y, x + rng.uniform(6, 14), y + rng.uniform(3, 6)), fill=(70, 130, 50)))
        scatter(30, lambda x, y: d.ellipse((x, y, x + 16, y + 8), fill=(46, 100, 38)))
        scatter(30, lambda x, y: d.rectangle((x, y, x + 10, y + 4), fill=(235, 225, 205)))
    if kind == "coconut":  # mustard seeds, curry leaf bits, chilli flecks, chana dal
        scatter(70, lambda x, y: d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=(28, 22, 18)))
        scatter(30, lambda x, y: d.ellipse((x - 6, y - 4, x + 6, y + 4), fill=(222, 196, 130)))
        scatter(26, lambda x, y: d.ellipse((x, y, x + rng.uniform(10, 20), y + rng.uniform(4, 7)), fill=(60, 112, 44)))
        scatter(14, lambda x, y: d.rectangle((x, y, x + 6, y + 3), fill=(180, 52, 36)))
    if kind == "peanut":
        scatter(150, lambda x, y: d.ellipse((x - 4, y - 3, x + 4, y + 3), fill=(130, 86, 44)))
        scatter(50, lambda x, y: d.ellipse((x - 3, y - 3, x + 3, y + 3), fill=(222, 196, 145)))
        scatter(50, lambda x, y: d.rectangle((x, y, x + 6, y + 3), fill=(170, 46, 30)))
    if kind == "pachadi":  # chilli skin, seeds, oil
        fl = hex2rgb(it["fleck"])
        scatter(120, lambda x, y: d.ellipse((x - 3, y - 2, x + 4, y + 3), fill=tuple(int(c * rng.uniform(.7, 1)) for c in fl)))
        scatter(40, lambda x, y: d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=(225, 200, 150)))
        scatter(22, lambda x, y: d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=(30, 20, 15)))
    if kind == "podi":     # chana dal halves, garlic bits, chilli skin
        fl = hex2rgb(it["fleck"])
        scatter(420, lambda x, y: d.ellipse((x - 2.5, y - 2, x + 2.5, y + 2), fill=tuple(int(c * rng.uniform(.7, 1.0)) for c in fl)))
        scatter(500, lambda x, y: d.rectangle((x, y, x + 4, y + 3), fill=(120, 28, 16)))
        scatter(40, lambda x, y: d.ellipse((x - 3, y - 3, x + 3, y + 3), fill=(232, 215, 185)))
    img = img.filter(ImageFilter.GaussianBlur(0.9))
    return np.asarray(img, np.float32)


def render(key, it, font_label, font_sub):
    rng = np.random.default_rng(abs(hash(key)) % (2 ** 32))
    g = GEOM[it["size"]]
    w, h = g["w"], g["h"]
    cx = S // 2
    x0, x1 = cx - w // 2, cx + w // 2
    body_top = BASE - h
    neck_in = int(w * 0.07)
    rgba = np.zeros((S, S, 4), np.float32)

    # --- soft shadow
    sh = Image.new("L", (S, S), 0)
    ImageDraw.Draw(sh).ellipse((x0 - 30, BASE - 30, x1 + 30, BASE + 46), fill=120)
    sh = np.asarray(sh.filter(ImageFilter.GaussianBlur(28)), np.float32) / 255.0
    rgba[..., 3] = sh * 0.55
    rgba[..., :3] = np.array([60, 40, 30], np.float32)

    def over(color, alpha):
        a = alpha[..., None]
        out_a = a[..., 0] + rgba[..., 3] * (1 - a[..., 0])
        safe = np.where(out_a > 0, out_a, 1)[..., None]
        rgba[..., :3] = (color * a + rgba[..., :3] * rgba[..., 3:4] * (1 - a)) / safe
        rgba[..., 3] = out_a

    body = rounded_mask((x0, body_top, x1, BASE), int(w * 0.17))
    xs = np.arange(S, dtype=np.float32)
    u = np.clip((xs - cx) / (w / 2), -1, 1)
    cyl = np.sqrt(np.clip(1 - u ** 2, 0, 1))          # 1 in centre, 0 at edges
    shade = (0.70 + 0.30 * cyl)[None, :, None]

    # --- contents
    fill_top = int(BASE - h * g["fill"])
    cont = rounded_mask((x0 + 14, fill_top, x1 - 14, BASE - 12), int(w * 0.15))
    tex = content_texture(it, cont, (x0 + 14, fill_top, x1 - 14, BASE - 12), rng)
    # inner edge darkening and light from the upper left
    left_light = (1.06 - 0.12 * (u + 1) / 2)[None, :, None]
    tex = tex * shade * left_light
    over(np.clip(tex, 0, 255), cont)
    # surface (meniscus) seen through the glass
    surf = Image.new("L", (S, S), 0)
    ImageDraw.Draw(surf).ellipse((x0 + 16, fill_top - 22, x1 - 16, fill_top + 22), fill=255)
    surf = np.asarray(surf.filter(ImageFilter.GaussianBlur(3)), np.float32) / 255.0
    top_col = hex2rgb(it["base"]) * 1.05
    over(np.clip(top_col, 0, 255) * np.ones((S, S, 3), np.float32), surf * 0.85)
    if it["kind"] == "pachadi":   # oil sheen on top
        oil = Image.new("L", (S, S), 0)
        ImageDraw.Draw(oil).ellipse((x0 + 60, fill_top - 12, x1 - 90, fill_top + 10), fill=255)
        oil = np.asarray(oil.filter(ImageFilter.GaussianBlur(6)), np.float32) / 255.0
        over(np.array([150, 60, 20], np.float32) * np.ones((S, S, 3), np.float32), oil * 0.55)

    # --- empty glass above contents: faint cool tint
    empty = body * (1 - cont)
    over(np.array([220, 230, 232], np.float32) * np.ones((S, S, 3), np.float32), empty * 0.22)

    # --- glass walls: darker where thicker (edges) + thin outline
    edge = body * np.clip(1 - cyl / 0.35, 0, 1)[None, :]
    over(np.array([150, 160, 160], np.float32) * np.ones((S, S, 3), np.float32), edge * 0.45)
    outline = Image.new("L", (S, S), 0)
    ImageDraw.Draw(outline).rounded_rectangle((x0, body_top, x1, BASE), int(w * 0.17), outline=255, width=5)
    outline = np.asarray(outline.filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255.0
    over(np.array([120, 130, 130], np.float32) * np.ones((S, S, 3), np.float32), outline * 0.6)
    # bottom glass base: thick, bright line
    base_m = Image.new("L", (S, S), 0)
    ImageDraw.Draw(base_m).rounded_rectangle((x0 + 18, BASE - 22, x1 - 18, BASE - 6), 8, fill=255)
    base_m = np.asarray(base_m.filter(ImageFilter.GaussianBlur(3)), np.float32) / 255.0
    over(np.array([235, 240, 240], np.float32) * np.ones((S, S, 3), np.float32), base_m * 0.5)

    # --- neck, rim and lid
    neck_top = body_top - 60
    neck = rounded_mask((x0 + neck_in, neck_top, x1 - neck_in, body_top + 30), 26) * (1 - body)
    over(np.array([215, 225, 226], np.float32) * np.ones((S, S, 3), np.float32), neck * 0.32)
    rim_out = Image.new("L", (S, S), 0)
    ImageDraw.Draw(rim_out).rounded_rectangle((x0 + neck_in, neck_top, x1 - neck_in, body_top + 30), 26, outline=255, width=5)
    rim_out = np.asarray(rim_out.filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255.0
    over(np.array([120, 130, 130], np.float32) * np.ones((S, S, 3), np.float32), rim_out * 0.55)
    lid_y = neck_top - 46
    lid = rounded_mask((x0 + neck_in - 22, lid_y, x1 - neck_in + 22, neck_top + 8), 22)
    over(np.array([225, 233, 234], np.float32) * np.ones((S, S, 3), np.float32), lid * 0.42)
    lid_edge = Image.new("L", (S, S), 0)
    ImageDraw.Draw(lid_edge).rounded_rectangle((x0 + neck_in - 22, lid_y, x1 - neck_in + 22, neck_top + 8), 22, outline=255, width=5)
    lid_edge = np.asarray(lid_edge.filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255.0
    over(np.array([110, 120, 120], np.float32) * np.ones((S, S, 3), np.float32), lid_edge * 0.6)
    # knob
    kw = 70 if it["size"] != "L" else 84
    knob = Image.new("L", (S, S), 0)
    kd = ImageDraw.Draw(knob)
    kd.rounded_rectangle((cx - 22, lid_y - 40, cx + 22, lid_y + 4), 10, fill=255)
    kd.ellipse((cx - kw, lid_y - 92, cx + kw, lid_y - 26), fill=255)
    knob = np.asarray(knob.filter(ImageFilter.GaussianBlur(1)), np.float32) / 255.0
    over(np.array([222, 230, 231], np.float32) * np.ones((S, S, 3), np.float32), knob * 0.55)
    ko = Image.new("L", (S, S), 0)
    ImageDraw.Draw(ko).ellipse((cx - kw, lid_y - 92, cx + kw, lid_y - 26), outline=255, width=5)
    ko = np.asarray(ko.filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255.0
    over(np.array([110, 120, 120], np.float32) * np.ones((S, S, 3), np.float32), ko * 0.6)

    # --- label: cream oval with scalloped maroon border
    lw, lh = int(w * 0.60), int(min(h * 0.24, 150))
    ly = int(BASE - h * 0.52)
    lab = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lab)
    pts_o, pts_i = [], []
    for i in range(720):
        a = i / 720 * 2 * math.pi
        sc = 1 + 0.028 * math.cos(a * 14)
        pts_o.append((cx + lw / 2 * math.cos(a) * sc, ly + lh / 2 * math.sin(a) * sc))
        pts_i.append((cx + (lw / 2 - 14) * math.cos(a) * sc, ly + (lh / 2 - 14) * math.sin(a) * sc))
    ld.polygon(pts_o, fill=(248, 240, 222, 255))
    ld.line(pts_i + [pts_i[0]], fill=(122, 38, 30, 255), width=4)
    ld.line(pts_o + [pts_o[0]], fill=(200, 175, 140, 255), width=2)
    # name, fitted to the label width
    size = font_label.size
    f = font_label
    while f.getlength(it["label"]) > lw * 0.62 and size > 30:
        size -= 2
        f = ImageFont.truetype(f.path, size)
    tb = ld.textbbox((0, 0), it["label"], font=f)
    ld.text((cx - (tb[2] - tb[0]) / 2 - tb[0], ly - (tb[3] - tb[1]) / 2 - tb[1] - 2), it["label"], font=f, fill=(110, 30, 26, 255))
    lab_np = np.asarray(lab, np.float32)
    # curve shading so the label sits on the cylinder
    lab_rgb = lab_np[..., :3] * (0.86 + 0.14 * cyl)[None, :, None]
    over(lab_rgb, lab_np[..., 3] / 255.0)

    # --- highlights: one wide soft band, one thin sharp band (light from upper left)
    for centre, width, strength, blur in ((-0.62, 0.16, 0.55, 14), (-0.40, 0.03, 0.75, 2), (0.74, 0.05, 0.35, 4)):
        band = Image.new("L", (S, S), 0)
        bx = cx + centre * w / 2
        ImageDraw.Draw(band).rounded_rectangle((bx - width * w / 2, body_top + 40, bx + width * w / 2, BASE - 50), 30, fill=255)
        band = np.asarray(band.filter(ImageFilter.GaussianBlur(blur)), np.float32) / 255.0 * body
        over(np.array([255, 255, 255], np.float32) * np.ones((S, S, 3), np.float32), band * strength)
    for (a, b, wd) in ((-0.55, -0.3, 10),):
        hl = Image.new("L", (S, S), 0)
        ImageDraw.Draw(hl).rounded_rectangle((cx + a * w / 2, lid_y + 8, cx + b * w / 2, lid_y + 8 + wd), 5, fill=255)
        hl = np.asarray(hl.filter(ImageFilter.GaussianBlur(2)), np.float32) / 255.0
        over(np.array([255, 255, 255], np.float32) * np.ones((S, S, 3), np.float32), hl * 0.8)

    rgba[..., 3] *= 255
    # glass gloss on lid and knob
    gl = Image.new("L", (S, S), 0)
    gd = ImageDraw.Draw(gl)
    gd.ellipse((cx - kw * .7, lid_y - 86, cx - kw * .05, lid_y - 66), fill=255)
    gd.rounded_rectangle((x0 + neck_in, lid_y + 4, x1 - neck_in, lid_y + 14), 6, fill=150)
    gl = np.asarray(gl.filter(ImageFilter.GaussianBlur(3)), np.float32) / 255.0
    over(np.array([255, 255, 255], np.float32) * np.ones((S, S, 3), np.float32), gl * 0.85)
    out = Image.fromarray(np.clip(rgba, 0, 255).astype(np.uint8), "RGBA")
    # crop to content then pad to square so every jar fills its slot
    bbox = out.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    out = out.crop(bbox)
    side = max(out.size) + 40
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(out, ((side - out.width) // 2, side - out.height - 20))
    return sq.resize((FINAL, FINAL), Image.LANCZOS)


font_label = ImageFont.truetype(f"{FONTS}/Lora-BoldItalic.ttf", 78)
font_sub = ImageFont.truetype(f"{FONTS}/Jura-Medium.ttf", 30)
sheet = Image.new("RGB", (FINAL * 3, FINAL * 3), (247, 243, 236))
for i, (k, it) in enumerate(ITEMS.items()):
    img = render(k, it, font_label, font_sub)
    img.save(f"{OUT}/{k}.png")
    img.save(f"{OUT}/{k}.webp", quality=85, method=6)
    sheet.paste(img, ((i % 3) * FINAL, (i // 3) * FINAL), img)
    print("rendered", k)
sheet.save(f"{OUT}/_sheet.png")
