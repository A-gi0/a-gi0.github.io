"""The barrier that lifts: its long, thin arm swings too far between two pictures for optical flow, which draws it twice. Here the arm is
taken off each picture and turned around its hinge to where it should be.   python3 even.py barrier, tween.py, then python3 arm.py"""
import cv2, glob, json, os, sys
import numpy as np
from even import times
A,Z=36,92; fs=sorted(glob.glob('raw/barrier/*.jpg')); u,t,_,_=times(fs); F={i:cv2.imread(fs[i]).astype(np.float32) for i in u if A-4<=i<=Z+4}; H,W=F[max(F)].shape[:2]; yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# the scene without the arm: the upper right from a picture in which it lies, the rest from one in which it stands
lo,hi=F[min(F)],cv2.imread(fs[112]).astype(np.float32); m=cv2.GaussianBlur(((yy<520)&(xx>1180)).astype(np.float32),(0,0),12)[...,None]; P=hi*(1-m)+lo*m
g=lambda x:cv2.GaussianBlur(np.minimum(np.abs(x-P).mean(2),14),(0,0),11)          # as wide as the arm, so that its middle counts, not an edge
# where the arm is: the angle and the hinge that gather the most of what differs from the empty scene
def strength(D,hx,hy,a):
    r=np.arange(260,1210,3.); x,y=hx-r*np.cos(a),hy-r*np.sin(a); ok=(x>4)&(x<W-4)&(y>4)&(y<H-4); x,y=x[ok],y[ok]; return D[y.astype(int),x.astype(int)].mean() if ok.sum()>60 else 0
def angle(D,hx,hy,a0,span,n): q=np.linspace(a0-span,a0+span,n); s=[strength(D,hx,hy,a) for a in q]; k=int(np.argmax(s)); return q[k],s[k]
Ds={i:g(f) for i,f in F.items()}; best=None
for hx in range(1480,1600,10):
    for hy in range(596,648,6):
        s=sum(angle(Ds[i],hx,hy,np.radians(40),np.radians(42),85)[1] for i in list(Ds)[6::3]); best=max(best or (0,),(s,hx,hy))
_,hx,hy=best; th={}
for i in F:
    a,_=angle(Ds[i],hx,hy,np.radians(40),np.radians(44),177); th[i]=angle(Ds[i],hx,hy,a,np.radians(.6),61)[0]
K=sorted(F); ta=np.array([t[u.index(i)] for i in K]); an=np.maximum.accumulate(np.array([th[i] for i in K])); k=np.array([.25,.5,.25]); sm=an.copy(); sm[1:-1]=np.convolve(an,k,'valid')
print('hinge',hx,hy,'angles',[(i,round(float(np.degrees(th[i])),1)) for i in K])
def band(a,w=34):                                                       # the arm and a little around it
    d=np.abs((xx-hx)*np.sin(a)-(yy-hy)*np.cos(a)); l=-((xx-hx)*np.cos(a)+(yy-hy)*np.sin(a)); return (np.clip((w+14-d)/14,0,1)*np.clip((l+70)/30,0,1)*np.clip((1290-l)/30,0,1))[...,None]
def at(p):
    a=float(np.interp(p,ta,sm)); j=int(np.argmin(np.abs(an-a)+1e-3*np.abs(ta-p))); f=F[K[j]]; m=band(an[j]); L=(f-P)*m
    M=cv2.getRotationMatrix2D((float(hx),float(hy)),-float(np.degrees(a-an[j])),1); o=f*(1-m)+P*m+cv2.warpAffine(L,M,(W,H),flags=cv2.INTER_LINEAR)
    # the middle of the arm is the arm itself, so that nothing behind it shines through
    k=band(a)*np.clip((max(12,20-7.5*a)-1-np.abs((xx-hx)*np.sin(a)-(yy-hy)*np.cos(a)))/4,0,1)[...,None]*(-((xx-hx)*np.cos(a)+(yy-hy)*np.sin(a))<1180)[...,None]; return np.clip(o*(1-k)+cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)*k,0,255).astype(np.uint8)
n=0
for i in range(A,Z+1): cv2.imwrite(f'frames/barrier/{i+1:04d}.jpg',at(i),[1,95]); n+=1
for x in json.load(open('tween.json')):
    _,name,f=x.split('/')
    if name!='barrier': continue
    i,q=f[:-4].split('_'); p=int(i)-1+int(q)/8
    if A<=p<=Z: os.makedirs('tween/barrier',exist_ok=True); cv2.imwrite(x,at(p),[1,94]); n+=1
print('made',n)
