"""python3 qa_dot.py: the red ball around every seam between drawn scenes and scenes with depth, in the finished pictures in out/f.
Lists where it jumps or blinks. Needs events.json (node render.mjs stills 1). A red cross or a red line near the ball can give a false alarm: look."""
import json,cv2,numpy as np
from multiprocessing import Pool
def dot(i):                                             # the largest round red thing in a picture: x, y, radius
    a=cv2.imread(f'out/f/{i:05d}.jpg').astype(int);m=(a[...,2]>165)&(a[...,1]<105)&(a[...,0]<95);b=None
    for x,y,w,h,n in cv2.connectedComponentsWithStats(m.astype('uint8'))[2][1:]:
        if n>=30 and .75<h/w<1.33 and n>=.6*h*w and (b is None or n>b[0]): b=(int(n),int(x+w//2),int(y+h//2),int((h+w)//4))
    return b and b[1:]
def seam(job):
    name,lo,hi=job;P=[dot(i) for i in range(lo,hi)]
    return name,[(round((lo+k+1)/30,2),p,q) for k,(p,q) in enumerate(zip(P,P[1:])) if (p is None)!=(q is None) or (p and q and np.hypot(p[0]-q[0],p[1]-q[1])>130)]
if __name__=='__main__':
    e=json.load(open('events.json'));N=round(e['total']*30)-1;J=[]
    for n,a,b in e['deep']: J+=[(n+' begins',max(0,round(a*30)-3),round(a*30)+8),(n+' ends',round(b*30)-15,min(N,round(b*30)+4))]
    with Pool(4) as p:
        for n,r in p.map(seam,J,1): print(n,r or 'ok')
