"""Editorial Portfolio & CV PDF Generator for Jessica Naurellia.

Builds a cohesive, print-ready A4 fashion portfolio & CV document styled to
match the website's Warm Ivory, Soft Blush, Dusty Rose, and Garamond editorial
identity using PyMuPDF (pymupdf) and Pillow (PIL).
"""

from __future__ import annotations

import io
import os
import shutil
from pathlib import Path
from typing import Iterable

import pymupdf
from PIL import Image, ImageOps

# ---------------------------------------------------------------------------
# Paths & Output
# ---------------------------------------------------------------------------
ROOT_DIR = Path(__file__).resolve().parent.parent
IMAGES_DIR = ROOT_DIR / "public" / "images" / "enhanced"
PUBLIC_PDF = ROOT_DIR / "public" / "Jessica-Naurellia-CV-Portfolio.pdf"
ROOT_PDF = ROOT_DIR / "Jessica-Naurellia-CV-Portfolio.pdf"

# ---------------------------------------------------------------------------
# Page Geometry (A4 Portrait in PostScript points)
# ---------------------------------------------------------------------------
PAGE_W = 595.28
PAGE_H = 841.89
MARGIN_X = 44.0
CONTENT_W = PAGE_W - (MARGIN_X * 2)
HEADER_Y = 34.0
TOP_START_Y = 66.0
FOOTER_Y = PAGE_H - 30.0
BOTTOM_LIMIT_Y = PAGE_H - 52.0

# ---------------------------------------------------------------------------
# Design Tokens (Matching src/index.css)
# ---------------------------------------------------------------------------
COL_IVORY = (0.980, 0.965, 0.957)      # #FAF6F4
COL_PORCELAIN = (1.000, 1.000, 1.000)  # #FFFFFF
COL_BLUSH = (0.965, 0.914, 0.929)      # #F6E9ED
COL_MATTE = (0.937, 0.898, 0.910)      # #EFE5E8
COL_MATTE_DEEP = (0.925, 0.867, 0.886) # #ECDDE2
COL_INK = (0.122, 0.090, 0.102)        # #1F171A
COL_INK_SUB = (0.357, 0.286, 0.314)    # #5B4950
COL_INK_MUTED = (0.510, 0.416, 0.451)  # #826A73
COL_ROSE_DEEP = (0.561, 0.271, 0.361)  # #8F455C
COL_ROSE_SOFT = (0.722, 0.420, 0.510)  # #B86B82
COL_HAIRLINE = (0.886, 0.839, 0.855)   # ~rgba(31,23,26,0.12) on ivory
COL_HAIRLINE_ROSE = (0.867, 0.757, 0.792)

# ---------------------------------------------------------------------------
# Font Registration (Embedded TrueType System Fonts)
# ---------------------------------------------------------------------------
WIN_FONTS = Path(os.environ.get("WINDIR", r"C:\Windows")) / "Fonts"

FONT_FILES = {
    "serif_reg": WIN_FONTS / "GARA.TTF",
    "serif_ital": WIN_FONTS / "GARAIT.TTF",
    "serif_bold": WIN_FONTS / "GARABD.TTF",
    "sans_reg": WIN_FONTS / "segoeui.ttf",
    "sans_bold": WIN_FONTS / "segoeuib.ttf",
}

FALLBACK_BUILTIN = {
    "serif_reg": "times",
    "serif_ital": "tiit",
    "serif_bold": "tibo",
    "sans_reg": "helv",
    "sans_bold": "hebo",
}


class FontRegistry:
    """Loads and measures embedded TTF fonts cleanly across every page."""

    def __init__(self) -> None:
        self.paths: dict[str, str | None] = {}
        self.measurers: dict[str, pymupdf.Font] = {}
        for key, path in FONT_FILES.items():
            if path.is_file():
                self.paths[key] = str(path)
                self.measurers[key] = pymupdf.Font(fontfile=str(path))
            else:
                self.paths[key] = None
                self.measurers[key] = pymupdf.Font(FALLBACK_BUILTIN[key])

    def register_on_page(self, page: pymupdf.Page) -> dict[str, str]:
        mapping: dict[str, str] = {}
        for key, path in self.paths.items():
            if path:
                page.insert_font(fontname=key, fontfile=path)
                mapping[key] = key
            else:
                mapping[key] = FALLBACK_BUILTIN[key]
        return mapping

    def text_width(self, key: str, text: str, size: float) -> float:
        return self.measurers[key].text_length(text, fontsize=size)

    def wrap_lines(self, key: str, text: str, size: float, max_w: float) -> list[str]:
        words = text.split()
        if not words:
            return []
        lines: list[str] = []
        current = words[0]
        for word in words[1:]:
            candidate = f"{current} {word}"
            if self.text_width(key, candidate, size) <= max_w:
                current = candidate
            else:
                lines.append(current)
                current = word
        lines.append(current)
        return lines


# ---------------------------------------------------------------------------
# Verified Portfolio & CV Data (Mirrors src/data/portfolio.ts + Source PDFs)
# ---------------------------------------------------------------------------
PROFILE = {
    "name": "Jessica Naurellia",
    "first_name": "Jessica",
    "last_name": "Naurellia",
    "tagline": "Model · Talent · Muse · Content Creator · Affiliator",
    "roles": ["Model", "Talent", "Muse", "Content Creator", "Affiliator"],
    "location": "Bekasi – Jakarta",
    "birth_date": "15 Oktober 2007",
    "stats": {
        "height": "160 cm",
        "weight": "46 kg",
        "brands": "6+ Brands",
    },
    "bio": (
        "Pribadi yang disiplin dan tepat waktu dengan ambisi kuat untuk terus berkembang "
        "dan tidak mudah menyerah. Terbiasa melangkah keluar dari zona nyaman, memandang "
        "setiap tantangan sebagai proses bertumbuh, dan berkomitmen menghadirkan hasil terbaik "
        "di depan kamera—baik dalam produksi katalog, live streaming commerce, maupun kolaborasi "
        "kreatif bersama tim."
    ),
    "hero_primary": "comcard-pink-closeup.webp",
    "hero_secondary": "hero-pink-umbrella.webp",
    "about_primary": "portrait-stairs.webp",
    "about_secondary": "portrait-pink-selfie.webp",
    "contacts": {
        "wa_booking": {
            "label": "Booking & Collaboration",
            "display": "0822-2005-8800",
            "uri": "https://wa.me/6282220058800",
        },
        "wa_direct": {
            "label": "Direct Line (CV)",
            "display": "+62 852 1616 7543",
            "uri": "https://wa.me/6285216167543",
        },
        "email": {
            "label": "Email",
            "display": "jessnau15@gmail.com",
            "uri": "mailto:jessnau15@gmail.com",
        },
        "instagram": {
            "label": "Instagram",
            "display": "@jsscllia",
            "uri": "https://instagram.com/jsscllia",
        },
        "tiktok": {
            "label": "TikTok",
            "display": "@jejessii.n",
            "uri": "https://tiktok.com/@jejessii.n",
        },
        "linkedin": {
            "label": "LinkedIn",
            "display": "in/jessicanaurellia",
            "uri": "https://www.linkedin.com/in/jessicanaurellia-492a113b2/",
        },
    },
}

EDUCATION = [
    {
        "period": "2025 – Sekarang",
        "institution": "Trisakti School of Management",
        "level": "Higher Education · Business & Management",
        "notes": "Aktif di organisasi kemahasiswaan serta dipercaya sebagai MC acara kampus.",
    },
    {
        "period": "2022 – 2025",
        "institution": "SMA Marsudirini Bekasi",
        "level": "Senior High School",
        "notes": "",
    },
    {
        "period": "2019 – 2022",
        "institution": "SMP Pax Ecclesia",
        "level": "Junior High School",
        "notes": "",
    },
]

