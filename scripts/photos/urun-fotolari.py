"""Ürün ve dükkân fotoğraflarını siteye hazırlar (Desktop/ball → public/images/urun/ ve public/images/galeri/).
Her fotoğraf için: AD.jpg (1220 px genişlik, yedek ve og:image), AD-640.webp, AD-1220.webp.
Fotoğraflar olduğu gibi kalır (yalnızca boyut küçültülür; kırpma, döndürme, rötuş yok).
Sonunda src/components/photo.js'teki boyut listesini kendisi günceller.
Kullanım: python scripts/photos/urun-fotolari.py"""
import os
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
SRC = os.path.expanduser(r'~/Desktop/ball')
# Her ürünün ilk fotoğrafı ana görsel; dik duran kare önde (sahibin eşleştirmesi, 2026-12-01).
PICK = {
    'urun/cerceve': ['0356', '0383', '0134', '0360', '0384', '0389'],        # Petek bal (tenekede)
    'urun/karakovan': ['0141', '0144', '0150', '0140', '0146', '0153'],
    'urun/suzme': ['0290', '0294', '0310', '0321', '0308'],                  # Süzme çiçek bal
    'urun/sepet-karakovan-suzme': ['0246', '0315'],
    'urun/kestane': ['0187', '0190', '0194', '0196'],
    'urun/ari-sutu': ['0338', '0249', '0239', '0336', '0248'],
    'urun/propolis': ['0231', '0229', '0234', '0235'],
    'urun/polen': ['0316', '0274', '0324', '0312', '0222', '0355'],
    'urun/balmumu': ['0291', '0295', '0217', '0223', '0305', '0352'],
    'urun/menengic-kahvesi': ['0302', '0300', '0253', '0278', '0313', '0345'],
    'urun/dibek-kahvesi': ['0070', '0073', '0077', '0067', '0080'],
    'urun/fistik': ['0087', '0086', '0083', '0088'],                         # Siirt fıstığı
    'urun/pekmez': ['0198', '0197'],                                         # Üzüm pekmezi
    'urun/tahin': ['0214', '0212', '0206', '0216'],
    # Dükkândan kareler (ana sayfa galerisi)
    'galeri/dukkan': ['0340', '0349', '0365', '0371', '0358', '0374', '0367', '0353', '0195', '0230'],
}

sizes = {}
for base, ids in PICK.items():
    os.makedirs(os.path.join(ROOT, 'public', 'images', os.path.dirname(base)), exist_ok=True)
    for n, i in enumerate(ids, 1):
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f'IMG-20261130-WA{i}.jpg'))).convert('RGB')
        name = f'{base}-{n}'
        out = os.path.join(ROOT, 'public', 'images', name)
        big = im.resize((1220, round(im.height * 1220 / im.width)), Image.LANCZOS) if im.width > 1220 else im
        big.save(f'{out}.jpg', quality=82, optimize=True, progressive=True)
        big.save(f'{out}-1220.webp', quality=80, method=6)
        im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS).save(f'{out}-640.webp', quality=78, method=6)
        sizes[name] = big.size

# photo.js: "// Gerçek ürün fotoğrafları" satırından listenin sonuna kadar yeniden yazılır.
p = os.path.join(ROOT, 'src', 'components', 'photo.js')
s = open(p, encoding='utf-8').read()
mark = '  // Gerçek ürün fotoğrafları'
start = s.index(mark)
end = s.index('}\n\nexport function photo')
lines = [f'{mark} ve dükkân galerisi (scripts/photos/urun-fotolari.py yazar)']
lines += [f"  '{k}': [{w}, {h}]," for k, (w, h) in sizes.items()]
open(p, 'w', encoding='utf-8').write(s[:start] + '\n'.join(lines) + '\n' + s[end:])
print(len(sizes), 'fotoğraf; photo.js güncellendi')
