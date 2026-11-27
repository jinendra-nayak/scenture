#!/usr/bin/env python3
"""
Build web assets from the raw brand folders (originals are never modified).

  logo/                  -> public/brand/*.png (transparent logo, cream + dark) and src/app/icon.png
  scenture data/<name>/  -> public/products/<slug>/NN.jpg (EXIF-corrected, long edge 1800, q82)
                            + src/data/images.generated.json (src / width / height, in display order)
  Coconut candle *.MP4   -> public/products/coconut-candle/clip-N.mp4 (+ poster) via ffmpeg

Run:  python3 scripts/prepare-assets.py        (needs Pillow + ffmpeg)

Image order below is a curated choice: first image = card/hero photo, the rest = gallery.
Exact-duplicate files and baked-in-watermark/props-only shots are intentionally left out.
"""
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "scenture data"
PUB = ROOT / "public"
LOGO = ROOT / "logo" / "IMG-20250822-WA0001(1).jpg"
MAX_EDGE = 1800

# slug -> (folder name, [files in display order])
PRODUCTS = {
    "bubble-candle": ("bubble candle", [
        "IMG20250821193059.jpg", "IMG20250821193355.jpg", "IMG20250821194521.jpg",
        "IMG20250821192907.jpg", "IMG_20250821_193244.jpg"]),
    "coconut-candle": ("Coconut candle", [
        "IMG-20250722-WA0001.jpg", "IMG20250719212257.jpg", "IMG20250719211938.jpg",
        "IMG20250719213453.jpg", "IMG20250719214418.jpg", "IMG20250719211700.jpg"]),
    "drift-cloud": ("Drift Cloud", [
        "IMG_20251030_202358.jpg", "IMG_20251030_200630.jpg", "IMG_20251030_202611.jpg",
        "IMG20251030200716.jpg", "IMG20251030200606.jpg"]),
    "eternal-rose": ("Eternal Rose", [
        "IMG20250310231044.jpg", "IMG20250310231140.jpg", "IMG20250310231949.jpg",
        "IMG20250310231131.jpg", "IMG20250310231907.jpg"]),
    "golden-glow": ("Golden Glow", [
        "IMG20250828213853.jpg", "IMG20250828214020.jpg", "IMG20250828214701.jpg",
        "IMG20250828214525.jpg"]),
    "lavender-dream": ("Lavender Dream", [
        "IMG20250824111442.jpg", "IMG20250824112256.jpg", "IMG20250824111608.jpg",
        "IMG20250824112149.jpg", "IMG20250824112103.jpg", "IMG20250824112130.jpg"]),
    "modak-candle": ("Modak candle", [
        "IMG20250827095128.jpg", "IMG20250827094954.jpg", "IMG20250827095723.jpg",
        "IMG20250827095934.jpg", "IMG20250827100134.jpg", "IMG20250827100041.jpg"]),
    "pillar-candle": ("Pillar Candle", [
        "IMG20251106204512.jpg", "IMG20251106204423.jpg", "InShot_20251112_232719563.jpg"]),
    "tealight-candle": ("Tealight candle", [
        "IMG20251009091952.jpg", "IMG20251009091519.jpg", "IMG20251017092457.jpg",
        "IMG20251017092722.jpg", "IMG20251017093211.jpg", "IMG20251014223359.jpg"]),
    "treelyn-candle": ("Treelyn Candle", [
        "IMG20251208212921.jpg", "IMG20251208212451.jpg", "IMG20251208212741.jpg",
        "IMG20251208214036.jpg"]),
    "winter-reindeer-light-candle": ("Winter Reindeer Light Candle", [
        "IMG20251208205141.jpg", "IMG20251208205002.jpg", "IMG20251208210524.jpg",
        "IMG20251208210412.jpg", "IMG20251208205621.jpg", "IMG20251208212343.jpg"]),
    "yin-yang-candle": ("Yin & Yang Candle", [
        "IMG20251107203234.jpg", "IMG20251106205328.jpg", "IMG20251106205722.jpg",
        "IMG20251106210000.jpg", "IMG20251106205239.jpg"]),
    "you-make-my-heart-melt": ("You make my heart melt", [
        "IMG20250309192710.jpg", "IMG20250309190106.jpg", "IMG20250309192727.jpg",
        "IMG20250309192008.jpg", "IMG20250309192801.jpg", "IMG20250309193847.jpg"]),
}