BRANDS = [
    {"name": "Meibie Beauty (Vilmei)", "category": "Beauty & Fragrance"},
    {"name": "Ambrogio Couture", "category": "Fashion Catalog"},
    {"name": "Baree Official", "category": "Apparel & Basics"},
    {"name": "Harlette", "category": "Skincare Affiliate"},
    {"name": "Make It Makarizo", "category": "Fragrance & Hair"},
    {"name": "BW Wedding", "category": "Wedding Organizer"},
]

EXPERIENCES = [
    {
        "period": "2026 – Sekarang",
        "role": "Wedding Organizer",
        "org": "BW Wedding",
        "type": "Event Operations",
        "highlights": [
            "Mengelola dan membantu pelaksanaan acara pernikahan secara terstruktur dan tepat waktu.",
            "Berkoordinasi aktif dengan tim internal, klien, serta berbagai vendor acara.",
        ],
    },
    {
        "period": "Ongoing",
        "role": "Live Host & Content Creator (Freelance)",
        "org": "Various Beauty, Fragrance & Fashion Brands",
        "type": "Live Commerce & UGC",
        "highlights": [
            "Menjadi host live streaming untuk mempromosikan produk skincare, parfum, dan fashion secara mandiri maupun tim.",
            "Berinteraksi aktif dengan audiens, menjelaskan detail & keunggulan produk, serta mendorong peningkatan engagement dan penjualan.",
        ],
    },
    {
        "period": "Campaign & Affiliate",
        "role": "Brand Collaboration & Affiliator",
        "org": "Meibie Beauty (Vilmei)",
        "type": "Beauty & Perfume",
        "highlights": [
            "Memproduksi konten review parfum dan gift set sesuai brief brand serta deadline.",
            "Mengarahkan audiens ke tautan afiliasi dengan storytelling visual yang persuasif.",
        ],
    },
    {
        "period": "Lookbook & Reels",
        "role": "Model Katalog & Fashion Muse",
        "org": "Ambrogio Couture",
        "type": "Fashion Modeling",
        "highlights": [
            "Menjadi model foto produk untuk kebutuhan katalog, lookbook Instagram, dan TikTok fashion.",
            "Membawakan beragam arahan gaya busana mulai dari chic monochrome hingga feminine pastel.",
        ],
    },
    {
        "period": "Brand Campaign",
        "role": "Content Creator",
        "org": "Baree Official",
        "type": "Short-Form Video",
        "highlights": [
            "Membuat konten kreatif TikTok untuk promosi produk seamless essentials dan meningkatkan brand awareness.",
            "Mengolah hook, copywriting visual, serta penyampaian dialog di depan kamera.",
        ],
    },
    {
        "period": "Skincare Campaign",
        "role": "Affiliate Marketer",
        "org": "Harlette",
        "type": "Affiliate Content",
        "highlights": [
            "Menghasilkan konten promosi skincare yang selaras dengan brief dan kebutuhan kampanye brand.",
        ],
    },
    {
        "period": "TikTok Review",
        "role": "Affiliate Marketer",
        "org": "Make It Makarizo",
        "type": "Fragrance Content",
        "highlights": [
            "Membuat konten TikTok berupa review jujur dan promosi produk parfum.",
        ],
    },
    {
        "period": "2025 – Sekarang",
        "role": "MC & Campus Organization",
        "org": "Trisakti School of Management",
        "type": "Public Speaking",
        "highlights": [
            "Aktif berkontribusi dalam kegiatan organisasi kemahasiswaan.",
            "Bertugas sebagai Master of Ceremony (MC) untuk berbagai acara kampus.",
        ],
    },
]

HARD_SKILLS = [
    "On-Camera Performance",
    "Content Creation (TikTok & IG)",
    "Live Streaming Hosting",
    "Basic Photo & Video Editing",
    "Social Media Content Planning",
    "Social Media Marketing Awareness",
    "Visual Branding Sense",
    "Fashion & Creative Direction",
    "Script Reading",
    "Dialogue Delivery & Voice Projection",
    "Copywriting",
]

SOFT_SKILLS = [
    "Strong Communication Skills",
    "Public Speaking & Presentation",
    "Creative Thinking & Concepting",
    "Time & Task Management",
    "Collaborative Teamwork",
    "Fast Adaptability",
    "Detail-Oriented",
    "Problem Solving",
    "Continuous Learning Mindset",
]

FEATURED_CAMPAIGN = {
    "title": "Day in The Life x Meibie",
    "brand": "Meibie Beauty (Vilmei)",
    "role": "Kolaborator TikTok",
    "platform": "TikTok Collab",
    "image": "proj-meibie-vlog.webp",
    "description": "Konten kolaborasi resmi TikTok bersama @meibie.beauty dengan storytelling keseharian.",
}

LOOKBOOK_PORTRAITS = [
    {
        "title": "Angel Baby & Yummy Perfume",
        "brand": "Meibie Beauty (Vilmei)",
        "platform": "Campaign Shoot",
        "image": "proj-meibie-set-2.webp",
    },
    {
        "title": "Icy Pink Pantone OOTD",
        "brand": "Ambrogio Couture",
        "platform": "TikTok OOTD",
        "image": "proj-ambrogio-blue-peplum.webp",
    },
    {
        "title": "Baby Pink Collar Blouse",
        "brand": "Ambrogio Couture",
        "platform": "TikTok Lookbook",
        "image": "proj-ambrogio-pink-collar.webp",
    },
    {
        "title": "Elodie Cardigan Duo",
        "brand": "Ambrogio Couture",
        "platform": "Instagram Feed",
        "image": "proj-ambrogio-duo-stairs.webp",
    },
    {
        "title": "Payday Self-Reward",
        "brand": "Baree Official",
        "platform": "TikTok Video",
        "image": "proj-baree-self-reward.webp",
    },
]

ARCHIVE_PLATES = [
    {
        "title": "Pink Blazer & Plaid Skirt",
        "brand": "Meibie Beauty (Vilmei)",
        "platform": "Social Campaign",
        "image": "proj-meibie-white-lace.webp",
        "description": "Styling blazer pink dan platform heels untuk menghadirkan karakter feminin yang playful.",
    },
    {
        "title": "White Lace — Angel Baby",
        "brand": "Meibie Beauty (Vilmei)",
        "platform": "Product Feature",
        "image": "proj-meibie-pink-blazer.webp",
        "description": "Konsep busana lace putih lembut untuk menonjolkan karakter aroma manis dan elegan.",
    },
    {
        "title": "Sky Blue Peplum",
        "brand": "Ambrogio Couture",
        "platform": "TikTok Showcase",
        "image": "proj-ambrogio-pink-ootd.webp",
        "description": "Tampilan atasan peplum biru pastel dipadukan dengan rok putih flowy untuk katalog resort.",
    },
    {
        "title": "Caramel Lace-Trim Top",
        "brand": "Ambrogio Couture",
        "platform": "TikTok Fashion",
        "image": "proj-ambrogio-caramel.webp",
        "description": "Pemotretan atasan cokelat karamel beraksen renda putih dalam suasana indoor lounge.",
    },
    {
        "title": "Belle Top Collage",
        "brand": "Ambrogio Couture",
        "platform": "Instagram Feed",
        "image": "proj-ambrogio-pink-grid.webp",
        "description": "Editorial feed 4-panel untuk Belle Top warna pastel pink dengan nuansa playful.",
    },
    {
        "title": "Belle Top Duo",
        "brand": "Ambrogio Couture",
        "platform": "Instagram Reels",
        "image": "proj-ambrogio-duo-garden.webp",
        "description": "Kampanye duo Belle Top bernuansa pink dan biru untuk koleksi kembar Ambrogio Couture.",
    },
    {
        "title": "Seamless Basics",
        "brand": "Baree Official",
        "platform": "TikTok Video",
        "image": "proj-baree-black-tee.webp",
        "description": "Konten edukasi fashion untuk Coolzy Soft Seamless Bra dari Baree Official.",
    },
    {
        "title": "Clean White Fit",
        "brand": "Baree Official",
        "platform": "TikTok Video",
        "image": "proj-baree-white-top.webp",
        "description": "Demonstrasi kenyamanan dan siluet rapi saat mengenakan atasan putih fitted.",
    },
]

