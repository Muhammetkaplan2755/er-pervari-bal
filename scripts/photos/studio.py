"""Ürün fotoğraflarını stüdyo sahnesine yerleştirir (Desktop/fotiler bal → public/images/urun/<id>-N).
Ürünün kendisi değişmez (döndürme, rötuş, yapay üretim yok). Sahne: sıcak krem fon, yandan yumuşak ışık,
önde yuvarlak bir kürsü; ürün kürsünün üstünde, altında temas gölgesi.
Üç yerleştirme biçimi:
  cut    : rembg ile arka plan ayrılır (kavanoz, kutu, paket). box = önce bu bölgeye kırp (oran 0–1).
  circle : fotoğrafın box bölgesi daire olarak kesilir (yuvarlak petek, kâsedeki kuruyemiş, kalıp mum).
  tile   : fotoğrafın box bölgesi köşeleri yuvarlatılmış dikdörtgen olarak kesilir (tepsideki petek).
  jar    : cut gibi; ama kavanoz/kutu dışbükey olduğu için maskenin her satırı soldan sağa doldurulur
           (cam saydamlığından, elden ya da yansımadan kalan oyuklar kapanır). 4. değer: üstten bu oranlık
           kısım (bez kapak gibi düzensiz yer) olduğu gibi bırakılır.
Kullanım (rembg kurulu Python): python scripts/photos/studio.py [--onizleme KLASOR]
Sonunda src/components/photo.js'teki ürün listesini günceller (galeri satırları korunur)."""
import os
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps
from rembg import new_session, remove
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
SRC = os.path.expanduser(r'~/Desktop/fotiler bal')
PREVIEW = sys.argv[sys.argv.index('--onizleme') + 1] if '--onizleme' in sys.argv else None
OUT = PREVIEW or os.path.join(ROOT, 'public', 'images', 'urun')
S = 1220  # kare çıktı

# dosya adı (uzantısız) → (ürün kimliği, biçim, kutu (sol, üst, sağ, alt) oran olarak)
MAP = {
    'petek bal': ('cerceve', 'tile', (0.0, 0.04, 1.0, 0.96)),
    'karakovan balı': ('karakovan', 'circle', (0.12, 0.40, 0.88, 1.0)),
    'karakovan balı2': ('karakovan', 'circle', (0.08, 0.30, 0.92, 1.0)),
    'sepet karakovan balı': ('sepet-karakovan', 'circle', (0.05, 0.35, 0.95, 1.0)),
    'kaya balı': ('kaya-bali', 'circle', (0.08, 0.40, 1.0, 1.0)),
    'çember bal': ('cember-bal', 'tile', (0.0, 0.04, 1.0, 0.79)),
    'polenli pergalı balı': ('polenli-pergali-bal', 'tile', (0.0, 0.33, 1.0, 0.98)),
    'süzme çiçek balı': ('suzme', 'jar', (0.25, 0.19, 0.72, 0.78), 0.25),
    'süzme yayla balı': ('suzme-yayla', 'cut', None),
    'süzme sepet karakovan balı': ('sepet-karakovan-suzme', 'jar', (0.23, 0.20, 0.74, 0.83), 0.08),
    'süzme kaya balı': ('kaya-bali-suzme', 'cut', None),
    'süzme saf kestane balı': ('kestane', 'cut', (0.22, 0.25, 0.78, 0.69)),
    'süzme saf çam balı': ('cam-bali', 'cut', None),
    'krem bal': ('krem', 'cut', None),
    'arı sütü': ('ari-sutu', 'cut', None),
    'arı ürünleri karışımı': ('ari-urunleri-karisimi', 'jar', (0.275, 0.13, 0.85, 0.95), 0.08),  # soldaki başparmak dışarıda kalsın
    'propolis': ('propolis', 'cut', None),
    'polen': ('polen', 'cut', None),
    'bal mumu': ('balmumu', 'circle', (0.08, 0.16, 0.92, 0.80)),
    'dibek kahvesi': ('dibek-kahvesi', 'cut', None),
    'kürt kahvesi': ('kurt-kahvesi', 'cut', None),
    'sıvı menengiç kahvesi': ('sivi-menengic', 'jar', (0.20, 0.16, 0.73, 0.81), 0.06),
    'taze çekilmiş iri menengiç kahvesi': ('menengic-kahvesi', 'cut', None),
    'ana çatlak siir fıstığı': ('fistik', 'circle', (0.0, 0.06, 1.0, 0.98)),
    'ince kabuklu ceviz': ('ince-kabuklu-ceviz', 'circle', (0.0, 0.02, 1.0, 0.80)),
    'yerli ceviz': ('ceviz', 'circle', (0.0, 0.10, 1.0, 0.85)),
    'üzüm pekmezi': ('pekmez', 'jar', (0.02, 0.09, 0.94, 0.93), 0.0),
    'bak pekmezi': ('bal-pekmezi', 'jar', (0.02, 0.09, 0.94, 0.93), 0.0),
    'yerli tahin': ('tahin', 'cut', None),
}

