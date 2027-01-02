"""Clips in which something moves only in every second or third picture (looks like lag): looks at small blocks, not at the whole picture.
python3 qa/held.py [clip ...]   prints: clip, how many pictures are held in the middle of a movement, and where"""
import cv2,numpy as np,glob,os,sys
from multiprocessing import Pool
def one(n):
    cv2.setNumThreads(1); F=[cv2.GaussianBlur(cv2.imread(f,0),(0,0),2)[::4,::4].astype(np.float32) for f in sorted(glob.glob(f'frames/{n}/*.jpg'))]
    if len(F)<20: return n,[],0
    # blocks of 60x60 film pixels
    D=np.array([cv2.blur(np.abs(a-b),(15,15))[7::15,7::15] for a,b in zip(F,F[1:])]); d=np.sort(D.reshape(len(D),-1),1)[:,-4:].mean(1); h=[]
    for i in range(1,len(d)-2):
        l,r=d[max(0,i-2):i].max(),d[i+1:i+3].max()
        if min(l,r)>1.5 and d[i]<.35*min(l,r): h.append(i+1)
    return n,h,float(d.max())
if __name__=='__main__':
    names=sys.argv[1:] or sorted(d for d in os.listdir('frames') if os.path.isdir('frames/'+d) and len(os.listdir('frames/'+d))>=20)
    with Pool(4) as p:
        for n,h,m in p.imap(one,names): print(f'{n:16s} held {len(h):3d}  raw:{"y" if os.path.exists("raw/"+n) else "-"}',h[:40],flush=True)