COMCARD_IMAGES = [
    {
        "title": "Blush Close-Up",
        "subtitle": "Natural Soft-Glam Portrait",
        "image": "comcard-bw-editorial.webp",
    },
    {
        "title": "Full-Body Silhouette",
        "subtitle": "Height 160 cm · Weight 46 kg",
        "image": "comcard-fullbody-strip.webp",
    },
]


# ---------------------------------------------------------------------------
# Image Encoding & Drawing Helpers
# ---------------------------------------------------------------------------
class ImageCache:
    """Decodes WebP photography cleanly via Pillow into crisp JPEG streams."""

    def __init__(self) -> None:
        self._streams: dict[str, bytes] = {}
        self._sizes: dict[str, tuple[int, int]] = {}

    def get(self, filename: str, max_px: int = 1600) -> tuple[bytes, int, int]:
        key = f"{filename}@{max_px}"
        if key in self._streams:
            w, h = self._sizes[key]
            return self._streams[key], w, h

        path = IMAGES_DIR / filename
        with Image.open(path) as img:
            img = ImageOps.exif_transpose(img)
            if img.mode in ("RGBA", "LA") or (
                img.mode == "P" and "transparency" in img.info
            ):
                bg = Image.new("RGB", img.size, (250, 246, 244))
                rgba = img.convert("RGBA")
                bg.paste(rgba, mask=rgba.split()[-1])
                img = bg
            elif img.mode != "RGB":
                img = img.convert("RGB")

            w, h = img.size
            longest = max(w, h)
            if longest > max_px:
                scale = max_px / float(longest)
                img = img.resize(
                    (max(1, int(round(w * scale))), max(1, int(round(h * scale)))),
                    Image.Resampling.LANCZOS,
                )
                w, h = img.size

            buf = io.BytesIO()
            img.save(buf, format="JPEG", quality=91, optimize=True, subsampling=0)
            data = buf.getvalue()

        self._streams[key] = data
        self._sizes[key] = (w, h)
        return data, w, h


def draw_rect(
    page: pymupdf.Page,
    rect: pymupdf.Rect,
    fill: tuple[float, float, float] | None = None,
    color: tuple[float, float, float] | None = None,
    width: float = 0.6,
) -> None:
    page.draw_rect(rect, fill=fill, color=color, width=width)


def draw_rule(
    page: pymupdf.Page,
    x1: float,
    y: float,
    x2: float,
    color: tuple[float, float, float] = COL_HAIRLINE,
    width: float = 0.6,
    diamond_right: bool = False,
) -> None:
    page.draw_line(pymupdf.Point(x1, y), pymupdf.Point(x2, y), color=color, width=width)
    if diamond_right:
        d = 2.1
        poly = [
            pymupdf.Point(x2 - d, y),
            pymupdf.Point(x2, y - d),
            pymupdf.Point(x2 + d, y),
            pymupdf.Point(x2, y + d),
        ]
        page.draw_polyline(poly, color=COL_ROSE_SOFT, fill=COL_ROSE_SOFT, closePath=True, width=0.4)


def draw_botanical_stem(
    page: pymupdf.Page,
    x: float,
    y: float,
    scale: float = 1.0,
    flip_x: bool = False,
) -> None:
    """Draws a delicate, understated fine-line botanical stem & blossom in soft rose."""
    sx = -scale if flip_x else scale
    sy = scale

    def pt(px: float, py: float) -> pymupdf.Point:
        return pymupdf.Point(x + px * sx, y - py * sy)

    # Curved stem
    page.draw_bezier(pt(0, 0), pt(12, 26), pt(28, 56), pt(48, 88), color=COL_ROSE_SOFT, width=0.75)

    # Lower leaf
    page.draw_bezier(pt(14, 24), pt(2, 34), pt(4, 52), pt(16, 56), color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.6)
    page.draw_bezier(pt(16, 56), pt(22, 42), pt(20, 31), pt(14, 24), color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.6)

    # Mid-right leaf
    page.draw_bezier(pt(26, 46), pt(42, 44), pt(54, 50), pt(58, 60), color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.6)
    page.draw_bezier(pt(58, 60), pt(45, 62), pt(34, 56), pt(26, 46), color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.6)

    # Upper leaf
    page.draw_bezier(pt(36, 66), pt(28, 78), pt(30, 92), pt(39, 98), color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.6)
    page.draw_bezier(pt(39, 98), pt(44, 86), pt(42, 74), pt(36, 66), color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.6)

    # Subtle 4-petal bud blossom at tip
    cx, cy = pt(49, 91).x, pt(49, 91).y
    for dx, dy in [(-4.2, 2.2), (4.2, 2.2), (-2.2, 5.2), (2.2, 5.2)]:
        page.draw_circle(pymupdf.Point(cx + dx * sx * 0.7, cy - dy * sy * 0.7), 3.1 * scale, color=COL_ROSE_SOFT, fill=COL_BLUSH, width=0.55)
    page.draw_circle(pymupdf.Point(cx, cy - 2.6 * sy), 1.6 * scale, color=COL_ROSE_DEEP, fill=COL_ROSE_DEEP, width=0.4)


def draw_contained_photo(
    page: pymupdf.Page,
    cache: ImageCache,
    filename: str,
    box: pymupdf.Rect,
    matte_color: tuple[float, float, float] | None = COL_MATTE,
    inset: float = 0.0,
    max_px: int = 1600,
) -> pymupdf.Rect:
    """Places photo uncropped inside box (keep_proportion=True), preserving exact aspect ratio."""
    if matte_color is not None:
        draw_rect(page, box, fill=matte_color, color=None, width=0)

    img_bytes, iw, ih = cache.get(filename, max_px=max_px)
    avail = pymupdf.Rect(
        box.x0 + inset,
        box.y0 + inset,
        box.x1 - inset,
        box.y1 - inset,
    )
    box_ratio = avail.width / max(1.0, avail.height)
    img_ratio = iw / float(max(1, ih))

    if img_ratio > box_ratio:
        target_w = avail.width
        target_h = target_w / img_ratio
    else:
        target_h = avail.height
        target_w = target_h * img_ratio

    x0 = avail.x0 + (avail.width - target_w) / 2.0
    y0 = avail.y0 + (avail.height - target_h) / 2.0
    target = pymupdf.Rect(x0, y0, x0 + target_w, y0 + target_h)
    page.insert_image(target, stream=img_bytes, keep_proportion=True)
    return target


def draw_text_block(
    page: pymupdf.Page,
    fonts: FontRegistry,
    x: float,
    y: float,
    text: str,
    font_key: str,
    size: float,
    color: tuple[float, float, float],
    max_w: float,
    line_height: float | None = None,
) -> float:
    """Draws wrapped text cleanly baseline-by-baseline; returns ending Y below last line."""
    lh = line_height if line_height is not None else size * 1.42
    lines = fonts.wrap_lines(font_key, text, size, max_w)
    cur_y = y
    for line in lines:
        page.insert_text(
            pymupdf.Point(x, cur_y),
            line,
            fontname=font_key,
            fontsize=size,
            color=color,
        )
        cur_y += lh
    return cur_y


