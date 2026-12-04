"""Dükkân galerisi fotoğraflarını siteye hazırlar (Desktop/ball → public/images/galeri/).
Her fotoğraf için: AD.jpg (1220 px genişlik, yedek ve og:image), AD-640.webp, AD-1220.webp.
Fotoğraflar olduğu gibi kalır (yalnızca boyut küçültülür; kırpma, döndürme, rötuş yok).
Sonunda src/components/photo.js'teki boyut listesini kendisi günceller.
Kullanım: python scripts/photos/urun-fotolari.py"""
import os
from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
SRC = os.path.expanduser(r'~/Desktop/ball')
# Ürün fotoğrafları artık scripts/photos/studio.py ile üretiliyor; burada yalnızca dükkân galerisi kaldı.
PICK = {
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
keep = [line for line in s[start:end].splitlines()[1:] if "'urun/" in line]  # studio.py'nin yazdıkları kalır
lines = [s[start:end].splitlines()[0]] + keep
lines += [f"  '{k}': [{w}, {h}]," for k, (w, h) in sizes.items()]
open(p, 'w', encoding='utf-8').write(s[:start] + '\n'.join(lines) + '\n' + s[end:])
print(len(sizes), 'fotoğraf; photo.js güncellendi')