# Kesimden sonra kalan el/parmak izi: son görselde bu dikdörtgen yerel LaMa ile doldurulur (ürün değil, el siliniyor).
HAND_FIX = {'ari-urunleri-karisimi-1': (412, 318, 482, 520)}

PODIUM_Y = 0.80   # kürsü üst yüzeyinin ortası (S oranı)
PODIUM_W = 0.62


def scene():
    """Fon + ışık + kürsü. Ürün sonra kürsünün üstüne konur."""
    y = np.linspace(0, 1, S)[:, None]
    x = np.linspace(0, 1, S)[None, :]
    top, low = np.array([248, 238, 224.]), np.array([231, 212, 188.])
    img = top * (1 - y[..., None]) + low * y[..., None] + 0 * x[..., None]
    # yandan (sol üst) gelen yumuşak ışık hüzmesi
    beam = np.clip(1 - np.abs((x - 0.18) - (y * 0.55)) / 0.22, 0, 1) ** 2 * (1 - y) * 14
    img = np.clip(img + beam[..., None], 0, 255)
    bg = Image.fromarray(img.astype(np.uint8), 'RGB')
    d = ImageDraw.Draw(bg)
    cx, w = S / 2, S * PODIUM_W
    top_y, h, ry = S * PODIUM_Y, S * 0.13, S * 0.045
    # kürsü gövdesi (yandan gölgeli) ve üst yüzey
    body = Image.new('RGB', (int(w), int(h + ry)), 0)
    gx = np.linspace(0, 1, int(w))
    shade = (230 - 55 * np.abs(gx - 0.38) ** 1.1)[None, :, None] * np.array([1, 0.93, 0.85])[None, None, :]
    body = Image.fromarray(np.repeat(shade, int(h + ry), 0).astype(np.uint8), 'RGB')
    m = Image.new('L', body.size, 0)
    md = ImageDraw.Draw(m)
    md.rectangle((0, ry, w, h), fill=255)
    md.ellipse((0, h - ry, w, h + ry), fill=255)
    bg.paste(body, (int(cx - w / 2), int(top_y)), m)
    d.ellipse((cx - w / 2, top_y - ry, cx + w / 2, top_y + ry), fill=(242, 232, 219))
    return bg


def grade(im):
    im = ImageOps.autocontrast(im, cutoff=0.3, preserve_tone=True)  # renk tonu kaymasın (gri petek mora dönüyordu)
    im = ImageEnhance.Color(im).enhance(1.05)
    return im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))


def clean(a):
    lab, n = ndimage.label(a > 24)
    if n > 1:
        sizes = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
        a[np.isin(lab, np.flatnonzero(sizes < sizes.max() * .04) + 1)] = 0
    return a


