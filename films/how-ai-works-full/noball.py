"""The laptop beside the data centre: the filmed ball flies in jerks, so it is taken out of every picture (its shadow stays) and the drawn
dot sits, jumps and lands in its place. What lies behind the ball comes from a picture in which the ball is somewhere else; the six
pictures in which it leaves the laptop are made anew between the ones before and after.   python3 noball.py, then even.py datacentre, then
python3 noball.py back: puts the filmed ball back along a smooth arc, for the small pictures of this clip (frames/datacentreball)"""
import cv2, numpy as np, os, sys
from tween import flows, tween
N='frames/datacentre/%04d.jpg'; RAW='new23/dc_raw/%04d.jpg'; F=[cv2.imread(RAW%i) for i in range(1,122)]; H,W=F[0].shape[:2]; yy,xx=np.mgrid[0:H,0:W]; Q=[cv2.IMWRITE_JPEG_QUALITY,96]
def ball(im):
    b,g,r=[im[...,k].astype(int) for k in range(3)]; m=((r>120)&(r-g>75)&(g<120)).astype(np.uint8); n,l,s,c=cv2.connectedComponentsWithStats(m); k=1+np.argmax(s[1:,4]); x,y,w,h,_=s[k]; return x+w/2,y+h/2,max(w,h)/2
B=[ball(f) for f in F]
if 'back' in sys.argv:
    x0,y0,r0=B[0]; r0+=.5; os.makedirs('frames/datacentreball',exist_ok=True)
    for i in range(121):
        k=min(max((i-40)/18,0),1); x=742+543*k; y=673-512*k-1080*k*(1-k); r=52-4*k; M=np.float32([[r/r0,0,x-x0*r/r0],[0,r/r0,y-y0*r/r0]]); im=cv2.imread(N%(i+1)).astype(np.float32)
        a=np.clip(r-np.hypot(xx-x,yy-y),0,1)[...,None].astype(np.float32); s=cv2.warpAffine(F[0],M,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32); cv2.imwrite(f'frames/datacentreball/{i+1:04d}.jpg',np.clip(im*(1-a)+s*a,0,255).astype(np.uint8),Q)
    sys.exit()
def without(i,j):
    x,y,r=B[i]; S,D=[F[k].astype(np.float32) for k in (j,i)]; d=np.hypot(xx-x,yy-y); S+=np.median((D-S)[(d>r+22)&(d<r+34)],0)
    a=np.clip((r+20-d)/12,0,1)[...,None]; return np.clip(D*(1-a)+S*a,0,255).astype(np.uint8)
def shade(i,j):                                     # the same, but the shadow around the ball runs on underneath it
    x,y,r=B[i]; m=(np.hypot(xx-x,yy-y)<r+11).astype(np.uint8)*255; X,Y,w,h=cv2.boundingRect(m); return cv2.seamlessClone(F[j],F[i],m,(X+w//2,Y+h//2),cv2.NORMAL_CLONE)
out={i:without(i,min((j for j in range(41,121) if np.hypot(B[j][0]-B[i][0],B[j][1]-B[i][1])>B[j][2]+B[i][2]+45),key=lambda j:abs(j-i))) for i in range(47,121)}
for i in range(41): out[i]=shade(i,52)
fl=[cv2.GaussianBlur(f,(0,0),28) for f in flows(out[40],out[47])]              # the lid only, not the fading shadow
for i in range(41,47): out[i]=tween(out[40],out[47],(i-40)/7,fl)
for i,o in out.items(): cv2.imwrite(N%(i+1),o,Q)