def insert_uri_link(page: pymupdf.Page, rect: pymupdf.Rect, uri: str) -> None:
    page.insert_link({"kind": pymupdf.LINK_URI, "from": rect, "uri": uri})


# ---------------------------------------------------------------------------
# Document & Pagination Controller
# ---------------------------------------------------------------------------
class EditorialPDF:
    """Manages A4 pages, consistent chapter headers/footers, and auto-pagination."""

    def __init__(self) -> None:
        self.doc = pymupdf.open()
        self.fonts = FontRegistry()
        self.cache = ImageCache()
        self.pages_meta: list[dict[str, object]] = []

    def new_page(
        self,
        chapter: str = "",
        bg: tuple[float, float, float] = COL_IVORY,
        is_cover: bool = False,
    ) -> pymupdf.Page:
        page = self.doc.new_page(width=PAGE_W, height=PAGE_H)
        self.fonts.register_on_page(page)
        draw_rect(page, pymupdf.Rect(0, 0, PAGE_W, PAGE_H), fill=bg, color=None)
        self.pages_meta.append({"chapter": chapter, "is_cover": is_cover})

        if not is_cover:
            self._draw_running_header(page, chapter)
        return page

    def _draw_running_header(self, page: pymupdf.Page, chapter: str) -> None:
        page.insert_text(
            pymupdf.Point(MARGIN_X, HEADER_Y),
            "JESSICA NAURELLIA",
            fontname="sans_bold",
            fontsize=7.5,
            color=COL_ROSE_DEEP,
        )
        chap_upper = chapter.upper()
        cw = self.fonts.text_width("sans_reg", chap_upper, 7.5)
        page.insert_text(
            pymupdf.Point(PAGE_W - MARGIN_X - cw, HEADER_Y),
            chap_upper,
            fontname="sans_reg",
            fontsize=7.5,
            color=COL_INK_MUTED,
        )
        draw_rule(
            page,
            MARGIN_X,
            HEADER_Y + 8,
            PAGE_W - MARGIN_X,
            color=COL_HAIRLINE_ROSE,
            width=0.6,
            diamond_right=True,
        )

    def stamp_footers(self) -> None:
        total = len(self.doc)
        for idx, meta in enumerate(self.pages_meta):
            if meta["is_cover"]:
                continue
            page = self.doc[idx]
            self.fonts.register_on_page(page)
            draw_rule(
                page,
                MARGIN_X,
                FOOTER_Y - 11,
                PAGE_W - MARGIN_X,
                color=COL_HAIRLINE,
                width=0.5,
            )
            page.insert_text(
                pymupdf.Point(MARGIN_X, FOOTER_Y),
                "Portfolio & Curriculum Vitae  ·  Bekasi – Jakarta",
                fontname="sans_reg",
                fontsize=7.5,
                color=COL_INK_MUTED,
            )
            num_str = f"{idx + 1:02d} / {total:02d}"
            nw = self.fonts.text_width("serif_ital", num_str, 9.0)
            page.insert_text(
                pymupdf.Point(PAGE_W - MARGIN_X - nw, FOOTER_Y),
                num_str,
                fontname="serif_ital",
                fontsize=9.0,
                color=COL_ROSE_DEEP,
            )


# ---------------------------------------------------------------------------
# Page Builders
# ---------------------------------------------------------------------------
def build_cover(pdf: EditorialPDF) -> None:
    page = pdf.new_page(chapter="Cover", bg=COL_IVORY, is_cover=True)

    # Subtle asymmetrical soft-blush editorial panel behind right photography
    draw_rect(
        page,
        pymupdf.Rect(PAGE_W * 0.50, 0, PAGE_W, PAGE_H),
        fill=COL_BLUSH,
        color=None,
    )

    # Top Masthead Bar
    page.insert_text(
        pymupdf.Point(MARGIN_X, 42),
        "PORTFOLIO & CURRICULUM VITAE",
        fontname="sans_bold",
        fontsize=8.0,
        color=COL_ROSE_DEEP,
    )
    loc_text = "BEKASI – JAKARTA"
    loc_w = pdf.fonts.text_width("sans_reg", loc_text, 8.0)
    page.insert_text(
        pymupdf.Point(PAGE_W - MARGIN_X - loc_w, 42),
        loc_text,
        fontname="sans_reg",
        fontsize=8.0,
        color=COL_INK_MUTED,
    )
    draw_rule(
        page,
        MARGIN_X,
        52,
        PAGE_W - MARGIN_X,
        color=COL_HAIRLINE_ROSE,
        width=0.65,
        diamond_right=True,
    )

    # Primary 9:16 Hero Portrait (Right Column)
    primary_box = pymupdf.Rect(306, 86, PAGE_W - MARGIN_X, 524)
    draw_contained_photo(
        page,
        pdf.cache,
        PROFILE["hero_primary"],
        primary_box,
        matte_color=COL_MATTE,
        inset=6,
        max_px=1500,
    )

    # Roles Kicker
    page.insert_text(
        pymupdf.Point(MARGIN_X, 114),
        " · ".join(PROFILE["roles"]).upper(),
        fontname="sans_bold",
        fontsize=7.8,
        color=COL_ROSE_DEEP,
    )

    # Editorial Staggered Display Name
    page.insert_text(
        pymupdf.Point(MARGIN_X, 174),
        PROFILE["first_name"],
        fontname="serif_reg",
        fontsize=50.0,
        color=COL_INK,
    )
    page.insert_text(
        pymupdf.Point(MARGIN_X + 34, 224),
        PROFILE["last_name"],
        fontname="serif_ital",
        fontsize=50.0,
        color=COL_ROSE_DEEP,
    )

    # Delicate Rule Below Name
    draw_rule(
        page,
        MARGIN_X,
        246,
        280,
        color=COL_HAIRLINE_ROSE,
        width=0.6,
    )

    # 3-Column Vital Stats Block
    stats_items = [
        ("HEIGHT", PROFILE["stats"]["height"], COL_INK),
        ("WEIGHT", PROFILE["stats"]["weight"], COL_INK),
        ("EXPERIENCE", PROFILE["stats"]["brands"], COL_ROSE_DEEP),
    ]
    stat_y = 264
    col_step = 79.0
    for idx, (label, val, val_col) in enumerate(stats_items):
        sx = MARGIN_X + idx * col_step
        if idx > 0:
            page.draw_line(
                pymupdf.Point(sx - 9, stat_y - 6),
                pymupdf.Point(sx - 9, stat_y + 28),
                color=COL_HAIRLINE,
                width=0.55,
            )
        page.insert_text(
            pymupdf.Point(sx, stat_y + 4),
            label,
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_INK_MUTED,
        )
        page.insert_text(
            pymupdf.Point(sx, stat_y + 22),
            val,
            fontname="serif_reg",
            fontsize=14.0,
            color=val_col,
        )
    draw_rule(page, MARGIN_X, stat_y + 34, 280, color=COL_HAIRLINE, width=0.55)

    # Secondary 3:4 Pink Umbrella Editorial Portrait (Lower Left)
    sec_box = pymupdf.Rect(MARGIN_X, 340, 280, 654)
    draw_contained_photo(
        page,
        pdf.cache,
        PROFILE["hero_secondary"],
        sec_box,
        matte_color=COL_BLUSH,
        inset=6,
        max_px=1400,
    )

    # Right Side Quote / Identity Column Below Primary Portrait
    draw_botanical_stem(page, PAGE_W - MARGIN_X - 8, 708, scale=0.82, flip_x=True)
    page.insert_text(
        pymupdf.Point(306, 560),
        "EDITORIAL DOSSIER",
        fontname="sans_bold",
        fontsize=7.5,
        color=COL_ROSE_DEEP,
    )
    draw_text_block(
        page,
        pdf.fonts,
        306,
        580,
        "Commercial modeling, fashion catalog, live streaming commerce, dan produksi konten kreatif untuk brand kecantikan serta busana.",
        font_key="serif_ital",
        size=12.5,
        color=COL_INK_SUB,
        max_w=PAGE_W - MARGIN_X - 306,
        line_height=17.5,
    )

    # Bottom Clickable Colophon Directory
    colophon_top = 734
    draw_rule(
        page,
        MARGIN_X,
        colophon_top - 10,
        PAGE_W - MARGIN_X,
        color=COL_HAIRLINE_ROSE,
        width=0.6,
    )
    col_items = [
        PROFILE["contacts"]["wa_booking"],
        PROFILE["contacts"]["email"],
        PROFILE["contacts"]["instagram"],
        PROFILE["contacts"]["tiktok"],
    ]
    cw = CONTENT_W / len(col_items)
    for idx, item in enumerate(col_items):
        cx = MARGIN_X + idx * cw
        page.insert_text(
            pymupdf.Point(cx, colophon_top + 6),
            item["label"].upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_INK_MUTED,
        )
        page.insert_text(
            pymupdf.Point(cx, colophon_top + 22),
            item["display"],
            fontname="serif_reg",
            fontsize=11.0,
            color=COL_INK,
        )
        insert_uri_link(
            page,
            pymupdf.Rect(cx, colophon_top - 2, cx + cw - 8, colophon_top + 30),
            item["uri"],
        )

    page.insert_text(
        pymupdf.Point(MARGIN_X, FOOTER_Y),
        "Jessica Naurellia — Official Talent Portfolio",
        fontname="sans_reg",
        fontsize=7.2,
        color=COL_INK_MUTED,
    )
    num_w = pdf.fonts.text_width("serif_ital", "01", 9.0)
    page.insert_text(
        pymupdf.Point(PAGE_W - MARGIN_X - num_w, FOOTER_Y),
        "01",
        fontname="serif_ital",
        fontsize=9.0,
        color=COL_ROSE_DEEP,
    )


