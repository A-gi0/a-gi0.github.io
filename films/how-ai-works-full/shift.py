"""python3 shift.py from by: the film got longer (or shorter) in the middle. Renames every picture from number `from` on by `by`, so that they need no redrawing"""
import os,sys
a,n=int(sys.argv[1]),int(sys.argv[2]); N=sorted(int(f[:5]) for f in os.listdir('out/f') if f.endswith('.jpg') and int(f[:5])>=a)
for i in (reversed(N) if n>0 else N): os.replace(f'out/f/{i:05d}.jpg',f'out/f/{i+n:05d}.jpg')
print('moved',len(N))
