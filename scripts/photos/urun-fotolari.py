"""Dükkân galerisi fotoğraflarını siteye hazırlar (Desktop/ball → public/images/galeri/).
Her fotoğraf için: AD.jpg (1220 px genişlik, yedek ve og:image), AD-640.webp, AD-1220.webp.
Fotoğraflar olduğu gibi kalır (yalnızca boyut küçültülür; döndürme, rötuş yok). Tek istisna CROP:
sahibin isteğiyle çöp kutusu, poşet ve çanta görünen kareler 3:4 oranı korunarak kırpılır.
Sonunda src/components/photo.js'teki boyut listesini kendisi günceller.
Kullanım: python scripts/photos/urun-fotolari.py"""
import os
import re
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
SRC = os.path.expanduser(r'~/Desktop/ball')
# Ürün fotoğrafları artık scripts/photos/studio.py ile üretiliyor; burada yalnızca dükkân galerisi kaldı.
PICK = {
    # Dükkândan kareler (ana sayfa galerisi)
    'galeri/dukkan': ['0340', '0349', '0365', '0371', '0358', '0374', '0367', '0353', '0195', '0230'],
}
# Sol üstten kalan pay (oran): çöp kutusu, poşet ve çantalar karenin sağ altında kalıyor.
CROP = {'0349': .66, '0365': .64, '0371': .73, '0358': .78, '0374': .82, '0353': .72}

sizes = {}
for base, ids in PICK.items():
    os.makedirs(os.path.join(ROOT, 'public', 'images', os.path.dirname(base)), exist_ok=True)
    for n, i in enumerate(ids, 1):
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f'IMG-20261130-WA{i}.jpg'))).convert('RGB')
        if i in CROP:
            im = im.crop((0, 0, round(im.width * CROP[i]), round(im.height * CROP[i])))
        name = f'{base}-{n}'
        out = os.path.join(ROOT, 'public', 'images', name)
        big = im.resize((1220, round(im.height * 1220 / im.width)), Image.LANCZOS) if im.width > 1220 else im
        big.save(f'{out}.jpg', quality=82, optimize=True, progressive=True)
        big.save(f'{out}-1220.webp', quality=80, method=6)
        im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS).save(f'{out}-640.webp', quality=78, method=6)
        sizes[name] = big.size

# photo.js: galeri satırlarının boyutları yerinde güncellenir.
p = os.path.join(ROOT, 'src', 'components', 'photo.js')
s = open(p, encoding='utf-8').read()
for k, (w, h) in sizes.items():
    s = re.sub(rf"'{k}': \[\d+, \d+\]", f"'{k}': [{w}, {h}]", s)
open(p, 'w', encoding='utf-8').write(s)
print(len(sizes), 'fotoğraf; photo.js güncellendi')
