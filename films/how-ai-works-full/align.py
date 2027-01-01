"""python3 align.py old_timing.json: some scenes got new words. Sets the gap after each of them so that everything behind it moves by whole tenths
of a second, and then, with "reuse", renames the pictures that stay the same and throws away the rest (scenes and their edges that changed,
and every scene named after "reuse")."""
import json,os,sys
A,B=[{s['id']:s for s in json.load(open(f))['scenes']} for f in(sys.argv[1],'timing.json')]; ids=list(B); D=lambda s:s['end']-s['start']
same=lambda k:k not in sys.argv[2:] and k in A and abs(D(A[k])-D(B[k]))<.002 and [w[0] for w in A[k]['words']]==[w[0] for w in B[k]['words']]
if 'reuse' not in sys.argv:
    F=json.load(open('script.json')); G={s['id']:s for s in F['scenes']}; c=0
    for k,n in zip(ids,ids[1:]):
        if n not in A: continue                     # a new scene
        sh=B[n]['start']-A[n]['start']+c; d=round(sh*10)/10-sh
        if not same(k) and abs(d)>.0005: G[k]['gap']=round(G[k]['gap']+d,3); c+=d; print(k,G[k]['gap'])
    print(json.dumps({s['id']:s['gap'] for s in F['scenes'] if not same(s['id'])}))
else:
    os.rename('out/f','out/f_old'); os.makedirs('out/f'); n=0; T=len(ids)
    for i,k in enumerate(ids):
        if not same(k): continue
        a=B[k]['start']+(-.0 if not i else 1.6 if not same(ids[i-1]) else -1.6); b=(B[ids[i+1]]['start']-1.6 if i<T-1 and same(ids[i+1]) else B[k]['end']-.5) if i<T-1 else 1e6; s=round((B[k]['start']-A[k]['start'])*30)
        if i==0: a=0
        for j in range(int(a*30),int(min(b,B[k]['end']+9)*30)):
            o=f'out/f_old/{j-s:05d}.jpg'
            if os.path.exists(o): os.rename(o,f'out/f/{j:05d}.jpg'); n+=1
    print('reused',n)
