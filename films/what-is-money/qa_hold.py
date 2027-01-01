"""python3 qa_hold.py: every drawn frame in out/f. Broken files, stretches where nothing moves, and pictures that change in a single frame.
Text that rests for half a second is fine. Longer is not, and a jump that isn't a world opening from the dot is a mistake."""
import glob
from PIL import Image,ImageChops
fs=sorted(glob.glob('out/f/*.jpg'));p=None;run=0;held=[];bad=[];jump=[]
for i,f in enumerate(fs):
    try: im=Image.open(f);im.draft('L',(480,270));im=im.convert('L');im.load()
    except Exception as e: bad.append((i,str(e)));continue
    if p is not None:
        d=ImageChops.difference(im,p)
        if d.getextrema()[1]<=1: run+=1
        else:
            if run>=3: held.append((round((i-run)/30,2),run))
            run=0
        h=d.histogram();m=sum(k*v for k,v in enumerate(h))/(im.width*im.height)
        if m>28: jump.append((round(i/30,2),round(m)))
    p=im
if run>=3: held.append((round((len(fs)-run)/30,2),run))
print('frames',len(fs),'broken',bad);print('held (second, frames)',held);print('jumps (second, size)',jump)
