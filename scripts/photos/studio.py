"""Ürün fotoğraflarını stüdyo görünümüne getirir (Desktop/fotiler bal → public/images/urun/<id>-N).
Ürünün kendisi değişmez (döndürme, rötuş, üretim yok): rembg ile arka planı ayrılır, sıcak düz stüdyo
zeminine ortalanır, altına yumuşak temas gölgesi konur, hafif netleştirilir.
Ürün kareyi zaten dolduruyorsa (kuruyemiş yığını gibi) fotoğraf kesilmez; kare kırpılıp aynı ışık ayarı uygulanır.
Kullanım (rembg kurulu Python): python scripts/photos/studio.py [--onizleme KLASOR]
Sonunda src/components/photo.js'teki "// Gerçek ürün fotoğrafları" listesini günceller."""
import os
import sys
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageOps
from rembg import new_session, remove
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
SRC = os.path.expanduser(r'~/Desktop/fotiler bal')
PREVIEW = sys.argv[sys.argv.index('--onizleme') + 1] if '--onizleme' in sys.argv else None
OUT = PREVIEW or os.path.join(ROOT, 'public', 'images', 'urun')
S = 1220  # kare çıktı

# dosya adı (uzantısız) → ürün kimliği; aynı kimliğe ikinci fotoğraf -2 olur.
MAP = {
    'petek bal': 'cerceve', 'karakovan balı': 'karakovan', 'karakovan balı2': 'karakovan',
    'sepet karakovan balı': 'sepet-karakovan', 'kaya balı': 'kaya-bali', 'çember bal': 'cember-bal',
    'polenli pergalı balı': 'polenli-pergali-bal', 'süzme çiçek balı': 'suzme', 'süzme yayla balı': 'suzme-yayla',
    'süzme sepet karakovan balı': 'sepet-karakovan-suzme', 'süzme kaya balı': 'kaya-bali-suzme',
    'süzme saf kestane balı': 'kestane', 'süzme saf çam balı': 'cam-bali', 'krem bal': 'krem',
    'arı sütü': 'ari-sutu', 'arı ürünleri karışımı': 'ari-urunleri-karisimi', 'propolis': 'propolis',
    'polen': 'polen', 'bal mumu': 'balmumu', 'dibek kahvesi': 'dibek-kahvesi', 'kürt kahvesi': 'kurt-kahvesi',
    'sıvı menengiç kahvesi': 'sivi-menengic', 'taze çekilmiş iri menengiç kahvesi': 'menengic-kahvesi',
    'ana çatlak siir fıstığı': 'fistik', 'ince kabuklu ceviz': 'ince-kabuklu-ceviz', 'yerli ceviz': 'ceviz',
    'üzüm pekmezi': 'pekmez', 'bak pekmezi': 'bal-pekmezi', 'yerli tahin': 'tahin',
}


# Kesilince doğal durmayanlar (petek parçaları, kuruyemiş yığını): fotoğraf kesilmez, kare kırpılıp ışığı düzeltilir.
FULL = {'cerceve', 'karakovan', 'sepet-karakovan', 'kaya-bali', 'polenli-pergali-bal', 'fistik', 'ceviz', 'ince-kabuklu-ceviz'}


