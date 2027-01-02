"""python3 street.py: gives the paper street more empty wall and floor on its right, so that the camera can stop at the hospital.
frames/street/0001.jpg (4240 wide) -> frames/street/0002.jpg (4960 wide)"""
import numpy as np
from PIL import Image
W=4960; a=np.asarray(Image.open('frames/street/0001.jpg').convert('RGB')).astype(np.float32); H,w=a.shape[:2]
# the light on the wall at the edge, from top to bottom, without the shadow of the house
Y=[0,100,500,900,1200,1400,1600,1750,1900,2160]; V=[184,184,185,190,193,196,200,205,207,208]; k=np.hanning(301); k/=k.sum()
p=np.convolve(np.pad(np.interp(np.arange(H),Y,V),150,'edge'),k,'valid').astype(np.float32)
x=np.arange(w-300,W,dtype=np.float32); new=p[:,None]-6*(1-np.exp(-np.maximum(0,x-w)/700))[None]     # it gets a little darker, and then stays
r=np.random.default_rng(3); g=r.normal(0,2.2,new.shape).astype(np.float32); g=(g+np.roll(g,1,0)+np.roll(g,1,1)+np.roll(g,(1,1),(0,1)))/4; new=(new+g)[...,None].repeat(3,2); new[...,2]-=.6
o=np.zeros((H,W,3),np.float32); o[:,:w]=a; m=np.linspace(0,1,300,dtype=np.float32)[None,:,None]; m=m*m*(3-2*m)
o[:,w-300:w]=a[:,w-300:]*(1-m)+new[:,:300]*m; o[:,w:]=new[:,300:]
Image.fromarray(np.clip(o+r.random(o.shape),0,255).astype(np.uint8)).save('frames/street/0002.jpg',quality=95,subsampling=0)
