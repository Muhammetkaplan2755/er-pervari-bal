"""Kaynak fotoğrafta elle işaretlenen sınırın yakınında kesim yapar."""
import os
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter, ImageOps

from studio import MAP, OUT, SRC, place


# Noktalar fotoğrafın 320 piksel genişliğindeki önizlemesinde, saat yönünde.
PEKMEZ = """
14,57 19,53 52,51 151,49 249,52 289,54 295,59 295,99 286,102
288,107 281,111 281,125 288,131 290,143 286,151 279,295 278,315
280,325 272,337 264,345 260,365 251,378 233,386 220,393 196,397
163,400 131,400 101,396 77,390 63,383 47,375 43,363 39,346
31,334 28,324 30,316 26,240 25,157 20,150 18,136 22,127 25,124
23,112 18,108 20,101 13,99
"""
OUTLINES = {
    'pekmez': PEKMEZ,
    'bal-pekmezi': PEKMEZ,
    'sivi-menengic': """
69,80 77,75 96,75 208,76 222,78 226,81 226,95 224,99 217,100
218,105 216,109 217,115 222,118 226,125 225,151 221,258
219,296 216,309 213,315 209,326 201,333 187,339 166,342 143,343
121,341 105,335 96,329 91,319 87,314 83,301 80,281 70,141
70,126 73,119 78,115 78,105 74,101 75,99 69,96
""",
    'kestane': """
104,106 109,101 131,100 174,100 198,102 205,106 208,113 205,126
210,131 215,139 219,148 222,166 216,161 210,157 205,154
204,236 203,259 200,267 195,277 188,283 177,288 161,290
143,290 125,287 116,281 110,273 106,260 104,247 104,168
98,169 92,166 84,166 85,162 79,164 82,155 69,152 70,149
82,148 82,140 84,133 94,131 105,128 103,119
""",
    'cam-bali': """
85,87 92,81 107,77 144,75 178,74 218,77 231,81 237,91
238,113 237,120 249,123 277,131 277,134 251,127 242,127
249,138 251,146 260,162 264,175 270,188 264,184 256,175
245,173 237,167 235,264 234,304 231,324 224,337 212,350
198,356 177,361 154,362 130,360 115,356 105,351 94,339
88,326 85,309 83,284 83,167 76,169 69,176 64,183 67,171
73,160 75,151 76,144 72,135 77,127 88,118 85,113 82,100
""",
    'suzme-yayla': """
85,115 94,109 125,107 171,107 202,110 213,115 219,124
219,139 217,146 224,153 230,163 229,178 224,188 219,205
215,203 215,246 214,295 212,314 204,332 200,341 185,347
164,353 143,355 121,352 105,346 95,338 89,327 85,311
85,209 85,185 80,189 69,191 66,187 59,187 61,179 56,181
60,171 66,161 66,149 75,144 83,139 85,134 84,127
""",
    'sepet-karakovan-suzme': """
79,98 85,94 113,93 165,93 206,94 222,97 225,100 225,113
220,114 219,118 220,122 217,126 224,131 229,139 229,151
226,251 225,288 226,302 222,316 216,326 211,338 200,344
181,349 160,351 139,351 118,348 103,341 96,335 92,326
83,315 79,303 79,287 75,146 76,135 84,126 83,121 84,116
81,115 79,111
""",
    'ari-urunleri-karisimi': """
84,80 89,74 108,67 138,62 165,61 194,63 220,68 244,76
253,85 254,102 251,111 246,116 246,121 242,126 248,131
255,139 257,148 254,187 250,254 246,331 243,347 236,365
225,380 215,387 200,393 182,398 165,399 145,397 126,393
108,387 94,378 84,368 78,356 74,342 72,323 73,261
75,201 78,152 81,134 88,123 91,117 85,112 81,106
""",
}


