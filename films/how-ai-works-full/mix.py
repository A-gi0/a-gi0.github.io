"""narration.wav + music/*.mp3 + synthesised effects (from events.json) -> out/mix.wav, and captions.srt"""
import json, subprocess, wave
import numpy as np
SR=48000; rng=np.random.default_rng(7)
ev=json.load(open('events.json')); film=json.load(open('script.json')); tm=json.load(open('timing.json'))
N=int(ev['total']*SR)
def load(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
def T(d): return np.arange(int(d*SR))/SR
def tone(f,d,dec,a=.004):
    t=T(d); f=f(t) if callable(f) else np.full(t.shape,float(f)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/dec)*np.minimum(1,t/a)
def noise(d,lo,hi):
    n=int(d*SR); S=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); S*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*1.7)**2); x=np.fft.irfft(S,n); return x/np.abs(x).max()
def whoosh(d,lo,hi): t=T(d)/d; return noise(d,lo,hi)*np.sin(np.pi*t**.7)**2
def done():
    x=tone(988,.5,.13); y=tone(1319,.5,.16); z=np.zeros(int(.6*SR)); z[:len(x)]+=x; k=int(.075*SR); z[k:k+len(y)]+=y; return z
fx={'tick':(lambda:tone(1250,.09,.016)+.4*tone(2500,.09,.008),.05),'pop':(lambda:tone(lambda t:800-420*np.exp(-t/.03),.16,.04),.085),'key':(lambda:noise(.022,1800,6000)*np.exp(-T(.022)/.005),.032),
 'whoosh':(lambda:whoosh(1.0,250,1800),.075),'whoosh2':(lambda:whoosh(.6,300,1400),.05),'wrong':(lambda:np.concatenate([tone(247,.11,.06),tone(208,.26,.09)]),.09),'done':(done,.045)}
s=np.zeros((N+SR,2))
for e in ev['events']:
    f,g=fx[e['type']]; x=f()*g*(1+.15*rng.uniform(-1,1)); i=max(0,int(e['t']*SR)); p=rng.uniform(-.25,.25); n=min(len(x),len(s)-i)
    s[i:i+n]+=np.stack([x*(1-p),x*(1+p)],1)[:n]
vo=load('narration.wav')[:N]; vo=np.pad(vo,((0,N-len(vo)),(0,0))); vo*=.12/np.sqrt(np.mean(vo[np.abs(vo).max(1)>.02]**2))
# stretches of music: file, from / to (s in the film), from (s in the file); neighbours overlap by X and crossfade
at={q['id']:q['start'] for q in tm['scenes']}; song=[q['end'] for q in tm['scenes'] if q['id']=='sound'][0]+.1; X=3.5; m=np.zeros((N,2))
P=[('a',0,at['anthropic'],0),('b',at['anthropic'],at['kinds'],0),('c',at['kinds'],song-X,0),('c',at['chess']-1.5,at['three'],45),('e',at['three'],at['two'],0),('d',at['two'],at['builtin'],0),('e',at['builtin'],at['team'],100),('b',at['team'],at['cost'],20),('d',at['cost'],at['map'],60),('a',at['map'],ev['total']-X,None)]
for f,a0,b0,fr in P:
    q=load(f'music/{f}.mp3'); n=min(int((b0+X-a0)*SR),N-int(a0*SR)); d=len(q)/SR; fr=max(0,d-n/SR-.5) if fr is None else fr; q=q[int(fr*SR):int(fr*SR)+n]; lack=n-len(q)
    q=q*.05/np.sqrt(np.mean(q**2)); k=int(X*SR); r=np.sin(np.linspace(0,np.pi/2,k))[:,None]
    if a0: q[:k]*=r
    if b0<ev['total']-X-1: q[-k:]*=r[::-1]
    m[int(a0*SR):int(a0*SR)+len(q)]+=q; print(f,f'{d:.0f}s long,',round(a0,1),'to',round(a0+len(q)/SR,1),'SHORT' if lack>SR else '')
# duck the music under speech, slowly
b=SR//100; act=np.sqrt(np.mean(vo[:N//b*b].reshape(-1,b,2)**2,axis=(1,2)))>.012; g=np.zeros(len(act)); lv=1.
for i,a in enumerate(act): tgt=.5 if a or act[i:i+18].any() else 1.; lv+=(tgt-lv)*(.10 if tgt<lv else .018); g[i]=lv
m*=np.interp(np.arange(N)/b,np.arange(len(g)),g)[:,None]
# the song has the stage to itself
q=load('music/song.mp3'); q=q[:int(8.2*SR)]; q*=.105/np.sqrt(np.mean(q**2)); k=int(.7*SR); q[-k:]*=np.linspace(1,0,k)[:,None]; m[int(song*SR):int(song*SR)+len(q)]+=q
fade=np.ones(N); k=int(.4*SR); fade[:k]=np.linspace(0,1,k); k=int(2.2*SR); fade[-k:]=np.cos(np.linspace(0,np.pi/2,k))**1.4; m*=fade[:,None]
x=(vo+m+s[:N])*1.0; pk=np.abs(x).max(); x*=min(1,.89/pk)
subprocess.run('mkdir -p out',shell=True)
w=wave.open('out/premix.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','out/premix.wav','-af','aformat=channel_layouts=stereo,alimiter=limit=0.8:level=false,loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','out/mix.wav'],check=True)
print(subprocess.run("ffmpeg -hide_banner -i out/mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|LRA:|Peak:' | tail -3",shell=True,capture_output=True,text=True).stdout)
# captions from the script's own wording, timed by the narration
def ts(t): return f"{int(t//3600):02}:{int(t//60%60):02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
out=[]
for sc,tt in zip(film['scenes'],tm['scenes']):
    W=sc['say'].split(); H=tt['words']; idx=[min(len(H)-1,round(i*len(H)/len(W))) for i in range(len(W))]
    i=0
    while i<len(W):
        j=i
        while j<len(W)-1 and len(' '.join(W[i:j+2]))<=46 and W[j][-1] not in '.?!:': j+=1
        out.append((H[idx[i]][1],' '.join(W[i:j+1]),H[idx[j]][2])); i=j+1
with open('captions.srt','w') as f:
    for n,(a,x,b) in enumerate(out): f.write(f"{n+1}\n{ts(a)} --> {ts(min(max(b+.25,a+.8),out[n+1][0]-.02) if n+1<len(out) else b+1)}\n{x}\n\n")
