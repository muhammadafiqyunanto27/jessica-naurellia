"""Generate Editorial Favicons & 1200x630 Open Graph Preview Image for Jessica Naurellia."""

from __future__ import annotations

import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT_DIR = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT_DIR / "public"
ENHANCED_DIR = PUBLIC_DIR / "images" / "enhanced"
WIN_FONTS = Path(os.environ.get("WINDIR", r"C:\Windows")) / "Fonts"

# Design Palette (matches src/index.css)
IVORY = (250, 246, 244)        # #FAF6F4
BLUSH = (246, 233, 237)        # #F6E9ED
MATTE = (239, 229, 232)        # #EFE5E8
INK = (31, 23, 26)             # #1F171A
INK_SUB = (91, 73, 80)         # #5B4950
INK_MUTED = (130, 106, 115)    # #826A73
ROSE_DEEP = (143, 69, 92)      # #8F455C
ROSE_SOFT = (184, 107, 130)    # #B86B82
HAIRLINE_ROSE = (218, 187, 198)


def load_font(filename: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    path = WIN_FONTS / filename
    if path.is_file():
        return ImageFont.truetype(str(path), size=size)
    return ImageFont.load_default()


def build_monogram_master(canvas_px: int = 1024) -> Image.Image:
    """Renders crisp luxury 'JN' editorial monogram at high resolution."""
    img = Image.new("RGBA", (canvas_px, canvas_px), (*IVORY, 255))
    draw = ImageDraw.Draw(img)

    # Soft blush subtle corner glow band on right edge
    draw.rectangle([int(canvas_px * 0.52), 0, canvas_px, canvas_px], fill=(*BLUSH, 255))

    # Minimal inner rose frame
    pad = int(canvas_px * 0.055)
    border_w = max(2, int(canvas_px * 0.018))
    draw.rectangle(
        [pad, pad, canvas_px - pad, canvas_px - pad],
        outline=(*ROSE_SOFT, 190),
        width=border_w,
    )

    f_j = load_font("GARA.TTF", int(canvas_px * 0.48))
    f_n = load_font("GARAIT.TTF", int(canvas_px * 0.48))

    # Draw crisp 'J' (deep ink) + italic 'N' (deep rose) centered visually
    j_txt = "J"
    n_txt = "N"
    jb = draw.textbbox((0, 0), j_txt, font=f_j)
    nb = draw.textbbox((0, 0), n_txt, font=f_n)
    jw, jh = jb[2] - jb[0], jb[3] - jb[1]
    nw, nh = nb[2] - nb[0], nb[3] - nb[1]

    gap = int(canvas_px * 0.025)
    total_w = jw + gap + nw
    start_x = (canvas_px - total_w) // 2

    j_y = (canvas_px - jh) // 2 - jb[1] - int(canvas_px * 0.035)
    n_y = (canvas_px - nh) // 2 - nb[1] + int(canvas_px * 0.005)

    draw.text((start_x - jb[0], j_y), j_txt, font=f_j, fill=(*INK, 255))
    draw.text((start_x + jw + gap - nb[0], n_y), n_txt, font=f_n, fill=(*ROSE_DEEP, 255))

    # Small diamond accent at bottom center
    cx = canvas_px // 2
    cy = canvas_px - int(canvas_px * 0.14)
    d = int(canvas_px * 0.024)
    draw.polygon([(cx, cy - d), (cx + d, cy), (cx, cy + d), (cx - d, cy)], fill=(*ROSE_DEEP, 220))
    return img


def generate_favicons() -> None:
    master = build_monogram_master(1024)

    png_targets = [
        ("favicon-16x16.png", 16),
        ("favicon-32x32.png", 32),
        ("apple-touch-icon.png", 180),
        ("android-chrome-192x192.png", 192),
        ("android-chrome-512x512.png", 512),
    ]
    for name, size in png_targets:
        resized = master.resize((size, size), Image.Resampling.LANCZOS)
        resized.save(PUBLIC_DIR / name, format="PNG", optimize=True)

    # Multi-resolution favicon.ico (16, 32, 48)
    master.save(
        PUBLIC_DIR / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )


def place_contained_photo(
    canvas: Image.Image,
    photo_path: Path,
    box: tuple[int, int, int, int],
    matte_color: tuple[int, int, int],
    inset: int = 8,
) -> None:
    x0, y0, x1, y1 = box
    draw = ImageDraw.Draw(canvas)
    draw.rectangle([x0, y0, x1, y1], fill=matte_color)

    with Image.open(photo_path) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
        avail_w = (x1 - x0) - inset * 2
        avail_h = (y1 - y0) - inset * 2
        img_ratio = im.width / float(im.height)
        box_ratio = avail_w / float(avail_h)

        if img_ratio > box_ratio:
            tw = avail_w
            th = max(1, int(round(tw / img_ratio)))
        else:
            th = avail_h
            tw = max(1, int(round(th * img_ratio)))

        resized = im.resize((tw, th), Image.Resampling.LANCZOS)
        px = x0 + inset + (avail_w - tw) // 2
        py = y0 + inset + (avail_h - th) // 2
        canvas.paste(resized, (px, py))


def wrap_lines(
    draw: ImageDraw.ImageDraw,
    text: str,
    font: ImageFont.FreeTypeFont | ImageFont.ImageFont,
    max_w: int,
) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = words[0]
    for w in words[1:]:
        cand = f"{cur} {w}"
        if draw.textlength(cand, font=font) <= max_w:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def generate_og_preview() -> None:
    W, H = 1200, 630
    canvas = Image.new("RGB", (W, H), IVORY)
    draw = ImageDraw.Draw(canvas)

    # Right soft blush panel behind photography
    split_x = 638
    draw.rectangle([split_x, 0, W, H], fill=BLUSH)

    # Crisp editorial border rule inset
    draw.rectangle([28, 28, W - 28, H - 28], outline=HAIRLINE_ROSE, width=1)

    # Fonts
    f_kicker = load_font("segoeuib.ttf", 14)
    f_name = load_font("GARA.TTF", 92)
    f_name_it = load_font("GARAIT.TTF", 92)
    f_roles = load_font("segoeuib.ttf", 16)
    f_desc = load_font("segoeui.ttf", 20)
    f_meta_lbl = load_font("segoeui.ttf", 13)
    f_meta_val = load_font("GARA.TTF", 22)

    lx = 66
    text_max_w = split_x - lx - 44

    # Top kicker
    draw.text((lx, 74), "OFFICIAL PORTFOLIO  ·  BEKASI – JAKARTA", font=f_kicker, fill=ROSE_DEEP)
    draw.line([(lx, 102), (split_x - 48, 102)], fill=HAIRLINE_ROSE, width=1)

    # Staggered display name
    draw.text((lx, 132), "Jessica", font=f_name, fill=INK)
    draw.text((lx + 64, 218), "Naurellia", font=f_name_it, fill=ROSE_DEEP)

    # Subtle rose rule + role line
    draw.line([(lx, 336), (lx + 140, 336)], fill=ROSE_SOFT, width=2)
    draw.text(
        (lx, 356),
        "MODEL  ·  MUSE  ·  HOST LIVE  ·  ARTIST  ·  INFLUENCER  ·  AFFILIATE",
        font=f_roles,
        fill=ROSE_DEEP,
    )

    desc = "Fashion catalog, beauty campaign, live streaming hosting & brand collaboration portfolio."
    dy = 398
    for line in wrap_lines(draw, desc, f_desc, text_max_w):
        draw.text((lx, dy), line, font=f_desc, fill=INK_SUB)
        dy += 28

    # Bottom vital specs + social handles strip
    footer_top = 496
    draw.line([(lx, footer_top), (split_x - 48, footer_top)], fill=HAIRLINE_ROSE, width=1)

    specs = [
        ("MEASUREMENTS", "160 cm  ·  46 kg"),
        ("INSTAGRAM", "@jsscllia"),
        ("TIKTOK", "@jejessii.n"),
    ]
    col_xs = [lx, lx + 204, lx + 356]
    for idx, (lbl, val) in enumerate(specs):
        sx = col_xs[idx]
        if idx > 0:
            draw.line([(sx - 18, footer_top + 12), (sx - 18, footer_top + 60)], fill=HAIRLINE_ROSE, width=1)
        draw.text((sx, footer_top + 14), lbl, font=f_meta_lbl, fill=INK_MUTED)
        draw.text((sx, footer_top + 34), val, font=f_meta_val, fill=INK)

    # Right Dual Uncropped Portraits (Exact Proportional Frames)
    place_contained_photo(
        canvas,
        ENHANCED_DIR / "comcard-pink-closeup.webp",
        (split_x + 28, 72, split_x + 298, 558),
        MATTE,
        inset=6,
    )
    place_contained_photo(
        canvas,
        ENHANCED_DIR / "hero-pink-umbrella.webp",
        (split_x + 314, 240, W - 52, 558),
        IVORY,
        inset=6,
    )

    out_path = PUBLIC_DIR / "og-preview.jpg"
    canvas.save(out_path, format="JPEG", quality=88, optimize=True, progressive=True)


if __name__ == "__main__":
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    generate_favicons()
    generate_og_preview()
    og_kb = (PUBLIC_DIR / "og-preview.jpg").stat().st_size / 1024
    ico_kb = (PUBLIC_DIR / "favicon.ico").stat().st_size / 1024
    print(f"Generated favicons (favicon.ico={ico_kb:.1f} KB) and og-preview.jpg ({og_kb:.1f} KB)")
