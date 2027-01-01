"""Measure the silence in front of every rest in narration.wav and compare it with what script.json asks for."""
import json,re,wave,numpy as np
w=wave.open('narration.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768; n=sr//100
e=np.sqrt(np.mean(x[:len(x)//n*n].reshape(-1,n)**2,axis=1)+1e-12); q=20*np.log10(e)<-38
S={s['id']:s for s in json.load(open('script.json'))['scenes']}; T=json.load(open('timing.json'))['scenes']; bad=0; tot=0
for s in T:
    N=[v[0] for v in s['words']]
    for k,v in S[s['id']].get('rest',{}).items():
        a,_,b=k.partition('#'); j=[i for i,z in enumerate(N) if z==a][int(b or 1)-1]; t=int(s['words'][j][1]*100); tot+=1
        c=max(range(t-12,t+3),key=lambda i:q[i]*100-abs(i-t)); i=c
        while q[i] and i>0: i-=1
        d=(c-i)/100
        if abs(d-v)>.13: bad+=1; print(s['id'],k,'wanted',v,'is',d)
print('pauses',tot,'off',bad)