def build_profile_education(pdf: EditorialPDF) -> None:
    page = pdf.new_page(chapter="Profile, Education & Collaborations")
    left_w = 210.0
    gutter = 28.0
    right_x = MARGIN_X + left_w + gutter
    right_w = PAGE_W - MARGIN_X - right_x

    # Left Column: About Diptych (Uncropped) + Personal Data Table
    box_primary = pymupdf.Rect(MARGIN_X, TOP_START_Y, MARGIN_X + 124, TOP_START_Y + 165)
    draw_contained_photo(
        page, pdf.cache, PROFILE["about_primary"], box_primary, matte_color=COL_MATTE, inset=4
    )
    box_sec = pymupdf.Rect(MARGIN_X + 132, TOP_START_Y + 24, MARGIN_X + left_w, TOP_START_Y + 165)
    draw_contained_photo(
        page, pdf.cache, PROFILE["about_secondary"], box_sec, matte_color=COL_BLUSH, inset=4
    )

    y_left = TOP_START_Y + 190
    page.insert_text(
        pymupdf.Point(MARGIN_X, y_left),
        "DATA PRIBADI",
        fontname="sans_bold",
        fontsize=7.8,
        color=COL_ROSE_DEEP,
    )
    y_left += 10
    draw_rule(page, MARGIN_X, y_left, MARGIN_X + left_w, color=COL_HAIRLINE, width=0.55)

    personal_rows = [
        ("Tanggal Lahir", PROFILE["birth_date"]),
        ("Domisili", PROFILE["location"]),
        ("Tinggi / Berat", f"{PROFILE["stats"]["height"]} / {PROFILE["stats"]["weight"]}"),
        ("Peran Kampus", "MC & Organisasi Kampus"),
        ("WhatsApp Booking", PROFILE["contacts"]["wa_booking"]["display"]),
        ("Direct Line", PROFILE["contacts"]["wa_direct"]["display"]),
    ]
    for label, val in personal_rows:
        y_left += 18
        page.insert_text(
            pymupdf.Point(MARGIN_X, y_left),
            label.upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_INK_MUTED,
        )
        vw = pdf.fonts.text_width("sans_reg", val, 8.6)
        page.insert_text(
            pymupdf.Point(MARGIN_X + left_w - vw, y_left),
            val,
            fontname="sans_reg",
            fontsize=8.6,
            color=COL_INK,
        )
        y_left += 8
        draw_rule(page, MARGIN_X, y_left, MARGIN_X + left_w, color=COL_HAIRLINE, width=0.45)

    # Right Column: Section Title, Bio, Education & Selected Brands
    y_right = TOP_START_Y + 22
    page.insert_text(
        pymupdf.Point(right_x, y_right),
        "Profile",
        fontname="serif_reg",
        fontsize=28.0,
        color=COL_INK,
    )
    y_right += 18
    y_right = draw_text_block(
        page,
        pdf.fonts,
        right_x,
        y_right,
        PROFILE["bio"],
        font_key="sans_reg",
        size=9.2,
        color=COL_INK_SUB,
        max_w=right_w,
        line_height=14.0,
    )

    y_right += 14
    page.insert_text(
        pymupdf.Point(right_x, y_right),
        "EDUCATION",
        fontname="sans_bold",
        fontsize=8.0,
        color=COL_ROSE_DEEP,
    )
    y_right += 8
    draw_rule(page, right_x, y_right, right_x + right_w, color=COL_HAIRLINE_ROSE, width=0.6)

    for edu in EDUCATION:
        y_right += 16
        page.insert_text(
            pymupdf.Point(right_x, y_right),
            edu["period"],
            fontname="sans_reg",
            fontsize=7.8,
            color=COL_INK_MUTED,
        )
        page.insert_text(
            pymupdf.Point(right_x + 86, y_right),
            edu["institution"],
            fontname="serif_reg",
            fontsize=13.5,
            color=COL_INK,
        )
        y_right += 13
        page.insert_text(
            pymupdf.Point(right_x + 86, y_right),
            edu["level"].upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_INK_MUTED,
        )
        if edu["notes"]:
            y_right += 12
            y_right = draw_text_block(
                page,
                pdf.fonts,
                right_x + 86,
                y_right,
                edu["notes"],
                font_key="sans_reg",
                size=8.3,
                color=COL_INK_SUB,
                max_w=right_w - 86,
                line_height=12.0,
            )
            y_right -= 4
        y_right += 9
        draw_rule(page, right_x, y_right, right_x + right_w, color=COL_HAIRLINE, width=0.45)

    # Full-Width Selected Brand Collaborations Directory at Bottom
    brand_y = max(y_left + 26, y_right + 26)
    page.insert_text(
        pymupdf.Point(MARGIN_X, brand_y),
        "SELECTED BRAND COLLABORATIONS",
        fontname="sans_bold",
        fontsize=8.0,
        color=COL_ROSE_DEEP,
    )
    brand_y += 9
    draw_rule(page, MARGIN_X, brand_y, PAGE_W - MARGIN_X, color=COL_HAIRLINE_ROSE, width=0.6)

    cols = 3
    cell_w = CONTENT_W / cols
    row_h = 54.0
    for idx, b in enumerate(BRANDS):
        r = idx // cols
        c = idx % cols
        bx = MARGIN_X + c * cell_w
        by = brand_y + 14 + r * row_h
        draw_rect(
            page,
            pymupdf.Rect(bx, by, bx + cell_w - 10, by + row_h - 10),
            fill=COL_BLUSH if idx % 2 == 0 else COL_PORCELAIN,
            color=COL_HAIRLINE,
            width=0.5,
        )
        page.insert_text(
            pymupdf.Point(bx + 10, by + 18),
            b["name"],
            fontname="serif_reg",
            fontsize=12.0,
            color=COL_INK,
        )
        page.insert_text(
            pymupdf.Point(bx + 10, by + 32),
            b["category"].upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_ROSE_DEEP,
        )


