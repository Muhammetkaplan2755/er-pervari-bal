"""Ürün fotoğraflarını siteye hazırlar (Desktop/ball/ayrilmis → public/images/urun/).
Her fotoğraf için: AD.jpg (1220 px genişlik, yedek ve og:image), AD-640.webp, AD-1220.webp.
Sonunda src/components/photo.js'e eklenecek boyut listesini yazdırır.
Kullanım: python scripts/photos/urun-fotolari.py"""
import os
from PIL import Image, ImageOps

SRC = os.path.expanduser(r'~/Desktop/ball')
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'images', 'urun')
PICK = {  # her ürünün ilk fotoğrafı ana görsel; dik duran kare önde (sahibin eşleştirmesi, 2026-12-01)
    'cerceve': ['0356', '0383', '0134'],            # Petek bal (tenekede)
    'karakovan': ['0141', '0144', '0150'],
    'suzme': ['0290', '0294', '0310'],              # Süzme çiçek bal
    'sepet-karakovan-suzme': ['0246', '0315'],
    'kestane': ['0187', '0190', '0194'],
    'ari-sutu': ['0338', '0249', '0239'],
    'propolis': ['0231', '0229'],
    'polen': ['0316', '0274', '0355'],
    'balmumu': ['0291', '0295'],
    'menengic-kahvesi': ['0302', '0300'],
    'dibek-kahvesi': ['0070', '0073', '0077'],
    'fistik': ['0087', '0086'],                     # Siirt fıstığı
    'pekmez': ['0198', '0197'],                     # Üzüm pekmezi
    'tahin': ['0214', '0212'],
}
os.makedirs(OUT, exist_ok=True)
sizes = {}
for pid, ids in PICK.items():
    for n, i in enumerate(ids, 1):
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f'IMG-20261130-WA{i}.jpg'))).convert('RGB')
        name = f'{pid}-{n}'
        big = im.resize((1220, round(im.height * 1220 / im.width)), Image.LANCZOS) if im.width > 1220 else im
        big.save(os.path.join(OUT, f'{name}.jpg'), quality=82, optimize=True, progressive=True)
        big.save(os.path.join(OUT, f'{name}-1220.webp'), quality=80, method=6)
        im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS).save(os.path.join(OUT, f'{name}-640.webp'), quality=78, method=6)
        sizes[f'urun/{name}'] = big.size
for k, (w, h) in sizes.items():
    print(f"  '{k}': [{w}, {h}],")