BASE_CURVES = {
    'pekmez': [
        (28.3, 315),
        (28.3, 322.3, 29, 329.3, 33, 335.3),
        (35.7, 344, 40.3, 360.3, 44.3, 365.3),
        (54.3, 382.7, 96.7, 398.7, 143.3, 400),
        (194.7, 401.3, 244.7, 388.3, 260.7, 369),
        (266.7, 360, 271.3, 345, 274, 334.7),
        (279.7, 328, 281, 320, 281, 315),
    ],
    'sivi-menengic': [
        (83, 283),
        (82.7, 293, 82.7, 308, 86.3, 313.3),
        (91.7, 321.3, 91.3, 326.7, 94.3, 332),
        (113.3, 348, 180.3, 345.3, 206, 327),
        (211.7, 320.7, 212, 313.3, 216, 308),
        (218, 302.7, 219.7, 290, 219.7, 283),
    ],
    'kestane': [
        (104.7, 246),
        (105, 258.3, 105.3, 266, 108.7, 270.7),
        (113.3, 278.3, 113.7, 283, 119, 284.3),
        (135.3, 292.3, 175.3, 293, 190.3, 283.3),
        (195, 280.7, 196.7, 272.7, 199.7, 268),
        (202.7, 260.7, 203, 251.7, 203, 246),
    ],
    'cam-bali': [
        (84.7, 296),
        (84.7, 310, 87, 322.3, 93, 332.3),
        (96.3, 339, 101, 346, 108.7, 350),
        (134.7, 366, 189, 364, 213, 347.7),
        (217.7, 343, 218.7, 338, 223, 334.7),
        (230.7, 320.7, 233, 306.7, 233.3, 296),
    ],
    'suzme-yayla': [
        (85.3, 291),
        (85.3, 312, 89, 324.3, 98, 337.3),
        (100, 342, 105, 345.3, 111.3, 347.3),
        (136, 358, 172.3, 357.7, 193.3, 345.7),
        (198, 343, 200.7, 340.3, 201.3, 336),
        (210.3, 325.3, 214.3, 304.7, 214.7, 291),
    ],
    'sepet-karakovan-suzme': [
        (78, 280),
        (79, 291, 78, 307.3, 82.7, 317),
        (86, 323.3, 90, 328, 92.7, 335),
        (94.7, 340.3, 106, 344.7, 116, 347),
        (145.7, 355.7, 182.3, 351.3, 200.7, 341.3),
        (208, 337.7, 209.3, 333.3, 212.7, 328),
        (221.3, 316, 226.3, 295, 225, 280),
    ],
}


def refine_base(alpha, pid, scale, x, y):
    curves = BASE_CURVES['pekmez' if pid == 'bal-pekmezi' else pid]
    p0 = np.array(curves[0])
    t = np.linspace(0, 1, 100)[:, None]
    path = [p0[None, :]]
    for segment in curves[1:]:
        p1, p2, p3 = np.reshape(segment, (3, 2))
        path.append((1-t)**3*p0 + 3*(1-t)**2*t*p1 + 3*(1-t)*t**2*p2 + t**3*p3)
        p0 = p3
    points = np.rint(np.vstack(path) * scale - [x, y]).astype(np.int32)
    traced = np.zeros_like(alpha)
    cv2.fillPoly(traced, [points], 1)
    start = points[0, 1]
    transition = round(scale * 5)
    for row in range(start, start + transition):
        old, new = np.flatnonzero(alpha[row]), np.flatnonzero(traced[row])
        if len(old) and len(new):
            mix = (row-start) / transition
            left, right = np.rint(old[[0,-1]]*(1-mix) + new[[0,-1]]*mix).astype(int)
            alpha[row] = 0
            alpha[row, left:right+1] = 1
    alpha[start+transition:] = traced[start+transition:]