def trim_base(a):
    """Kavanozun altına yapışan tabure/zemin parçasını keser: alt yarıda satır genişliği birden artıyorsa oradan aşağısı silinir."""
    rows = np.flatnonzero((a > 24).any(1))
    if len(rows) < 20:
        return a
    w = (a > 24).sum(1)
    mid = np.median(w[rows[len(rows) // 4: len(rows) * 3 // 4]])
    for r in rows[len(rows) // 2:]:
        if w[r] > mid * 1.25:
            a[r:] = 0
            break
    return a


def backdrop():
    """Sıcak, düz stüdyo zemini: üstten hafif ışık, alta doğru bir ton koyu."""
    y = np.linspace(0, 1, S)[:, None]
    x = np.linspace(-1, 1, S)[None, :]
    top, bottom = np.array([246, 234, 220]), np.array([226, 206, 184])
    t = np.clip(y * 1.05 + (x ** 2) * 0.12, 0, 1)[..., None]
    img = top * (1 - t) + bottom * t
    return Image.fromarray(img.astype(np.uint8), 'RGB')


def clean_mask(a):
    lab, n = ndimage.label(a > 24)
    if n > 1:
        sizes = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
        a[np.isin(lab, np.flatnonzero(sizes < sizes.max() * .04) + 1)] = 0
    return a


def grade(im):
    im = ImageOps.autocontrast(im, cutoff=0.4)
    im = ImageEnhance.Color(im).enhance(1.05)
    return im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))


def studio(im, session, full=False):
    if full:
        return grade(ImageOps.fit(im, (S, S), Image.LANCZOS, centering=(0.5, 0.5)))
    small = im.copy()
    small.thumbnail((1600, 1600), Image.LANCZOS)
    cut = remove(small, session=session, post_process_mask=True)
    a = clean_mask(trim_base(np.array(cut.getchannel('A'))))
    box = Image.fromarray(a).point(lambda v: 255 if v > 24 else 0).getbbox()
    fill = (a > 24).mean()
    edges = sum([a[:4].mean() > 60, a[-4:].mean() > 60, a[:, :4].mean() > 60, a[:, -4:].mean() > 60])
    if box is None or fill > 0.55 or edges >= 3:
        # Ürün kareyi dolduruyor: kesmek doğal durmaz; kare kırp, ışığı düzelt.
        return grade(ImageOps.fit(im, (S, S), Image.LANCZOS, centering=(0.5, 0.5)))
    cut.putalpha(Image.fromarray(a))
    cut = cut.crop(box)
    rgb = grade(cut.convert('RGB'))
    cut = Image.merge('RGBA', (*rgb.split(), cut.getchannel('A')))
    k = min(S * 0.70 / cut.width, S * 0.70 / cut.height)
    cut = cut.resize((round(cut.width * k), round(cut.height * k)), Image.LANCZOS)
    bg = backdrop()
    base = round(S * 0.86)
    x, y = (S - cut.width) // 2, base - cut.height
    sh = Image.new('L', (S, S), 0)
    ImageDraw.Draw(sh).ellipse((x + cut.width * .06, base - 18, x + cut.width * .94, base + 18), fill=150)
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    bg.paste((92, 64, 40), (0, 0), sh)
    bg.paste(cut, (x, y), cut)
    return bg


def main():
    os.makedirs(OUT, exist_ok=True)
    session = new_session('isnet-general-use')
    count, sizes = {}, {}
    for f in sorted(os.listdir(SRC)):
        stem = os.path.splitext(f)[0]
        pid = MAP.get(stem)
        if not pid:
            print('atlandı:', f)
            continue
        count[pid] = count.get(pid, 0) + 1
        name = f'{pid}-{count[pid]}'
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f))).convert('RGB')
        out = studio(im, session, full=pid in FULL)
        base = os.path.join(OUT, name)
        out.save(f'{base}.jpg', quality=86, optimize=True, progressive=True)
        out.save(f'{base}-1220.webp', quality=82, method=6)
        out.resize((640, 640), Image.LANCZOS).save(f'{base}-640.webp', quality=80, method=6)
        sizes[f'urun/{name}'] = out.size
        print(name, out.size)
    if PREVIEW:
        return
    p = os.path.join(ROOT, 'src', 'components', 'photo.js')
    s = open(p, encoding='utf-8').read()
    mark = '  // Gerçek ürün fotoğrafları'
    start, end = s.index(mark), s.index('}\n\nexport function photo')
    keep = [line for line in s[start:end].splitlines()[1:] if "'galeri/" in line]
    lines = [f'{mark} (stüdyo: scripts/photos/studio.py) ve dükkân galerisi']
    lines += [f"  '{k}': [{w}, {h}]," for k, (w, h) in sizes.items()] + keep
    open(p, 'w', encoding='utf-8').write(s[:start] + '\n'.join(lines) + '\n' + s[end:])
    print(len(sizes), 'ürün fotoğrafı; photo.js güncellendi')


if __name__ == '__main__':
    main()
