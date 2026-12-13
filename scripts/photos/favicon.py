"""Site simgelerini (favicon) gerçek logodan üretir: public/images/logo/er-pervari-logo.webp →
favicon.ico (16/32/48), icon-192.png, icon-512.png, apple-touch-icon.png (180, beyaz zemin).
Google arama sonucundaki küçük simge buradan gelir (48'in katı, kare olmalı).
Kullanım: python scripts/photos/favicon.py"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
PUB = os.path.join(ROOT, 'public')
logo = Image.open(os.path.join(PUB, 'images', 'logo', 'er-pervari-logo.webp')).convert('RGBA')
logo = logo.crop(logo.getbbox())  # saydam kenarları at


def square(size, bg=(0, 0, 0, 0), pad=0.04):
    im = Image.new('RGBA', (size, size), bg)
    w = round(size * (1 - 2 * pad))
    h = round(logo.height * w / logo.width)
    im.alpha_composite(logo.resize((w, h), Image.LANCZOS), ((size - w) // 2, (size - h) // 2))
    return im


square(512).save(os.path.join(PUB, 'icon-512.png'), optimize=True)
square(192).save(os.path.join(PUB, 'icon-192.png'), optimize=True)
square(180, bg=(255, 255, 255, 255), pad=0.08).convert('RGB').save(os.path.join(PUB, 'apple-touch-icon.png'), optimize=True)
square(48).save(os.path.join(PUB, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
print('simgeler hazır')
