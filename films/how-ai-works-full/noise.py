"""img/bread.png -> frames/noise: 8 frames of pure noise, then 61 steps of the picture appearing out of it."""
import numpy as np, os
from PIL import Image
os.makedirs('frames/noise',exist_ok=True); rng=np.random.default_rng(3); W,H=1120,630
im=np.asarray(Image.open('img/bread.png').convert('RGB').resize((W,H),Image.LANCZOS)).astype(float)/255
def noise(k): return np.asarray(Image.fromarray((np.clip(rng.standard_normal((H//k+1,W//k+1,3))*.27+.5,0,1)*255).astype('uint8')).resize((W,H),Image.NEAREST)).astype(float)/255
def blur(x,r):
    if r<1: return x
    s=Image.fromarray((x*255).astype('uint8')).resize((max(2,int(W/r)),max(2,int(H/r))),Image.BOX); return np.asarray(s.resize((W,H),Image.BICUBIC)).astype(float)/255
for i in range(69):
    p=0 if i<8 else (i-8)/60; a=p**1.3; s=int(p*14)/14                    # coarse shapes first, detail last
    base=blur(im,(1-s)**2*46); n=noise(4 if p<.5 else 3 if p<.8 else 2)
    x=base*a+n*(1-a) if p<1 else im
    Image.fromarray((np.clip(x,0,1)*255).astype('uint8')).save(f'frames/noise/{i+1:04}.jpg',quality=92)
