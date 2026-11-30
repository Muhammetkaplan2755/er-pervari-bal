"""Vitrin için ürünü fotoğraftan arka plansız keser (rembg, yerel model; fotoğrafın kendisi değişmez).
Çıktı: public/images/vitrin/<id>.webp (saydam, en uzun kenar 900 px), ürünün sınırına kırpılmış.
Kullanım (rembg kurulu bir Python ile): python scripts/photos/vitrin-kesim.py"""
import os
from PIL import Image, ImageOps
from rembg import new_session, remove

SRC = os.path.expanduser(r'~/Desktop/ball')
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'images', 'vitrin')
PICK = {
    'suzme': '0315', 'karakovan': '0141', 'cerceve': '0356', 'krem': '0336', 'polen': '0316',
    'tahin': '0214', 'pekmez': '0198', 'fistik': '0087', 'dibek-kahvesi': '0073',
    'menengic-kahvesi': '0302', 'balmumu': '0291', 'propolis': '0235',
}
os.makedirs(OUT, exist_ok=True)
session = new_session('isnet-general-use')
for pid, i in PICK.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f'IMG-20261130-WA{i}.jpg'))).convert('RGB')
    im.thumbnail((1600, 1600))
    cut = remove(im, session=session, post_process_mask=True)
    box = cut.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
    if box:
        pad = 12
        cut = cut.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(cut.width, box[2] + pad), min(cut.height, box[3] + pad)))
    cut.thumbnail((900, 900))
    cut.save(os.path.join(OUT, f'{pid}.webp'), quality=86, method=6)
    print(pid, cut.size)
