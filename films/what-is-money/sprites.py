"""pics/*.png (cut-outs as they were generated) -> art/*.png, cropped and scaled, plus dashed outlines and art/sizes.js.
A solid loaf is baked, a dashed one is only promised."""
import glob, json, os, sys
import cv2, numpy as np
H = dict(loaf=300, salt=420, oven=640, fish=300, shoes=300, wood=300, lunch=420, shells=420, cow=560, sheep=560, offended=560, barrow=560, counter=420, press=600, old=760, bakery=800, house=700, shop=800, bank=800, gov=700, school=600, tv=640, plate=700, padlock=700, cap=440, holiday=640, hospital=560, barber=700, car=420, bigbakery=900, bigben=900, calendar=700, cbank=560, factory=640, leverbase=520, pagoda=800, tank=560, temple=640, bricks=420, book=560, gradcap=420, pedestal=560, beach=640, coffee=620, scissors=520, landlord=760, landlordb=652, drawer=760, drawero=760, guitar=800, auctioneer=640, usedcar=520)
SKIP = {'people', 'village', 'bed', 'lever', 'cat', 'bridge', 'robotbake'}
os.makedirs('art', exist_ok=True)
# pictures made earlier keep their sizes, so new ones can be added with only the new files in pics/
try: S = json.loads(open('art/sizes.js').read().split('=', 1)[1])
except FileNotFoundError: S = {}
def outline(a, name, col, dash, thick):
    """a dashed line along the edge of the alpha mask"""
    h, w = a.shape; p = 12; m = np.pad((a > 90).astype(np.uint8), p); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    c = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0].astype(float); k = np.ones(15)/15
    c = np.stack([np.convolve(np.r_[c[-7:, i], c[:, i], c[:7, i]], k, 'valid') for i in (0, 1)], 1); s = 4
    L = np.cumsum(np.r_[0, np.hypot(*np.diff(c, axis=0).T)]); n = max(1, round(L[-1]/dash)); im = np.zeros(((h+2*p)*s, (w+2*p)*s), np.uint8)
    for i in range(n):
        q = c[(L >= i*L[-1]/n) & (L < (i+.58)*L[-1]/n)]
        if len(q) > 1: cv2.polylines(im, [np.round(q*s).astype(np.int32)], False, 255, int(thick*s), cv2.LINE_AA)
    im = cv2.resize(im, (w+2*p, h+2*p), interpolation=cv2.INTER_AREA); o = np.zeros((*im.shape, 4), np.uint8); o[..., :3] = col; o[..., 3] = im
    cv2.imwrite(f'art/{name}.png', o); S[name] = [w+2*p, h+2*p]
for f in sorted(glob.glob('pics/*.png')):
    n = os.path.basename(f)[:-4]
    if sys.argv[1:] and n not in sys.argv[1:]: continue          # python3 sprites.py coffee … = only these
    if n in SKIP or n.endswith('.t'): continue
    x = cv2.imread(f, cv2.IMREAD_UNCHANGED)
    if x.shape[2] < 4: print('no alpha', n); continue
    a = x[..., 3]; q, lab, st, _ = cv2.connectedComponentsWithStats((a > 40).astype(np.uint8)); big = st[1:, 4].max(); keep = np.isin(lab, [i for i in range(1, q) if st[i, 4] > big*.002])
    near = cv2.dilate(keep.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0; x[~near] = 0; ys, xs = np.where(keep); x = x[ys.min():ys.max()+1, xs.min():xs.max()+1]
    h = H.get(n, 760); k = min(1, h/x.shape[0]); y = x.astype(np.float32); y[..., :3] *= y[..., 3:]/255                # premultiplied, so that no edge turns dark
    y = cv2.resize(y, None, fx=k, fy=k, interpolation=cv2.INTER_AREA); al = np.maximum(y[..., 3:], 1e-3); y[..., :3] = np.clip(y[..., :3]*255/al, 0, 255); y = y.round().astype(np.uint8)
    cv2.imwrite(f'art/{n}.png', y); S[n] = [y.shape[1], y.shape[0]]
    for N, col, t, d in (('loaf', (28, 25, 23), 7, 44), ('oven', (28, 25, 23), 7, 46), ('house', (28, 25, 23), 7, 46), ('coffee', (28, 25, 23), 7, 46), ('usedcar', (28, 25, 23), 8, 46)):
        if n == N: outline(y[..., 3], n+'o', col, d, t); outline(y[..., 3], n+'w', (255, 255, 255), d, t); outline(y[..., 3], n+'os', col, 2*d, 17); outline(y[..., 3], n+'ws', (255, 255, 255), 2*d, 17)
open('art/sizes.js', 'w').write('const ART='+json.dumps(S)); print(len(S), S)
