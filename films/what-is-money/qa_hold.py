"""python3 qa_hold.py [from to]: every drawn frame in out/f (or only those seconds). Broken files, stretches where nothing moves, and
pictures that change in a single frame. Text that rests for half a second is fine. Longer is not, and a jump that isn't a world opening from the dot is a mistake."""
import glob,sys
from multiprocessing import Pool
from PIL import Image,ImageChops
def part(job):                                          # the difference between each picture and the one before it
    fs,a,b=job;p=None;r=[]
    for i in range(max(0,a-1),b):
        try: im=Image.open(fs[i]);im.draft('L',(480,270));im=im.convert('L');im.load()
        except Exception as e: r.append((i,None,str(e)));continue
        if p is not None and i>=a: d=ImageChops.difference(im,p);h=d.histogram();r.append((i,d.getextrema()[1],sum(k*v for k,v in enumerate(h))/(im.width*im.height)))
        p=im
    return r
if __name__=='__main__':
    fs=sorted(glob.glob('out/f/*.jpg'));A,B=[int(float(x)*30) for x in sys.argv[1:3]] if len(sys.argv)>2 else (0,len(fs));B=min(B,len(fs));n=(B-A)//16+1;run=0;held=[];bad=[];jump=[]
    with Pool(4) as q: R=[x for r in q.map(part,[(fs,a,min(B,a+n)) for a in range(A,B,n)]) for x in r]
    for i,e,m in R+[(B,9,0)]:
        if e is None: bad.append((i,m));continue
        if e<=1: run+=1
        else:
            if run>=3: held.append((round((i-run)/30,2),run))
            run=0
        if m>28: jump.append((round(i/30,2),round(m)))
    print('frames',B-A,'broken',bad);print('held (second, frames)',held);print('jumps (second, size)',jump)
