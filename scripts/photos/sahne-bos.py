"""Vitrin arka planı: sahne-kaynak.webp'teki kavanozu siler (sahibin kendi ürettiği görsel), boş sahneyi yazar.
Kavanoz maskesi = arka plan ayrıştırma maskesi (rembg, only_mask) ∩ kavanoz kutusu → bal kaşığı korunur.
Boşluk yerel LaMa modeliyle doldurulur (simple-lama-inpainting; ilk çalıştırmada model ağırlığı iner).
Kullanım (rembg + simple-lama-inpainting kurulu Python): python scripts/photos/sahne-bos.py MASKE.png"""
import os
import sys
import numpy as np
from PIL import Image, ImageFilter
from simple_lama_inpainting import SimpleLama

HERE = os.path.dirname(os.path.abspath(__file__))
img = Image.open(os.path.join(HERE, 'sahne-kaynak.webp')).convert('RGB')
seg = np.array(Image.open(sys.argv[1]).convert('L')) > 100
box = np.zeros_like(seg)
box[378:841, 208:488] = True  # kavanozun bulunduğu kutu (691×1036 görselde)
mask = Image.fromarray(((seg & box) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(17))
out = SimpleLama()(img, mask).crop((0, 0, *img.size))
out.save(os.path.join(HERE, 'sahne-bos.png'))
print('yazıldı: scripts/photos/sahne-bos.png')
