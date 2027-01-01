"""python3 join.py crops out: lays every drawn part over the picture before it, with a soft edge"""
import glob, json, sys, numpy as np
from PIL import Image
src, out = sys.argv[1:]; cur = None
for j in sorted(glob.glob(f'{src}/*.json')):
    b = json.load(open(j)); n = j[-9:-5]
    if b:
        x0, y0, x1, y1 = b; im = np.asarray(Image.open(f'{src}/{n}.png').convert('RGB'), np.float32); h, w = im.shape[:2]
        if (w, h) != (x1 - x0, y1 - y0): print(n, 'size', (w, h), 'wanted', (x1 - x0, y1 - y0))
        if cur is None: cur = im.copy()
        else:
            e = lambda n_, lo, hi: np.minimum(1, np.minimum(np.arange(n_) / 20 if lo else np.ones(n_), np.arange(n_)[::-1] / 20 if hi else np.ones(n_)))
            m = (e(h, y0 > 0, y1 < 1080)[:, None] * e(w, x0 > 0, x1 < 1920)[None])[..., None]; r = cur[y0:y0 + h, x0:x0 + w]; cur[y0:y0 + h, x0:x0 + w] = r + (im - r) * m
    Image.fromarray(np.clip(cur + .5, 0, 255).astype(np.uint8)).save(f'{out}/{n}.jpg', quality=95, subsampling=0)
