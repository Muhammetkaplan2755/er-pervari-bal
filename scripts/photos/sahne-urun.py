"""Her ürünün gerçek fotoğraf kesimini (public/images/vitrin/<id>.webp) boş sahneye (sahne-bos.png)
kavanozun durduğu yere yerleştirir: tabanı tahtada, altında gölge, sahnenin sıcak akşam ışığına uyacak ton.
Çıktı: public/images/vitrin-sahne/<id>.webp (1036×1554). Kullanım: python scripts/photos/sahne-urun.py"""
import os
from PIL import Image, ImageChops, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
CUT = os.path.join(ROOT, 'public', 'images', 'vitrin')
OUT = os.path.join(ROOT, 'public', 'images', 'vitrin-sahne')
S = 1.5  # sahne 691×1036 → 1036×1554 (ürün kesimleri daha keskin kalsın)
BASE_Y, CX, MAX_W, MAX_H = 832, 328, 272, 455  # kavanozun tabanı; ürün bal kaşığına binmesin diye biraz solda ve dar
# Üstten çekilmiş (yatık) ürünler biraz daha küçük durur.
SMALL = {'cerceve': .82, 'propolis': .8, 'fistik': .85, 'balmumu': .9}

os.makedirs(OUT, exist_ok=True)
scene = Image.open(os.path.join(HERE, 'sahne-bos.png')).convert('RGB')
scene = scene.resize((round(scene.width * S), round(scene.height * S)), Image.LANCZOS)
warm = Image.new('RGB', (1, 1), (255, 236, 205))

for f in sorted(os.listdir(CUT)):
    pid = f.rsplit('.', 1)[0]
    p = Image.open(os.path.join(CUT, f)).convert('RGBA')
    k = min(MAX_W / p.width, MAX_H / p.height) * SMALL.get(pid, 1) * S
    p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    # sahnenin sıcak ışığı: hafif sıcak çarpım + biraz yumuşatılmış kontrast
    rgb = ImageChops.multiply(p.convert('RGB'), warm.resize(p.size))
    rgb = Image.blend(rgb, Image.new('RGB', p.size, (186, 140, 84)), .06)
    p = Image.merge('RGBA', (*rgb.split(), p.getchannel('A')))
    x = round(CX * S - p.width / 2)
    y = round(BASE_Y * S - p.height)
    out = scene.copy()
    # temas gölgesi
    sh = Image.new('L', out.size, 0)
    sw, shh = round(p.width * .92), round(26 * S)
    sh.paste(255, (x + (p.width - sw) // 2, round(BASE_Y * S - shh * .55), x + (p.width + sw) // 2, round(BASE_Y * S + shh * .45)))
    sh = sh.filter(ImageFilter.GaussianBlur(14 * S)).point(lambda a: int(a * .55))
    out.paste((40, 24, 10), (0, 0), sh)
    out.paste(p, (x, y), p)
    out.save(os.path.join(OUT, f'{pid}.webp'), quality=82, method=6)
    print(pid, p.size)
