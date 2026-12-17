#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL, reflecting the
real carnival-purple costume-table UI (swatches + phase ribbons)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
W, H = 1180, 700
BG = (22, 11, 46)
CARD = (44, 28, 84)
TEXT = (245, 240, 255)
MUTED = (205, 190, 242)
YELLOW = (250, 204, 21)
SWATCHES = [(124, 58, 237), (244, 114, 182), (250, 204, 21),
            (34, 211, 238), (163, 230, 53), (255, 247, 237)]
PHASES = [("Listen & credit", 10, (167, 139, 250)),
          ("Design & palette", 15, (244, 114, 182)),
          ("Make costumes & props", 45, (124, 58, 237)),
          ("Rehearse & accessibility", 10, (34, 211, 238)),
          ("Celebrate & wrap up", 20, (250, 204, 21))]


def font(size, bold=False):
    names = ["DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"]
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
        for name in names:
            try:
                return ImageFont.truetype(base + name, size)
            except OSError:
                pass
    return ImageFont.load_default()


def frame(step=10):
    """step 0..10 controls how much of the table is revealed (for the GIF)."""
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([760, -260, 1320, 260], fill=(76, 29, 149, 90))
    d.ellipse([-220, 380, 320, 860], fill=(131, 24, 67, 70))
    d.rounded_rectangle([36, 30, 330, 66], 18, outline=(255, 255, 255, 70))
    d.text((54, 40), "ARA 1369 · costume table", font=font(17), fill=TEXT)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 980 + i * 62
        d.rounded_rectangle([x, 30, x + 52, 66], 18,
                            fill=(244, 114, 182) if i == 0 else None,
                            outline=(255, 255, 255, 90))
        d.text((x + 14, 40), lang, font=font(16, True),
               fill=(42, 10, 30) if i == 0 else TEXT)
    d.text((36, 84), "Popular Festival Atelier", font=font(46, True), fill=TEXT)
    d.text((36, 140), "Phases, budget, reused materials, palette and accessibility — one table.",
           font=font(19), fill=MUTED)
    d.rounded_rectangle([36, 176, 1144, 222], 12, fill=(34, 211, 238, 26))
    d.rectangle([36, 176, 42, 222], fill=(34, 211, 238))
    d.text((58, 188), "Inspiration is not copying — credit and consult the communities of origin.",
           font=font(18), fill=(217, 246, 253))
    # Swatch card (left)
    d.rounded_rectangle([36, 244, 520, 640], 22, fill=CARD + (200,),
                        outline=(255, 255, 255, 45))
    d.text((60, 264), "Fabric & colour swatches", font=font(20, True), fill=TEXT)
    shown = max(0, min(len(SWATCHES), step - 1))
    for i, c in enumerate(SWATCHES[:shown]):
        x = 60 + (i % 3) * 148
        y = 306 + (i // 3) * 150
        d.rounded_rectangle([x, y, x + 128, y + 128], 14, fill=c,
                            outline=YELLOW if i == 2 else (255, 255, 255, 90),
                            width=4 if i == 2 else 2)
        for k in range(-4, 8):
            d.line([x + k * 24, y + 128, x + k * 24 + 60, y],
                   fill=(255, 255, 255, 36), width=5)
    if step >= 8:
        d.text((60, 612), "#FACC15 · light tone", font=font(18, True), fill=YELLOW)
    # Numbers + ribbons (right)
    d.rounded_rectangle([544, 244, 1144, 640], 22, fill=CARD + (200,),
                        outline=(255, 255, 255, 45))
    nums = [("85/100", "Readiness"), ("80", "Budget / participant"),
            ("62.5%", "Material reuse")]
    for i, (v, lab) in enumerate(nums):
        x = 568 + i * 196
        if step >= 3 + i:
            d.text((x, 264), v, font=font(36, True), fill=YELLOW)
            d.text((x, 310), lab, font=font(15), fill=MUTED)
    d.text((568, 352), "Phase ribbons", font=font(20, True), fill=TEXT)
    for i, (lab, pct, c) in enumerate(PHASES):
        y = 392 + i * 48
        d.text((568, y), lab, font=font(16), fill=TEXT)
        d.text((1064, y), f"{pct}%", font=font(16, True), fill=TEXT)
        d.rounded_rectangle([568, y + 22, 1120, y + 38], 8, fill=(255, 255, 255, 28))
        if step >= 5 + i:
            d.rounded_rectangle([568, y + 22, 568 + int(552 * pct / 50), y + 38], 8, fill=c)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    frame(10).save(ASSETS / "print.png")
    frames = [frame(s) for s in range(0, 11)] + [frame(10)] * 4
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=260, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
