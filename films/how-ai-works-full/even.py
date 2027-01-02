"""Some filmed clips hold a picture for two or more pictures in a row, which looks like lag.
This keeps the pictures that are new, spreads them evenly in time and fills in the rest by optical flow:
python3 even.py <clip> ...   (the clip as it was is kept in raw/<clip>)"""
import glob, os, shutil, sys
from multiprocessing import Pool
import cv2, numpy as np
cv2.setNumThreads(0)                     # set before the first picture, or the worker processes wait for each other for ever
from tween import flows, tween

def times(fs):
    g = [cv2.resize(cv2.imread(f, 0), (480, 270), interpolation=cv2.INTER_AREA).astype(np.int16) for f in fs]
    d = np.array([np.abs(a-b).mean() for a, b in zip(g, g[1:])]); n = len(fs); dup = np.zeros(n, bool)
    # the same for the blocks that change the most: a small thing that moves is lost in the mean of a large, still picture
    e = np.array([np.sort(cv2.blur(np.abs(a-b).astype(np.float32), (15, 15))[7::15, 7::15].ravel())[-4:].mean() for a, b in zip(g, g[1:])])
    for i in range(1, n-2):                                              # picture i+1 repeats picture i, in the middle of a movement
        l, r = d[max(0, i-2):i].max(), d[i+1:i+3].max(); dup[i+1] = min(l, r) > .1 and d[i] < .4*min(l, r)
        l, r = e[max(0, i-2):i].max(), e[i+1:i+3].max(); dup[i+1] |= min(l, r) > 1.5 and e[i] < .35*min(l, r)
    u = [i for i in range(n) if not dup[i]]; t = np.array(u, float); m = len(u); off = t-np.arange(m)
    k = np.exp(-.5*(np.arange(-6, 7)/2.2)**2); k /= k.sum(); pad = np.r_[2*off[0]-off[6:0:-1], off, 2*off[-1]-off[-2:-8:-1]]
    s = np.convolve(pad, k, 'valid'); w = np.minimum(1, np.minimum(np.arange(m), np.arange(m)[::-1])/4)
    return u, np.arange(m)+off*(1-w)+s*w, int(dup.sum()), d

def one(job):
    name, i, a, b, f = job; A, B = [cv2.imread(f'raw/{name}/{x+1:04d}.jpg') for x in (a, b)]
    cv2.imwrite(f'even/{name}/{i+1:04d}.jpg', A if f < .03 else B if f > .97 else tween(A, B, f, flows(A, B)), [cv2.IMWRITE_JPEG_QUALITY, 95])

if __name__ == '__main__':
    jobs = []
    for name in sys.argv[1:]:
        if not os.path.exists(f'raw/{name}'): os.makedirs('raw', exist_ok=True); os.rename(f'frames/{name}', f'raw/{name}')
        fs = sorted(glob.glob(f'raw/{name}/*.jpg')); u, t, c, d = times(fs); os.makedirs(f'even/{name}', exist_ok=True); print(name, len(fs), 'pictures,', c, 'held', flush=True)
        for i in range(len(fs)):
            k = min(max(int(np.searchsorted(t, i, 'right'))-1, 0), len(u)-2); jobs.append((name, i, u[k], u[k+1], float(np.clip((i-t[k])/(t[k+1]-t[k]), 0, 1))))
    with Pool(4) as p: p.map(one, jobs, chunksize=2)
    for name in sys.argv[1:]:
        shutil.rmtree(f'frames/{name}', ignore_errors=True); os.rename(f'even/{name}', f'frames/{name}'); fs = sorted(glob.glob(f'frames/{name}/*.jpg')); print(name, 'held now', times(fs)[2])
