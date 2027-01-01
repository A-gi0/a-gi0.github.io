"""Pictures in between two neighbouring pictures of a clip, by optical flow, for clips that are stretched to fit the voice.
tween.json (written by `node render.mjs tween`) lists what the film needs: tween/<clip>/<picture>_<eighths>.jpg"""
import json, os, sys
from multiprocessing import Pool
import cv2, numpy as np

def flows(a, b):
    s = .5; ga, gb = [cv2.cvtColor(cv2.resize(x, None, fx=s, fy=s, interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY) for x in (a, b)]
    d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); d.setFinestScale(1); H, W = a.shape[:2]
    up = lambda f: cv2.resize(cv2.GaussianBlur(f, (0, 0), 2), (W, H), interpolation=cv2.INTER_LINEAR) / s
    return up(d.calc(ga, gb, None)), up(d.calc(gb, ga, None))

def tween(a, b, k, fl):
    f, g = fl; H, W = a.shape[:2]; x, y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
    wa = cv2.remap(a, x - k*f[..., 0], y - k*f[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    wb = cv2.remap(b, x - (1-k)*g[..., 0], y - (1-k)*g[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    return np.clip(wa*(1-k) + wb*k, 0, 255).astype(np.uint8)

def pair(job):
    (name, i), ks = job; cv2.setNumThreads(1)
    a, b = [cv2.imread(f'frames/{name}/{j:04d}.jpg') for j in (i, i+1)]
    if a is None: return 0
    if b is None: b = a
    fl = flows(a, b); os.makedirs(f'tween/{name}', exist_ok=True)
    for k in ks: cv2.imwrite(f'tween/{name}/{i:04d}_{k}.jpg', tween(a, b, k/8, fl), [cv2.IMWRITE_JPEG_QUALITY, 94])
    return len(ks)

if __name__ == '__main__':
    jobs = {}
    for u in json.load(open('tween.json')):
        if os.path.exists(u): continue
        _, name, f = u.split('/'); i, k = f[:-4].split('_'); jobs.setdefault((name, int(i)), []).append(int(k))
    with Pool(int(sys.argv[1]) if len(sys.argv) > 1 else 4) as p: print('made', sum(p.map(pair, sorted(jobs.items()), chunksize=1)), 'pictures in between')
