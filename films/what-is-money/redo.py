"""python3 redo.py [exits] [from-to ...]: throw away the pictures of these seconds (and of every clip exit), so that full.sh draws them again"""
import glob,json,os,sys
r=[tuple(map(float,a.split('-'))) for a in sys.argv[1:] if a!='exits']+('exits' in sys.argv)*[(t-.55,t+.55) for _,t in json.load(open('events.json'))['exits']]
n=0
for a,b in r:
    for i in range(int(a*30),int(b*30)+1):
        f=f'out/f/{i:05d}.jpg'
        if os.path.exists(f): os.remove(f); n+=1
print('to draw again',n)