def _measure_experience_height(fonts: FontRegistry, exp: dict[str, object]) -> float:
    """Computes exact height of an experience ledger row so pagination never clips."""
    right_w = CONTENT_W - 185.0
    h = 22.0  # top padding + title baseline
    h += 14.0  # org + type line
    highlights = exp["highlights"]
    assert isinstance(highlights, list)
    for line in highlights:
        wrapped = fonts.wrap_lines("sans_reg", line, 8.6, right_w - 14.0)
        h += len(wrapped) * 12.2 + 4.0
    return h + 10.0


def build_experience(pdf: EditorialPDF) -> None:
    page = pdf.new_page(chapter="Professional Experience")
    y = TOP_START_Y + 22
    page.insert_text(
        pymupdf.Point(MARGIN_X, y),
        "Experience",
        fontname="serif_reg",
        fontsize=28.0,
        color=COL_INK,
    )
    y += 14
    draw_rule(page, MARGIN_X, y, PAGE_W - MARGIN_X, color=COL_HAIRLINE_ROSE, width=0.6)

    for idx, exp in enumerate(EXPERIENCES):
        needed_h = _measure_experience_height(pdf.fonts, exp)
        if y + needed_h > BOTTOM_LIMIT_Y:
            page = pdf.new_page(chapter="Professional Experience (Continued)")
            y = TOP_START_Y + 12
            draw_rule(page, MARGIN_X, y, PAGE_W - MARGIN_X, color=COL_HAIRLINE_ROSE, width=0.6)

        y += 18
        # Left column: Period & Type
        page.insert_text(
            pymupdf.Point(MARGIN_X, y),
            str(exp["period"]),
            fontname="sans_bold",
            fontsize=8.0,
            color=COL_INK_MUTED,
        )
        page.insert_text(
            pymupdf.Point(MARGIN_X, y + 13),
            str(exp["type"]).upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_ROSE_DEEP,
        )

        # Right column: Role, Organization & Highlights
        rx = MARGIN_X + 148.0
        rw = PAGE_W - MARGIN_X - rx
        page.insert_text(
            pymupdf.Point(rx, y),
            str(exp["role"]),
            fontname="serif_reg",
            fontsize=13.5,
            color=COL_INK,
        )
        cur_y = y + 14
        page.insert_text(
            pymupdf.Point(rx, cur_y),
            str(exp["org"]).upper(),
            fontname="sans_bold",
            fontsize=7.3,
            color=COL_INK_MUTED,
        )
        cur_y += 14

        highlights = exp["highlights"]
        assert isinstance(highlights, list)
        for line in highlights:
            # Fine rose dash bullet
            page.draw_line(
                pymupdf.Point(rx, cur_y - 3),
                pymupdf.Point(rx + 8, cur_y - 3),
                color=COL_ROSE_SOFT,
                width=0.9,
            )
            cur_y = draw_text_block(
                page,
                pdf.fonts,
                rx + 14,
                cur_y,
                line,
                font_key="sans_reg",
                size=8.6,
                color=COL_INK_SUB,
                max_w=rw - 14,
                line_height=12.2,
            )
            cur_y += 2

        y = max(y + 34, cur_y + 4)
        if idx < len(EXPERIENCES) - 1:
            draw_rule(page, MARGIN_X, y, PAGE_W - MARGIN_X, color=COL_HAIRLINE, width=0.5)


def build_skills_and_featured(pdf: EditorialPDF) -> None:
    page = pdf.new_page(chapter="Capabilities & Featured Campaign")
    y = TOP_START_Y + 22
    page.insert_text(
        pymupdf.Point(MARGIN_X, y),
        "Capabilities",
        fontname="serif_reg",
        fontsize=28.0,
        color=COL_INK,
    )
    y += 16

    col_w = (CONTENT_W - 28.0) / 2.0
    col_x = [MARGIN_X, MARGIN_X + col_w + 28.0]
    sections = [
        ("HARD SKILLS", HARD_SKILLS),
        ("SOFT SKILLS", SOFT_SKILLS),
    ]

    max_col_y = y
    for col_idx, (title, items) in enumerate(sections):
        cx = col_x[col_idx]
        cy = y
        page.insert_text(
            pymupdf.Point(cx, cy),
            title,
            fontname="sans_bold",
            fontsize=7.8,
            color=COL_ROSE_DEEP,
        )
        cy += 8
        draw_rule(page, cx, cy, cx + col_w, color=COL_HAIRLINE_ROSE, width=0.6)
        for item in items:
            cy += 17
            page.insert_text(
                pymupdf.Point(cx, cy),
                item,
                fontname="sans_reg",
                fontsize=8.8,
                color=COL_INK,
            )
            cy += 7
            draw_rule(page, cx, cy, cx + col_w, color=COL_HAIRLINE, width=0.4)
        max_col_y = max(max_col_y, cy)

    # Lower Spread: Featured Landscape Campaign (1110x640 preserved cleanly)
    feat_y = max_col_y + 30
    page.insert_text(
        pymupdf.Point(MARGIN_X, feat_y),
        "FEATURED CAMPAIGN  ·  SELECTED COLLABORATION",
        fontname="sans_bold",
        fontsize=7.8,
        color=COL_ROSE_DEEP,
    )
    feat_y += 10
    draw_rule(page, MARGIN_X, feat_y, PAGE_W - MARGIN_X, color=COL_HAIRLINE_ROSE, width=0.6)

    feat_box = pymupdf.Rect(MARGIN_X, feat_y + 12, PAGE_W - MARGIN_X, feat_y + 282)
    draw_contained_photo(
        page,
        pdf.cache,
        FEATURED_CAMPAIGN["image"],
        feat_box,
        matte_color=COL_BLUSH,
        inset=10,
        max_px=1500,
    )

    cap_y = feat_y + 302
    page.insert_text(
        pymupdf.Point(MARGIN_X, cap_y),
        f"{FEATURED_CAMPAIGN['brand']}  ·  {FEATURED_CAMPAIGN['platform']}".upper(),
        fontname="sans_bold",
        fontsize=7.3,
        color=COL_ROSE_DEEP,
    )
    page.insert_text(
        pymupdf.Point(MARGIN_X, cap_y + 18),
        FEATURED_CAMPAIGN["title"],
        fontname="serif_reg",
        fontsize=17.0,
        color=COL_INK,
    )
    draw_text_block(
        page,
        pdf.fonts,
        MARGIN_X + 240,
        cap_y + 16,
        FEATURED_CAMPAIGN["description"],
        font_key="sans_reg",
        size=8.8,
        color=COL_INK_SUB,
        max_w=CONTENT_W - 240,
        line_height=13.0,
    )


