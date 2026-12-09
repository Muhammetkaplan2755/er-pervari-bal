"""Sahibin logo görselinin (beyaz zeminli JPG) beyaz zeminini saydam yapar, logoya kırpar.

Kullanım: <python> scripts/photos/logo.py <logo.jpg>
Çıktı: public/images/logo/er-pervari-logo.webp (720 px genişlik)
"""
import os
import sys

from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'images', 'logo')
W = 720

im = Image.open(sys.argv[1]).convert('RGBA')
w, h = im.size
# Kenardaki beyaz zemini dolgu ile saydam yap; altıgenin siyah çerçevesi dolguyu durdurur.
for x, y in [(w // 2, 5), (w // 2, h - 5), (w - 5, h // 2), (w - 5, 5), (w - 5, h - 5), (60, 5), (60, h - 5)]:
    if im.getpixel((x, y))[0] > 200:
        ImageDraw.floodfill(im, (x, y), (255, 255, 255, 0), thresh=60)
# Sol kenardaki ince koyu şerit (ekran görüntüsü artığı) logonun parçası değil.
px = im.load()
for x in range(w):
    col_dark = sum(1 for y in range(0, h, 4) if px[x, y][3] and sum(px[x, y][:3]) < 150)
    if col_dark < h // 8:
        continue
    for y in range(h):
        px[x, y] = (0, 0, 0, 0)
im = im.crop(im.getbbox())
im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
os.makedirs(OUT, exist_ok=True)
im.save(os.path.join(OUT, 'er-pervari-logo.webp'), quality=88, method=6)
print(im.size)