def cut(im, pid):
    im.thumbnail((1800, 2400), Image.Resampling.LANCZOS)
    scale = im.width / 320
    points = np.array([tuple(map(int, pair.split(','))) for pair in OUTLINES[pid].split()])
    points = np.rint(points * scale).astype(np.int32)
    x, y, w, h = cv2.boundingRect(points)
    pad = round(12 * scale)
    x, y = max(0, x - pad), max(0, y - pad)
    rgb = np.array(im.crop((x, y, points[:, 0].max() + pad, points[:, 1].max() + pad)))
    mask = np.zeros(rgb.shape[:2], np.uint8)
    cv2.fillPoly(mask, [points - np.array([x, y], dtype=np.int32)], 1)
    # Dar bir bantta gerçek renk sınırına oturt. İçteki camı saydamlaştırma.
    radius = round(3 * scale)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * radius + 1,) * 2)
    labels = np.where(mask, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8)
    labels[cv2.erode(mask, kernel) > 0] = cv2.GC_FGD
    labels[cv2.dilate(mask, kernel) == 0] = cv2.GC_BGD
    cv2.grabCut(rgb, labels, None, None, None, 3, cv2.GC_INIT_WITH_MASK)
    alpha = (labels % 2).astype(np.uint8)
    if pid != 'ari-urunleri-karisimi':
        refine_base(alpha, pid, scale, x, y)
    if pid == 'ari-urunleri-karisimi':
        # Başparmakla örtülen ince şeritte aynı kavanozun karşı kenarını örnekle.
        # Her satır kendi cam, kapak ve içerik rengini korur.
        for row in range(len(mask)):
            height = (row + y) / scale
            if not 90 <= height <= 260:
                continue
            xs = np.flatnonzero(mask[row])
            if not len(xs):
                continue
            left, right = xs[[0, -1]]
            edge = np.interp(height, [90,95,103,112,122,135,152,165,180,195,209,220,260],
                             [80,85,94,100,104,105,103,100,94,86,80,76,69]) * scale - x
            end = min(right, int(edge + 3 * scale))
            if end <= left:
                continue
            idx = np.arange(left, end)
            mix = np.clip((end - idx) / (2 * scale), 0, 1)[:, None]
            rgb[row, idx] = mix * rgb[row, right - (idx - left) - round(scale)] + (1 - mix) * rgb[row, idx]
            alpha[row, :end] = mask[row, :end]
    count, components, stats, _ = cv2.connectedComponentsWithStats(alpha)
    if count > 2:
        alpha = (components == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    opacity = alpha * 255
    if pid == 'cam-bali':
        # İnce bağ ipinin parlak liflerini koyu ahşaptan ayır.
        yy, xx = np.ogrid[:alpha.shape[0], :alpha.shape[1]]
        u, v = (xx + x) / scale, (yy + y) / scale
        center = np.interp(u, [237, 242, 252, 260, 270, 279],
                           [126, 124.5, 124, 126.5, 130, 132.5])
        band = (u >= 237) & (u < 280) & (abs(v-center) < 4)
        fibers = np.clip((rgb[:, :, 1].astype(float) - 82) / 85, 0, 1)
        opacity = np.maximum(opacity, (255 * fibers * band).astype(np.uint8))
    matte = Image.fromarray(opacity).filter(ImageFilter.GaussianBlur(scale * 0.22))
    piece = Image.fromarray(rgb)
    piece.putalpha(matte)
    return piece.crop(matte.getbbox())


def main():
    cv2.setRNGSeed(0)
    for filename in sorted(os.listdir(SRC)):
        entry = MAP.get(Path(filename).stem)
        if not entry or entry[0] not in OUTLINES:
            continue
        pid = entry[0]
        with Image.open(Path(SRC) / filename) as source:
            result = place(cut(ImageOps.exif_transpose(source).convert('RGB'), pid), 'jar')
        base = Path(OUT) / f'{pid}-1'
        result.save(f'{base}.jpg', quality=86, optimize=True, progressive=True)
        result.save(f'{base}-1220.webp', quality=82, method=6)
        result.resize((640, 640), Image.Resampling.LANCZOS).save(f'{base}-640.webp', quality=80, method=6)


if __name__ == '__main__':
    main()