def _draw_plate_card(
    page: pymupdf.Page,
    fonts: FontRegistry,
    cache: ImageCache,
    plate_num: int,
    item: dict[str, str],
    rect: pymupdf.Rect,
    show_description: bool = False,
) -> None:
    """Renders an editorial photo plate with clean metadata directly beneath."""
    meta_h = 56.0 if show_description else 38.0
    photo_box = pymupdf.Rect(rect.x0, rect.y0, rect.x1, rect.y1 - meta_h)
    draw_contained_photo(
        page, cache, item["image"], photo_box, matte_color=COL_MATTE, inset=5
    )

    my = rect.y1 - meta_h + 12
    draw_rule(page, rect.x0, my - 6, rect.x1, color=COL_HAIRLINE, width=0.5)
    page.insert_text(
        pymupdf.Point(rect.x0, my + 4),
        f"{plate_num:02d}  ·  {item['brand'].upper()}",
        fontname="sans_bold",
        fontsize=6.8,
        color=COL_ROSE_DEEP,
    )
    plat_w = fonts.text_width("sans_reg", item["platform"].upper(), 6.5)
    page.insert_text(
        pymupdf.Point(rect.x1 - plat_w, my + 4),
        item["platform"].upper(),
        fontname="sans_reg",
        fontsize=6.5,
        color=COL_INK_MUTED,
    )
    page.insert_text(
        pymupdf.Point(rect.x0, my + 19),
        item["title"],
        fontname="serif_reg",
        fontsize=12.5,
        color=COL_INK,
    )
    if show_description and item.get("description"):
        draw_text_block(
            page,
            fonts,
            rect.x0,
            my + 31,
            item["description"],
            font_key="sans_reg",
            size=7.6,
            color=COL_INK_SUB,
            max_w=rect.width,
            line_height=10.5,
        )


def build_lookbook_spread(pdf: EditorialPDF) -> None:
    page = pdf.new_page(chapter="Lookbook")
    y = TOP_START_Y + 20
    page.insert_text(
        pymupdf.Point(MARGIN_X, y),
        "Lookbook",
        fontname="serif_reg",
        fontsize=28.0,
        color=COL_INK,
    )
    draw_text_block(
        page,
        pdf.fonts,
        MARGIN_X + 160,
        y - 9,
        "A curated selection of fashion, beauty, and lifestyle projects, showcasing different concepts, styling, and visual directions.",
        font_key="sans_reg",
        size=8.6,
        color=COL_INK_SUB,
        max_w=CONTENT_W - 160,
        line_height=12.5,
    )

    # Top Asymmetric Pair (1 Dominant Hero Portrait + 1 Elevated Companion)
    row1_top = y + 26
    _draw_plate_card(
        page,
        pdf.fonts,
        pdf.cache,
        1,
        LOOKBOOK_PORTRAITS[0],
        pymupdf.Rect(MARGIN_X, row1_top, MARGIN_X + 276, row1_top + 362),
    )
    _draw_plate_card(
        page,
        pdf.fonts,
        pdf.cache,
        2,
        LOOKBOOK_PORTRAITS[1],
        pymupdf.Rect(MARGIN_X + 300, row1_top + 28, PAGE_W - MARGIN_X, row1_top + 362),
    )

    # Bottom 3-Column Staggered Portraits
    row2_top = row1_top + 382
    col3_w = (CONTENT_W - 36.0) / 3.0
    offsets = [12, 0, 16]
    for i in range(3):
        x0 = MARGIN_X + i * (col3_w + 18.0)
        card_top = row2_top + offsets[i]
        _draw_plate_card(
            page,
            pdf.fonts,
            pdf.cache,
            3 + i,
            LOOKBOOK_PORTRAITS[2 + i],
            pymupdf.Rect(x0, card_top, x0 + col3_w, BOTTOM_LIMIT_Y - 12),
        )


def build_archive_spreads(pdf: EditorialPDF) -> None:
    # Archive I (Plates 1-4)
    p1 = pdf.new_page(chapter="Campaign Archive  ·  Part I")
    y = TOP_START_Y + 20
    p1.insert_text(
        pymupdf.Point(MARGIN_X, y),
        "Campaign Archive",
        fontname="serif_reg",
        fontsize=26.0,
        color=COL_INK,
    )
    p1.insert_text(
        pymupdf.Point(PAGE_W - MARGIN_X - pdf.fonts.text_width("serif_ital", "Plates 01 – 04", 11.0), y),
        "Plates 01 – 04",
        fontname="serif_ital",
        fontsize=11.0,
        color=COL_ROSE_DEEP,
    )

    col_gap = 24.0
    col_w = (CONTENT_W - col_gap) / 2.0
    t1 = y + 22
    rects_p1 = [
        pymupdf.Rect(MARGIN_X, t1, MARGIN_X + col_w, t1 + 324),
        pymupdf.Rect(MARGIN_X + col_w + col_gap, t1 + 18, PAGE_W - MARGIN_X, t1 + 342),
        pymupdf.Rect(MARGIN_X, t1 + 348, MARGIN_X + col_w, BOTTOM_LIMIT_Y - 6),
        pymupdf.Rect(MARGIN_X + col_w + col_gap, t1 + 362, PAGE_W - MARGIN_X, BOTTOM_LIMIT_Y - 6),
    ]
    for idx in range(4):
        _draw_plate_card(
            p1, pdf.fonts, pdf.cache, idx + 1, ARCHIVE_PLATES[idx], rects_p1[idx], show_description=True
        )

    # Archive II (Plates 5-8)
    p2 = pdf.new_page(chapter="Campaign Archive  ·  Part II")
    y2 = TOP_START_Y + 20
    p2.insert_text(
        pymupdf.Point(MARGIN_X, y2),
        "Campaign Archive",
        fontname="serif_reg",
        fontsize=26.0,
        color=COL_INK,
    )
    p2.insert_text(
        pymupdf.Point(PAGE_W - MARGIN_X - pdf.fonts.text_width("serif_ital", "Plates 05 – 08", 11.0), y2),
        "Plates 05 – 08",
        fontname="serif_ital",
        fontsize=11.0,
        color=COL_ROSE_DEEP,
    )

    t2 = y2 + 22
    rects_p2 = [
        pymupdf.Rect(MARGIN_X, t2, MARGIN_X + col_w + 18, t2 + 342),
        pymupdf.Rect(MARGIN_X + col_w + col_gap + 18, t2 + 24, PAGE_W - MARGIN_X, t2 + 342),
        pymupdf.Rect(MARGIN_X, t2 + 362, MARGIN_X + col_w, BOTTOM_LIMIT_Y - 6),
        pymupdf.Rect(MARGIN_X + col_w + col_gap, t2 + 350, PAGE_W - MARGIN_X, BOTTOM_LIMIT_Y - 6),
    ]
    for idx in range(4):
        _draw_plate_card(
            p2, pdf.fonts, pdf.cache, idx + 5, ARCHIVE_PLATES[idx + 4], rects_p2[idx], show_description=True
        )


