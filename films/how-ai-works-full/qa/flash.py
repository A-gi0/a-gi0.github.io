"""Blinks: pictures that differ from the ones before AND after, while those two are alike.  python3 qa/flash.py [folder]"""
import cv2,numpy as np,sys,os
from multiprocessing import Pool
D=sys.argv[1] if len(sys.argv)>1 else 'out/f'; N=len([x for x in os.listdir(D) if x.endswith('.jpg')]); K=8
def rd(i): return cv2.resize(cv2.imread(f'{D}/{i:05d}.jpg',cv2.IMREAD_REDUCED_COLOR_4),(160,90),interpolation=cv2.INTER_AREA).astype(np.int16)
def part(a):
    b=min(a+500,N); F=[rd(i) for i in range(a,min(b+K+1,N))]; out=[]; bl=lambda x:cv2.blur(np.abs(x).astype(np.float32).mean(2),(9,9)).max()
    for j in range(1,len(F)-1):
        if a+j>b: break
        d=bl(F[j]-F[j-1])
        if d<5: continue
        for k in range(1,K+1):
            if j+k>=len(F): break
            m=min(bl(F[j+q]-F[j-1]) for q in range(k)); back=bl(F[j+k]-F[j-1]); last=bl(F[j+k]-F[j+k-1])
            if back<.35*m and last>.5*d and m>5: out.append((a+j,k,round(float(m),1),round(float(back),1))); break
    return out
if __name__=='__main__':
    with Pool(os.cpu_count()) as p: R=sorted({x for r in p.map(part,range(0,N,500)) for x in r})
    print(N,'pictures,',len(R),'blinks')
    for i,k,m,b in R: print(f'{int(i/30//60)}:{i/30%60:05.2f} picture {i} lasts {k}, differs {m}, returns to {b}')
