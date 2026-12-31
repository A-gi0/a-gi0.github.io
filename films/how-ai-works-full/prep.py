"""Tighten the narration, lay the scenes on one timeline, write timing.json + narration.wav.
Needs: ffmpeg, numpy, faster-whisper. Input: script.json and takes/<id>.mp3, one recording per scene.
A scene can reuse another recording ("take") and only a part of it ("cut": [first word, last word]).
standin/<id>.wav is used as long as a recording is missing."""
import difflib, json, os, re, subprocess, sys, wave
import numpy as np
SR, PAUSE = 48000, 0.36
film = json.load(open('script.json'))

def load(path):
    raw = subprocess.run(['ffmpeg','-v','error','-i',path,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

def silences(x, db=-38, least=0.25):
    n = SR//100
    e = np.sqrt(np.mean(x[:len(x)//n*n].reshape(-1,n)**2,axis=1)+1e-12)
    quiet = 20*np.log10(e) < db
    out, s = [], None
    for i,q in enumerate(list(quiet)+[False]):
        if q and s is None: s = i
        if not q and s is not None:
            if (i-s)/100 >= least: out.append((s/100,i/100))
            s = None
    return out

norm = lambda w: re.sub(r"[^a-z0-9]",'',w.lower())
def source(sc):
    p = f"takes/{sc.get('take',sc['id'])}.mp3"
    return p if os.path.exists(p) else f"standin/{sc['id']}.wav"
try: words = json.load(open('words.json'))
except FileNotFoundError: words = {}
key = lambda p: f"{p}:{os.path.getsize(p)}"
todo = {source(sc) for sc in film['scenes'] if key(source(sc)) not in words}
if todo:
    from faster_whisper import WhisperModel
    m = WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=4)
    for p in sorted(todo):
        segs,_ = m.transcribe(p,word_timestamps=True)
        words[key(p)] = [[w.word.strip(),float(w.start),float(w.end)] for s in segs for w in s.words]
    json.dump(words,open('words.json','w'))
stand = [sc['id'] for sc in film['scenes'] if source(sc).startswith('standin')]
print('stand-in voice for:',' '.join(stand) or 'nothing',file=sys.stderr)

def trim(x, ws, first, last):
    """keep the part from the word `first` to the word `last`, cut in the pauses around it"""
    sil, a, b = silences(x), 0, len(x)/SR
    if first:
        w = next(w for w in ws if norm(w[0])==norm(first)); q = [s for s in sil if s[0]-.1 <= w[1] and s[1] <= w[2]]
        a = q[-1][1]-.04 if q else w[1]-.03
    if last:
        w = next(w for w in ws if norm(w[0])==norm(last)); q = [s for s in sil if s[1] >= w[2]-.12 and s[0] >= w[1]]
        b = q[0][0]+.16 if q else w[2]+.05
    return x[int(a*SR):int(b*SR)].copy(), [[w,p-a,q-a] for w,p,q in ws if p >= a-.35 and q <= b+.35]

t, parts, scenes = film['lead'], [np.zeros(int(film['lead']*SR),np.float32)], []
for i,sc in enumerate(film['scenes']):
    x, ws = load(source(sc)), words[key(source(sc))]
    if sc.get('cut'): x, ws = trim(x, ws, *sc['cut'])
    dur = len(x)/SR
    cuts = []                                   # (from, to) removed, seconds in the original take
    sil = silences(x)
    for a,b in sil:
        if a < 0.02: cuts.append((0,max(0,b-0.05)))
        elif b > dur-0.06: cuts.append((a+0.18,dur))
        elif b-a > PAUSE: cuts.append((a+PAUSE*0.45, b-PAUSE*0.55))
    def m(s): return s - sum(min(s,b)-a for a,b in cuts if s > a)
    keep, p = [], 0
    for a,b in cuts+[(dur,dur)]:
        seg = x[int(p*SR):int(a*SR)].copy(); f = min(len(seg)//2, SR//200)
        if f: seg[:f] *= np.linspace(0,1,f); seg[-f:] *= np.linspace(1,0,f)
        keep.append(seg); p = b
    y = np.concatenate(keep); d = len(y)/SR
    # a word that whisper starts inside a pause really starts when the pause ends
    def snap(s):
        for a,b in sil:
            if a-0.05 <= s < b: return b
        return s
    # time the script's own words: match them to what whisper heard, spread the rest evenly in between
    heard = [(norm(w), t+m(snap(a)), t+m(b)) for w,a,b in ws if norm(w)]
    mine = [norm(w) for w in sc['say'].split()]; at = [None]*len(mine)
    for bl in difflib.SequenceMatcher(None,mine,[h[0] for h in heard],autojunk=False).get_matching_blocks():
        for k in range(bl.size): at[bl.a+k] = heard[bl.b+k][1:]
    k = 0
    while k < len(mine):
        if at[k]: k += 1; continue
        j = k
        while j < len(mine) and not at[j]: j += 1
        lo = at[k-1][1] if k else heard[0][1]; hi = at[j][0] if j < len(mine) else heard[-1][2]
        inside = [h for h in heard if lo-.02 <= h[1] < hi-.02]
        if inside: lo = inside[0][1]
        wt = np.cumsum([0]+[len(x)+1 for x in mine[k:j]]); wt = wt/wt[-1]
        for q in range(k,j): at[q] = (lo+(hi-lo)*wt[q-k], lo+(hi-lo)*wt[q-k+1])
        if j-k: print('guessed',sc['id'],mine[k:j],[h[0] for h in inside],file=sys.stderr)
        k = j
    out = [[w, round(float(p),3), round(float(q),3)] for w,(p,q) in zip(mine,at)]
    scenes.append({'id':sc['id'],'start':round(t,3),'end':round(t+d,3),'words':out})
    parts += [y, np.zeros(int(sc['gap']*SR),np.float32)]
    t += d + int(sc['gap']*SR)/SR
total = round(t+film['tail'],3)
parts.append(np.zeros(int(film['tail']*SR),np.float32))
a = np.concatenate(parts)
w = wave.open('narration.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes()); w.close()
json.dump({'total':total,'scenes':scenes},open('timing.json','w'),separators=(',',':'))
print(total); print(' '.join(f"{x['id']}:{x['start']:.1f}" for x in scenes))