def fill_rows(a, keep_top):
    """Kavanoz gibi dışbükey ürünlerde maskenin her satırını en sol ile en sağ nokta arasında doldurur."""
    m = ndimage.binary_fill_holes(a > 24)
    rows = np.flatnonzero(m.any(1))
    if len(rows) == 0:
        return a
    start = rows[0] + int((rows[-1] - rows[0]) * keep_top)
    body = rows[rows >= start]
    spans = np.array([(np.flatnonzero(m[r])[0], np.flatnonzero(m[r])[-1]) for r in body])
    mid = spans[len(spans) // 5: len(spans) * 4 // 5]
    pad = int(a.shape[1] * 0.01)
    lo, hi = int(np.median(mid[:, 0])) - pad, int(np.median(mid[:, 1])) + pad
    for r, (c0, c1) in zip(body, spans):
        # gövde genişliğinin dışına taşan parça (parmak, yansıma, tabure) atılır, içi doldurulur
        m[r, :] = False
        m[r, max(c0, lo):min(c1, hi) + 1] = True
    out = np.where(m, 255, 0).astype(np.uint8)
    return np.array(Image.fromarray(out).filter(ImageFilter.GaussianBlur(1.0)))


def crop_rel(im, box):
    if not box:
        return im
    w, h = im.size
    return im.crop((round(box[0] * w), round(box[1] * h), round(box[2] * w), round(box[3] * h)))


def piece(im, mode, box, session, keep_top=0.0):
    """Ürünü saydam RGBA parça olarak verir."""
    im = crop_rel(im, box)
    if mode in ('cut', 'jar'):
        im.thumbnail((1600, 1600), Image.LANCZOS)
        cut = remove(im, session=session, post_process_mask=True)
        a = clean(np.array(cut.getchannel('A')))
        if mode == 'jar':
            a = fill_rows(a, keep_top)
        cut.putalpha(Image.fromarray(a))
        cut = cut.crop(Image.fromarray(a).point(lambda v: 255 if v > 24 else 0).getbbox())
        rgb = grade(cut.convert('RGB'))
        return Image.merge('RGBA', (*rgb.split(), cut.getchannel('A')))
    if mode == 'circle':
        side = min(im.size)
        im = ImageOps.fit(im, (side, side), Image.LANCZOS)
        m = Image.new('L', (side, side), 0)
        ImageDraw.Draw(m).ellipse((2, 2, side - 2, side - 2), fill=255)
    else:  # tile
        side = max(im.size)
        if side > 1600:
            im = im.resize((round(im.width * 1600 / side), round(im.height * 1600 / side)), Image.LANCZOS)
        m = Image.new('L', im.size, 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius=min(im.size) // 12, fill=255)
    rgb = grade(im.convert('RGB'))
    return Image.merge('RGBA', (*rgb.split(), m.filter(ImageFilter.GaussianBlur(1.2))))


def place(p, mode):
    bg = scene()
    if mode in ('cut', 'jar') and p.width < p.height * 1.3:
        k = min(S * 0.50 / p.width, S * 0.62 / p.height)
    elif mode == 'jar':
        k = min(S * 0.74 / p.width, S * 0.52 / p.height)
    elif mode == 'circle':
        k = S * 0.56 / p.width
    else:
        k = min(S * 0.74 / p.width, S * 0.52 / p.height)
    p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    base = round(S * (PODIUM_Y + 0.02))  # ürünün altı kürsü yüzeyinin ortasına otursun
    x, y = (S - p.width) // 2, base - p.height
    sh = Image.new('L', (S, S), 0)
    ImageDraw.Draw(sh).ellipse((x + p.width * .08, base - 16, x + p.width * .92, base + 20), fill=170)
    bg.paste((90, 62, 38), (0, 0), sh.filter(ImageFilter.GaussianBlur(18)))
    bg.paste(p, (x, y), p)
    return bg


def main():
    os.makedirs(OUT, exist_ok=True)
    session = new_session('isnet-general-use')
    count, sizes = {}, {}
    for f in sorted(os.listdir(SRC)):
        stem = os.path.splitext(f)[0]
        if stem not in MAP:
            print('atlandı:', f)
            continue
        pid, mode, box, *rest = MAP[stem]
        count[pid] = count.get(pid, 0) + 1
        name = f'{pid}-{count[pid]}'
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f))).convert('RGB')
        out = place(piece(im, mode, box, session, *rest), mode)
        if name in HAND_FIX:
            from simple_lama_inpainting import SimpleLama
            m = Image.new('L', out.size, 0)
            ImageDraw.Draw(m).rounded_rectangle(HAND_FIX[name], radius=20, fill=255)
            out = SimpleLama()(out, m).crop((0, 0, *out.size))
        base = os.path.join(OUT, name)
        out.save(f'{base}.jpg', quality=86, optimize=True, progressive=True)
        out.save(f'{base}-1220.webp', quality=82, method=6)
        out.resize((640, 640), Image.LANCZOS).save(f'{base}-640.webp', quality=80, method=6)
        sizes[f'urun/{name}'] = out.size
        print(name, mode)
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
