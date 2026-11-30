"""Prépare les photos du site WBS.

Les originaux (non versionnés) sont dans site/photos-src/.
Pour chaque photo : correction d'orientation, suppression des métadonnées (EXIF/GPS),
redimensionnement en plusieurs largeurs, export WebP + JPEG dans public/img/photos/,
et écriture de site/photos.json (dimensions, texte alternatif, crédit) pour le générateur.

Usage : python3 site/photos.py
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "site" / "photos-src"
OUT = ROOT / "public" / "img" / "photos"
MANIFEST = ROOT / "site" / "photos.json"
WIDTHS = [640, 1280, 1920]
DD = "Delphine Danielou"

# slug: (fichier original, texte alternatif, crédit)
PHOTOS = {
    "gaby-portrait": ("FKT_Mercantour_2026_01_DD_0010.jpg", "Portrait de profil de Gabriela en montagne, lunettes relevées sur la tête", DD),
    "arrivee-menton": ("FKT_Mercantour_2026_05_DD_0006.jpg", "L’équipe d’assistance et les pacers réunis à l’arrivée à Menton", DD),
    "vallon": ("FKT_Mercantour_2026_02_DD_0007.jpg", "Vallons et forêts du Mercantour sous un ciel nuageux", DD),
    "vallon-vertical": ("FKT_Mercantour_2026_02_DD_0009.jpg", "Crêtes et alpages du Mercantour baignés de soleil", DD),
    "arrivee-cocteau": ("FKT_Mercantour_2026_05_DD_0004.jpg", "Gabriela, mains sur les hanches, devant le musée Jean Cocteau à Menton", DD),
    "gaby-course": ("FKT_Mercantour_2026_01_DD_0031.jpg", "Gabriela court dans les hautes herbes au coucher du soleil", DD),
    "cretes": ("FKT_Mercantour_2026_02_DD_0006.jpg", "Crêtes déchiquetées du Mercantour sous un ciel d’orage", DD),
    "lac": ("FKT_Mercantour_2026_04_DD_0009.jpg", "Lac de montagne aux eaux sombres, un refuge niché au pied des sommets", DD),
    "pancarte": ("FKT_Mercantour_2026_05_DD_0007.jpg", "Pancarte dessinée à la main : « Gaby, Titan du Mercantour »", DD),
    "drapeaux": ("FKT_Mercantour_2026_03_DD_0004.jpg", "Drapeaux italien et occitan accrochés à un refuge", DD),
    "chamois": ("FKT_Mercantour_2026_04_DD_0011.jpg", "Trois chamois dans un pierrier, dans la brume", DD),
    "trio": ("FKT_Mercantour_2026_06_DD_0003.jpg", "Fanny, Gabriela et Mathilde, le bureau de WBS, souriantes et enlacées pendant un tournage", DD),
    "gaby-vallee": ("FKT_Mercantour_2026_01_DD_0006.jpg", "Gabriela de dos, face aux sommets éclairés par le soleil couchant", DD),
    "torrent": ("FKT_Mercantour_2026_01_DD_0003.jpg", "Torrent caillouteux entre les mélèzes", DD),
    "refuge": ("FKT_Mercantour_2026_03_DD_0001.jpg", "Intérieur chaleureux d’un refuge, comptoir décoré", DD),
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for slug, (name, alt, credit) in PHOTOS.items():
        src = SRC / name
        im = Image.open(src)
        im.draft("RGB", (2400, 2400))  # décodage JPEG réduit : beaucoup plus rapide sur les 8192 px
        im = ImageOps.exif_transpose(im).convert("RGB")
        w0, h0 = im.size
        widths = [w for w in WIDTHS if w < w0] + ([min(w0, WIDTHS[-1])] if w0 <= WIDTHS[-1] else [])
        widths = sorted(set(widths)) or [w0]
        for w in widths:
            h = round(h0 * w / w0)
            r = im.resize((w, h), Image.LANCZOS)
            # Aucune métadonnée n'est recopiée (pas d'exif=) : GPS et appareil supprimés
            r.save(OUT / f"{slug}-{w}.webp", "WEBP", quality=78, method=6)
            r.save(OUT / f"{slug}-{w}.jpg", "JPEG", quality=80, optimize=True, progressive=True)
        manifest[slug] = {"w": w0, "h": h0, "widths": widths, "alt": alt, "credit": credit}
        print(f"{slug:16} {w0}x{h0} → {widths}")
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