def confirmation_candle():
    """Crop of the unlit Lavender Dream jar for the order confirmation page. The flame is drawn on top in
    src/components/checkout/candle-art.tsx, whose wick coordinates depend on this exact crop."""
    im = ImageOps.exif_transpose(Image.open(RAW / "Lavender Dream" / "IMG20250824112422.jpg")).convert("RGB")
    im = im.crop((389, 1481, 2389, 3981)).resize((960, 1200), Image.LANCZOS)
    im.save(PUB / "brand" / "candle-lavender.jpg", "JPEG", quality=82, optimize=True, progressive=True)


def whatsapp_icon():
    """scenture data/image.png has its "transparent" checkerboard painted in, so key out everything that is not green."""
    src = Image.open(RAW / "image.png").convert("RGB")
    green = (0, 187, 56)
    alpha = Image.new("L", src.size)
    # how green a pixel is: 0 for the grey/white squares, 255 for the solid icon, in between on its smooth edge
    alpha.putdata([min(255, max(0, (g - r - 4) * 255 // 170)) for r, g, b in src.getdata()])
    icon = Image.new("RGBA", src.size, green + (0,))
    icon.putalpha(alpha)
    icon = icon.crop(alpha.point(lambda v: 255 if v > 20 else 0).getbbox())
    icon.thumbnail((192, 192), Image.LANCZOS)
    icon.save(PUB / "brand" / "whatsapp.png", optimize=True)


def photos():
    manifest = {}
    for slug, (folder, files) in PRODUCTS.items():
        out_dir = PUB / "products" / slug
        out_dir.mkdir(parents=True, exist_ok=True)
        items = []
        for i, name in enumerate(files, 1):
            src = RAW / folder / name
            im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
            dest = out_dir / f"{i:02d}.jpg"
            im.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
            items.append({"src": f"/products/{slug}/{i:02d}.jpg", "width": im.width, "height": im.height})
            print(f"{slug}/{dest.name}  {im.size}  {dest.stat().st_size // 1024} KB")
        manifest[slug] = items
    out = ROOT / "src" / "data" / "images.generated.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(manifest, indent=1))
    print("wrote", out.relative_to(ROOT))


def logo():
    (PUB / "brand").mkdir(parents=True, exist_ok=True)
    im = Image.open(LOGO).convert("RGB")
    bg = im.getpixel((5, 5))
    cream = (245, 239, 222)  # sampled from the lettering
    lum = lambda p: 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]
    span = lum(cream) - lum(bg)
    # alpha = how far each pixel sits between the sage background and the cream mark
    a = Image.new("L", im.size)
    a.putdata([max(0, min(255, round(255 * (lum(p) - lum(bg)) / span))) for p in im.getdata()])
    box = a.point(lambda v: 255 if v > 140 else 0).getbbox()
    pad = 40
    box = (box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad)
    a = a.crop(box)
    a = a.point(lambda v: 0 if v < 12 else v)  # drop jpeg noise

    def tinted(color):
        out = Image.new("RGBA", a.size, color + (0,))
        out.putalpha(a)
        return out

    tinted(cream).save(PUB / "brand" / "logo-cream.png", optimize=True)
    tinted((88, 100, 72)).save(PUB / "brand" / "logo-sage.png", optimize=True)  # for light backgrounds
    print("logo", a.size)

    # favicon / app icon: the original sage tile, cropped tight on the S-and-flame mark
    s = 1600 / 800
    icon = im.crop((int(250 * s), int(194 * s), int(550 * s), int(494 * s))).resize((512, 512), Image.LANCZOS)
    icon.save(ROOT / "src" / "app" / "icon.png", optimize=True)
    icon.resize((180, 180), Image.LANCZOS).save(ROOT / "src" / "app" / "apple-icon.png", optimize=True)
    # also the full original logo tile (social share / OG)
    im.resize((1200, 1200), Image.LANCZOS).save(PUB / "brand" / "logo-tile.jpg", quality=88, optimize=True)


def videos():
    out_dir = PUB / "products" / "coconut-candle"
    out_dir.mkdir(parents=True, exist_ok=True)
    clips = sorted((RAW / "Coconut candle").glob("*.MP4"))
    for i, clip in enumerate(clips, 1):
        dest = out_dir / f"clip-{i}.mp4"
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(clip), "-vf", "scale=1280:-2", "-c:v", "libx264",
             "-crf", "28", "-preset", "slow", "-an", "-movflags", "+faststart", "-pix_fmt", "yuv420p", str(dest)],
            check=True)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-ss", "2", "-i", str(dest), "-frames:v", "1", "-q:v", "4",
             str(out_dir / f"clip-{i}.jpg")], check=True)
        print(dest.relative_to(ROOT), dest.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    logo()
    photos()
    confirmation_candle()
    whatsapp_icon()
    videos()
