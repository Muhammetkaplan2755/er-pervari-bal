"""Sahibin "balccı" klasöründeki arıcılık sahası çekimlerini ürün görseline çevirir.

Fotoğraf olduğu gibi kalır: arka plan değiştirilmez, ürün yeniden çizilmez.
Yalnızca 3:4 kırpma (yatay fotoğraflarda), boyutlandırma ve hafif netleştirme yapılır.
Çıktı: public/images/urun/<id>-<n>.jpg (1220x1627) + -1220.webp + -640.webp
Kullanım: <python> scripts/photos/yeni_fotolar.py "C:/Users/USER/Desktop/balccı"
Not: studio.py / studio_fix.py eski stüdyo görsellerini üretir; çalıştırılırsa bu görsellerin üzerine yazar.
"""
import os
import sys
import time

from PIL import Image, ImageFilter, ImageOps

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'images', 'urun')
W, H = 1220, 1627  # 3:4

# Ürün kimliği -> [(dosya, yatay fotoğrafta ürünün yatay merkezi 0..1)]; ilk fotoğraf ana görsel.
MAP = {
    'cerceve': [('petek bal.jpeg', .5)],
    'karakovan': [('kara kovan.jpeg', .71)],
    'sepet-karakovan': [('Sepet karakovan balı 3.jpeg', .5), ('sepetkarakovan balı.jpeg', .5),
                        ('Sepet karakovan 7.jpeg', .5), ('sepet karakovan .jpeg', .64)],
    'kaya-bali': [('Kaya balı .jpeg', .5), ('Kaya balı 2.jpeg', .5), ('kayabalı.jpeg', .5), ('kaya balı.jpeg', .47)],
    'cember-bal': [('çember bal.jpeg', .5)],
    'polenli-pergali-bal': [('Polenli pergalı petek bal.jpeg', .5), ('Polenli pergalı petek bal2.jpeg', .5)],
    'suzme': [('süzme çiçek balı.jpeg', .5)],
    'suzme-yayla': [('süzme yayla balı.jpeg', .5)],
    'sepet-karakovan-suzme': [('Süzme saf sepet karakovan balı .jpeg', .5)],
    'kaya-bali-suzme': [('Süzme saf kaya balı .jpeg', .5)],
    'kestane': [('süzme kestane balı.jpeg', .5)],
    'cam-bali': [('süzme çam balı.jpeg', .5)],
    'krem': [('krem bal.jpeg', .5)],
    'ari-sutu': [('arı sütü.jpeg', .5)],
    'ari-urunleri-karisimi': [('Arı ürünleri karışımı 2.jpeg', .5), ('arı ürünleri karışımı.jpeg', .5)],
    'propolis': [('propolis.jpeg', .5)],
    'polen': [('polen.jpeg', .5)],
    'balmumu': [('bal mumu.jpeg', .5)],
    'dibek-kahvesi': [('Dibek kahvesi .jpeg', .5)],
    'kurt-kahvesi': [('Kürt kahvesi .jpeg', .5)],
    'sivi-menengic': [('Sıvı menengiç kahvesi .jpeg', .5)],
    'menengic-kahvesi': [('Taze çekilmiş iri menengiç kahvesi .jpeg', .5)],
    'fistik': [('Ana çatla siirt fıstığı .jpeg', .5)],
    'ince-kabuklu-ceviz': [('İnce kabuklu ceviz .jpeg', .5)],
    'ceviz': [('Yerli ceviz.jpeg', .5), ('Yerli ceviz2.jpeg', .5)],
    'pekmez': [('üzüm pekmezi.jpeg', .5)],
    'bal-pekmezi': [('bal pekmezi.jpeg', .5)],
    'balli-dilme': [('bal dilme.jpeg', .5)],
    'tahin': [('yerli tahin.jpeg', .5)],
}


def to_3x4(im, cx):
    w, h = im.size
    if w * 4 > h * 3:  # fazla geniş: ürün merkezinden 3:4 kes
        cw = h * 3 // 4
        x = min(max(int(w * cx - cw / 2), 0), w - cw)
        return im.crop((x, 0, x + cw, h))
    ch = w * 4 // 3
    y = (h - ch) // 2
    return im.crop((0, y, w, y + ch))


def save(im, path, **kw):
    # Windows'ta dosya izleyici (dev sunucusu, antivirüs) kısa süre kilitleyebiliyor: birkaç kez dene.
    for i in range(5):
        try:
            return im.save(path, **kw)
        except OSError:
            if i == 4:
                raise
            time.sleep(0.5)


def main():
    files = {f.strip().casefold(): f for f in os.listdir(SRC)}
    for pid, shots in MAP.items():
        for n, (name, cx) in enumerate(shots, 1):
            im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, files[name.strip().casefold()]))).convert('RGB')
            im = to_3x4(im, cx).resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2))
            base = os.path.join(OUT, f'{pid}-{n}')
            save(im, base + '.jpg', quality=84, optimize=True, progressive=True)
            save(im, base + '-1220.webp', quality=80, method=6)
            save(im.resize((640, 853), Image.LANCZOS), base + '-640.webp', quality=78, method=6)
        print(pid, len(shots))


if __name__ == '__main__':
    main()
