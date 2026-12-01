"""Vitrin için ürünü fotoğraftan arka plansız keser (rembg, yerel model; ürünün kendisi değişmez, döndürülmez).
Yalnızca netlik artırılır (hafif keskinleştirme). Arka plan sitede düz renktir (stüdyo görünümü).
Çıktı: public/images/vitrin/<id>.webp (en uzun kenar 1400 px) ve <id>-700.webp (kartlar için), saydam,
ürünün sınırına kırpılmış.
Kullanım (rembg kurulu bir Python ile): python scripts/photos/vitrin-kesim.py"""
import os
from PIL import Image, ImageFilter, ImageOps
from rembg import new_session, remove

SRC = os.path.expanduser(r'~/Desktop/ball')
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'images', 'vitrin')
PICK = {
    'suzme': '0315', 'karakovan': '0141', 'cerceve': '0356', 'krem': '0336', 'polen': '0316',
    'tahin': '0214', 'pekmez': '0198', 'fistik': '0087', 'dibek-kahvesi': '0073',
    'menengic-kahvesi': '0302', 'balmumu': '0291', 'propolis': '0235',
}


def sharpen(cut):
    """Yalnızca renk kanallarını keskinleştirir; kenar maskesi (alfa) olduğu gibi kalır."""
    rgb = cut.convert('RGB').filter(ImageFilter.UnsharpMask(radius=1.4, percent=80, threshold=2))
    return Image.merge('RGBA', (*rgb.split(), cut.getchannel('A')))


os.makedirs(OUT, exist_ok=True)
session = new_session('isnet-general-use')
for pid, i in PICK.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f'IMG-20261130-WA{i}.jpg'))).convert('RGB')
    im.thumbnail((2400, 2400), Image.LANCZOS)
    cut = remove(im, session=session, post_process_mask=True)
    box = cut.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
    if box:
        pad = 12
        cut = cut.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(cut.width, box[2] + pad), min(cut.height, box[3] + pad)))
    for size, name in ((1400, f'{pid}.webp'), (700, f'{pid}-700.webp')):
        out = cut.copy()
        out.thumbnail((size, size), Image.LANCZOS)
        sharpen(out).save(os.path.join(OUT, name), quality=88, method=6)
    print(pid, cut.size)