def build_comcard_and_contact(pdf: EditorialPDF) -> None:
    page = pdf.new_page(chapter="Composite Card & Direct Inquiries", bg=COL_BLUSH)

    # Top Agency Comcard Section
    y = TOP_START_Y + 20
    left_w = 186.0
    page.insert_text(
        pymupdf.Point(MARGIN_X, y),
        "Model",
        fontname="serif_reg",
        fontsize=28.0,
        color=COL_INK,
    )
    page.insert_text(
        pymupdf.Point(MARGIN_X, y + 28),
        "Comcard",
        fontname="serif_ital",
        fontsize=28.0,
        color=COL_ROSE_DEEP,
    )

    ly = y + 48
    draw_rule(page, MARGIN_X, ly, MARGIN_X + left_w, color=COL_HAIRLINE_ROSE, width=0.6)
    comp_specs = [
        ("Height", PROFILE["stats"]["height"]),
        ("Weight", PROFILE["stats"]["weight"]),
        ("Date of Birth", PROFILE["birth_date"]),
        ("Base Area", PROFILE["location"]),
    ]
    for label, val in comp_specs:
        ly += 20
        page.insert_text(
            pymupdf.Point(MARGIN_X, ly),
            label.upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_INK_MUTED,
        )
        vw = pdf.fonts.text_width("serif_reg", val, 11.5)
        page.insert_text(
            pymupdf.Point(MARGIN_X + left_w - vw, ly),
            val,
            fontname="serif_reg",
            fontsize=11.5,
            color=COL_INK,
        )
        ly += 8
        draw_rule(page, MARGIN_X, ly, MARGIN_X + left_w, color=COL_HAIRLINE, width=0.45)

    ly += 18
    page.insert_text(
        pymupdf.Point(MARGIN_X, ly),
        "DISCIPLINES",
        fontname="sans_reg",
        fontsize=6.8,
        color=COL_INK_MUTED,
    )
    ly += 13
    draw_text_block(
        page,
        pdf.fonts,
        MARGIN_X,
        ly,
        "COMMERCIAL · CATALOG · BEAUTY · MUSE · UGC",
        font_key="sans_bold",
        size=7.0,
        color=COL_ROSE_DEEP,
        max_w=left_w,
        line_height=10.5,
    )

    # Subtle botanical decoration in open space under Disciplines
    draw_botanical_stem(page, MARGIN_X + 18, ly + 114, scale=0.82, flip_x=False)

    # Right Comcard Dual Studies (Uncropped Full Silhouette)
    rx = MARGIN_X + left_w + 26.0
    p1_box = pymupdf.Rect(rx, TOP_START_Y, rx + 162, TOP_START_Y + 318)
    draw_contained_photo(
        page, pdf.cache, COMCARD_IMAGES[0]["image"], p1_box, matte_color=COL_MATTE_DEEP, inset=5
    )
    p1_cap_y = TOP_START_Y + 334
    page.insert_text(
        pymupdf.Point(rx, p1_cap_y),
        COMCARD_IMAGES[0]["title"],
        fontname="serif_reg",
        fontsize=12.0,
        color=COL_INK,
    )
    page.insert_text(
        pymupdf.Point(rx, p1_cap_y + 12),
        COMCARD_IMAGES[0]["subtitle"].upper(),
        fontname="sans_reg",
        fontsize=6.5,
        color=COL_INK_MUTED,
    )

    p2_x = rx + 176
    p2_box = pymupdf.Rect(p2_x, TOP_START_Y + 18, PAGE_W - MARGIN_X, TOP_START_Y + 318)
    draw_contained_photo(
        page, pdf.cache, COMCARD_IMAGES[1]["image"], p2_box, matte_color=COL_MATTE_DEEP, inset=5
    )
    page.insert_text(
        pymupdf.Point(p2_x, p1_cap_y),
        COMCARD_IMAGES[1]["title"],
        fontname="serif_reg",
        fontsize=12.0,
        color=COL_INK,
    )
    page.insert_text(
        pymupdf.Point(p2_x, p1_cap_y + 12),
        COMCARD_IMAGES[1]["subtitle"].upper(),
        fontname="sans_reg",
        fontsize=6.5,
        color=COL_INK_MUTED,
    )

    # Lower Ivory Contact Sheet Panel
    contact_top = 456.0
    draw_rect(
        page,
        pymupdf.Rect(MARGIN_X, contact_top, PAGE_W - MARGIN_X, BOTTOM_LIMIT_Y - 10),
        fill=COL_IVORY,
        color=COL_HAIRLINE_ROSE,
        width=0.6,
    )
    cy = contact_top + 28
    page.insert_text(
        pymupdf.Point(MARGIN_X + 24, cy),
        "BOOKING & INQUIRIES",
        fontname="sans_bold",
        fontsize=7.5,
        color=COL_ROSE_DEEP,
    )
    page.insert_text(
        pymupdf.Point(MARGIN_X + 24, cy + 32),
        "Let's Work Together",
        fontname="serif_reg",
        fontsize=25.0,
        color=COL_INK,
    )
    page.insert_text(
        pymupdf.Point(MARGIN_X + 24, cy + 50),
        f"{PROFILE['location']}  ·  Available for bookings & remote collaborations.",
        fontname="sans_reg",
        fontsize=9.0,
        color=COL_INK_SUB,
    )

    # Two-Column Clickable Contact Directory
    dir_top = cy + 72
    draw_rule(page, MARGIN_X + 24, dir_top, PAGE_W - MARGIN_X - 24, color=COL_HAIRLINE, width=0.55)
    contacts_order = [
        PROFILE["contacts"]["wa_booking"],
        PROFILE["contacts"]["wa_direct"],
        PROFILE["contacts"]["email"],
        PROFILE["contacts"]["instagram"],
        PROFILE["contacts"]["tiktok"],
        PROFILE["contacts"]["linkedin"],
    ]
    half_w = (CONTENT_W - 72.0) / 2.0
    for idx, c in enumerate(contacts_order):
        col = idx % 2
        row = idx // 2
        cx = MARGIN_X + 24 + col * (half_w + 24.0)
        ry = dir_top + 20 + row * 48.0
        page.insert_text(
            pymupdf.Point(cx, ry),
            c["label"].upper(),
            fontname="sans_reg",
            fontsize=6.8,
            color=COL_INK_MUTED,
        )
        page.insert_text(
            pymupdf.Point(cx, ry + 16),
            c["display"],
            fontname="serif_reg",
            fontsize=13.5,
            color=COL_INK,
        )
        hint = "OPEN LINK" if not c["uri"].startswith("mailto:") else "SEND EMAIL"
        hw = pdf.fonts.text_width("sans_bold", hint, 6.5)
        page.insert_text(
            pymupdf.Point(cx + half_w - hw, ry + 14),
            hint,
            fontname="sans_bold",
            fontsize=6.5,
            color=COL_ROSE_DEEP,
        )
        draw_rule(page, cx, ry + 25, cx + half_w, color=COL_HAIRLINE, width=0.45)
        insert_uri_link(page, pymupdf.Rect(cx, ry - 8, cx + half_w, ry + 24), c["uri"])


def generate_pdf() -> None:
    pdf = EditorialPDF()

    build_cover(pdf)
    build_profile_education(pdf)
    build_experience(pdf)
    build_skills_and_featured(pdf)
    build_lookbook_spread(pdf)
    build_archive_spreads(pdf)
    build_comcard_and_contact(pdf)

    pdf.stamp_footers()

    pdf.doc.set_metadata(
        {
            "title": "Jessica Naurellia — Editorial Portfolio & CV",
            "author": "Jessica Naurellia",
            "subject": "Model · Talent · Muse · Content Creator · Affiliator",
            "keywords": "Jessica Naurellia, Model Portfolio, Comcard, Content Creator, Affiliator",
            "creator": "Jessica Naurellia Portfolio Generator (PyMuPDF)",
        }
    )

    try:
        pdf.doc.subset_fonts()
    except Exception:
        pass

    PUBLIC_PDF.parent.mkdir(parents=True, exist_ok=True)
    pdf.doc.save(str(PUBLIC_PDF), garbage=4, deflate=True)
    total_pages = len(pdf.doc)
    pdf.doc.close()

    shutil.copy2(PUBLIC_PDF, ROOT_PDF)

    size_mb = PUBLIC_PDF.stat().st_size / (1024 * 1024)
    print(f"Generated: {PUBLIC_PDF}")
    print(f"Copied to: {ROOT_PDF}")
    print(f"Pages: {total_pages} | Size: {size_mb:.2f} MB")


if __name__ == "__main__":
    generate_pdf()
