"""python3 join.py crops out: lays every drawn part over the picture before it, with a soft edge"""
import glob, json, sys, numpy as np
from PIL import Image
src, out = sys.argv[1:]; cur = None; RIM = (900, 969, 1526, 595)
for j in sorted(glob.glob(f'{src}/*.json')):
    b = json.load(open(j)); n = j[-9:-5]
    if b:
        x0, y0, x1, y1 = b; im = np.asarray(Image.open(f'{src}/{n}.png').convert('RGB'), np.float32); h, w = im.shape[:2]
        if (w, h) != (x1 - x0, y1 - y0): print(n, 'size', (w, h), 'wanted', (x1 - x0, y1 - y0))
        if cur is None:
            cur = im.copy(); first = im.copy(); Y, X = np.mgrid[:1080, :1920]
            # the floor in front of the right-hand rim: nothing ever falls there, and the dot's shadow would be cut off by the edge of a part
            floor = np.clip((Y - (RIM[1] + (X - RIM[0]) * (RIM[3] - RIM[1]) / (RIM[2] - RIM[0]))) / 8, 0, 1)[..., None] * np.clip((X - RIM[0]) / 80, 0, 1)[..., None]
        else:
            # the outermost pixels are smudged by the denoiser, and there are 40 of them to spare on every side
            r_ = lambda k: np.clip((k - 27) / 12, 0, 1); e = lambda n_, lo, hi: np.minimum(r_(np.arange(n_)) if lo else np.ones(n_), r_(np.arange(n_)[::-1]) if hi else np.ones(n_))
            m = (e(h, y0 > 0, y1 < 1080)[:, None] * e(w, x0 > 0, x1 < 1920)[None])[..., None]; r = cur[y0:y0 + h, x0:x0 + w]; cur[y0:y0 + h, x0:x0 + w] = r + (im - r) * m
    cur += (first - cur) * floor
    Image.fromarray(np.clip(cur + .5, 0, 255).astype(np.uint8)).save(f'{out}/{n}.jpg', quality=95, subsampling=0)
