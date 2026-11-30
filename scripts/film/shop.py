"""python scripts/film/shop.py PATH_TO_ORIGINALS (Pillow). Masks use 450 x 600 proofs."""
from pathlib import Path
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageOps


source = Path(sys.argv[1])
output = Path(__file__).resolve().parents[2] / 'public/film/shop'
output.mkdir(parents=True, exist_ok=True)
shots = {
    'facade': ('0326', (49, 0, 405, 363)),
    'interior': ('0350', (0, 0, 416, 389)),
    'wall': ('0195', (0, 0, 450, 475)),
    'comb': ('0153', (0, 305, 338, 530)),
}
for shot, (number, crop) in shots.items():
    with Image.open(source / f'IMG-20261130-WA{number}.jpg') as original:
        image = ImageOps.exif_transpose(original).convert('RGB')
    factor = image.width / 450

    def scaled(points):
        return tuple(round(value * factor) for value in points)

    if shot == 'facade':
        box = scaled((357, 24, 405, 174))
        patch = image.crop(scaled((53, 205, 99, 350))).resize((box[2]-box[0], box[3]-box[1]))
        mask = Image.new('L', patch.size)
        ImageDraw.Draw(mask).rectangle((4, 4, patch.width-1, patch.height-4), fill=255)
        image.paste(patch, box, mask.filter(ImageFilter.GaussianBlur(3)))
    if shot == 'comb':
        mask = Image.new('L', image.size)
        outline = [(0,316),(8,309),(20,310),(31,307),(45,314),(57,326),(81,342),
                   (102,354),(125,364),(148,376),(167,383),(193,393),(215,403),
                   (241,419),(271,437),(304,456),(334,474),(335,485),(330,499),
                   (329,509),(318,521),(310,527),(301,525),(290,520),(270,509),
                   (250,502),(225,486),(202,477),(181,466),(158,453),(136,439),
                   (116,426),(95,415),(75,401),(53,385),(30,365),(10,345),(0,328)]
        ImageDraw.Draw(mask).polygon([scaled(point) for point in outline], fill=255)
        image.putalpha(mask.filter(ImageFilter.GaussianBlur(.35*factor)))
    image = image.crop(scaled(crop))
    for suffix, edge in [('sm', 960), ('lg', 1800)]:
        sized = image.copy()
        sized.thumbnail((edge, edge), Image.Resampling.LANCZOS)
        sized.save(output / f'{shot}-{suffix}.webp', quality=79, method=6)
    if shot == 'comb':
        continue
    depth = Image.new('L', (192, 192))
    pixels = depth.load()
    for row in range(192):
        for column in range(192):
            horizontal, vertical = column / 191, row / 191
            if shot == 'facade':
                distance = max(abs(horizontal-.51)/.335, (.69-vertical)/.235)
                relief = .14 + .72 * min(1, max(0, distance-.18)/.82)
            elif shot == 'interior':
                relief = max(0, .59-horizontal, (.45-vertical)*.65)*1.46 + .09
            else:
                relief = .24 + .38*vertical + .16*(1-horizontal)
            pixels[column, row] = round(255*relief)
    depth.filter(ImageFilter.GaussianBlur(2)).save(output / f'{shot}-depth.png', optimize=True)
