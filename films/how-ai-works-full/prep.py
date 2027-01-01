"""Tighten the narration, lay the scenes on one timeline, write timing.json + narration.wav.
Needs: ffmpeg, numpy, faster-whisper. Input: script.json and takes/<id>.mp3, one recording per scene.
A scene names its recording ("take"), can use only a part of it ("cut": [first word, last word]) and can be read
a little faster, in the same voice ("speed": 1.03).
Breathing: a sentence is followed by a short pause, a comma by a shorter one. Where a new picture comes in the middle of a
scene, "rest": {"word": seconds} gives the silence in front of that word ("word#2" = the second time it is said).
"turn": {"word#1": seconds} is the same for a page that turns in the middle of a scene.
"drop": [["word", "word#2"]] takes out what is said from the first word up to the second one, from pause to pause.
"lead" is how much of the silence in front of a scene the pictures may use: they turn the page before the voice goes on."""
import difflib, json, os, re, subprocess, sys, wave
import numpy as np
SR, SENTENCE, COMMA = 48000, (.3,.38), .26
film = json.load(open('script.json'))

def load(path, speed=1):
    raw = subprocess.run(['ffmpeg','-v','error','-i',path,'-af',f'atempo={speed}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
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
source = lambda sc: f"takes/{sc['take']}.mp3"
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

def trim(x, ws, first, last):
    """keep the part from the word `first` to the word `last` ("word#-1" = the last time it is said), cut in the pauses around it"""
    sil, a, b = silences(x), 0, len(x)/SR
    nth = lambda k: [w for w in ws if norm(w[0])==norm(k.split('#')[0])][int((k.split('#')+['1'])[1]) - (not k.endswith('#-1'))]
    if first:
        w = nth(first); q = [s for s in sil if s[0]-.1 <= w[1] and s[1] <= w[2]]
        a = q[-1][1]-.04 if q else w[1]-.03
    if last:
        w = nth(last); q = [s for s in sil if s[1] >= w[2]-.12 and s[0] >= w[1]]
        b = q[0][0]+.16 if q else w[2]+.05
    return x[int(a*SR):int(b*SR)].copy(), [[w,p-a,q-a] for w,p,q in ws if p >= a-.35 and q <= b+.35]

def drop(x, ws, a, b):
    """take out what is said from the word `a` up to (not with) the word `b`, each cut at the end of the pause in front of it"""
    def find(k):
        w, n = (k.split('#')+['1'])[:2]; i = [i for i,q in enumerate(ws) if norm(q[0])==norm(w)][int(n)-1]
        q = [s for s in silences(x) if s[0]-.1 <= ws[i][1] and s[1] <= ws[i][2]]
        return i, (q[-1][1]-.04 if q and q[-1][1] > ws[i][1]-.35 else sys.exit(f'no pause in front of {k}'))
    (i,u),(j,v) = find(a), find(b)
    return np.concatenate([x[:int(u*SR)],x[int(v*SR):]]), ws[:i]+[[w,p-v+u,q-v+u] for w,p,q in ws[j:]]

t, parts, scenes = film['lead'], [np.zeros(int(film['lead']*SR),np.float32)], []
for i,sc in enumerate(film['scenes']):
    v = sc.get('speed',1); x, ws = load(source(sc),v), [[w,a/v,b/v] for w,a,b in words[key(source(sc))]]
    if sc.get('cut'): x, ws = trim(x, ws, *sc['cut'])
    for q in sc.get('drop',[]): x, ws = drop(x, ws, *q)
    dur = len(x)/SR
    sil = silences(x)
    # a word that whisper starts inside a pause really starts when the pause ends
    def snap(s):
        for a,b in sil:
            if a-0.05 <= s < b: return b
        return s
    # find the script's own words among the ones whisper heard, in the recording's own time
    raw = sc['say'].split(); mine = [norm(w) for w in raw]; at = [None]*len(mine)
    heard = [(norm(w), snap(a), b) for w,a,b in ws if norm(w)]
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
    # the pauses: (from, to, how long it becomes)
    want, seen = {}, {}
    for k,w in enumerate(mine):
        seen[w] = seen.get(w,0)+1; q = f'{w}#{seen[w]}'
        r = sc.get('rest',{}); v0 = r.get(q, r.get(w) if seen[w]==1 else None)
        if v0 is not None: want[k] = v0
    missing = [q for q in sc.get('rest',{}) if norm(q.split('#')[0]) not in mine]
    if missing: sys.exit(f"{sc['id']}: no such word {missing}")
    # the pause in front of each of those words. Whisper sometimes lets a word begin before its pause, or end before it starts
    fine, hit = silences(x,-38,.09), {}
    for k in sorted(want):
        p0,p1 = at[k]; w0 = .95 if p1-p0 < .06 else .4
        q = [z for z in fine if z[0] > .05 and p0-w0 < z[1] < p1+.12 and z not in hit.values()]
        if q: hit[k] = max(q,key=lambda z:(z[1]-z[0])-.3*abs(z[1]-p0)); at[k] = (hit[k][1],max(p1,hit[k][1]+.05))
        else:                                   # none at all: open one at the quietest spot in front of the word
            g = np.arange(max(.05,p0-.18),p0+.06,.005); e = [np.mean(x[int((u-.012)*SR):int((u+.012)*SR)]**2) for u in g]; u = float(g[int(np.argmin(e))])
            hit[k] = (u,u); at[k] = (u+.01,max(p1,u+.06)); print('opened',sc['id'],mine[k],'at level',round(10*np.log10(min(e)+1e-12)),'dB',file=sys.stderr)
    edits, spot = [], {z:k for k,z in hit.items()}
    for a,b in sorted({*sil,*hit.values()}):
        if a < 0.02: edits.append((0,b,min(b,.05))); continue
        if b > dur-0.06: edits.append((a,dur,.18)); continue
        if (a,b) in spot: edits.append((a,b,want[spot[a,b]])); continue
        k = min(range(len(mine)),key=lambda i:abs(at[i][0]-b))
        ends = k > 0 and abs(at[k][0]-b) < .3 and re.search(r'[.?!:]$',raw[k-1])
        lo,hi = (sc['pause'],)*2 if 'pause' in sc else SENTENCE
        edits.append((a,b,min(max(b-a,lo),hi) if ends else min(b-a,COMMA)))
    edits.sort(); keep, px, py, p, o = [], [0.], [0.], 0, 0.
    for a,b,L in edits+[(dur,dur,0)]:
        u = min(L,b-a); c, d1 = a+u*.45, b-u*.55    # what stays of the pause: a little less than half in front
        if (a,b) == (0,b) and a == 0: c, d1 = 0, b-u
        if b >= dur-1e-6 and L: c, d1 = a+u, dur
        for q0,q1 in ((p,c),):
            seg = x[int(q0*SR):int(q1*SR)].copy(); f = min(len(seg)//2, SR//200)
            if f: seg[:f] *= np.linspace(0,1,f); seg[-f:] *= np.linspace(1,0,f)
            keep.append(seg); o += len(seg)/SR
        px.append(c); py.append(o)
        if L > u: z = np.zeros(int((L-u)*SR),np.float32); keep.append(z); o += len(z)/SR
        px.append(d1+1e-6); py.append(o); p = d1
    y = np.concatenate(keep); d = len(y)/SR
    m = lambda s: float(np.interp(s,px,py))
    at = [(t+m(a),t+m(b)) for a,b in at]
    out = [[w, round(float(p),3), round(float(q),3)] for w,(p,q) in zip(mine,at)]
    tn = sc.get('turn',{}); nth = lambda k:f'{mine[k]}#{mine[:k+1].count(mine[k])}'
    leads = {k:round(tn.get(nth(k),min(.35,max(0,v0-.38))),3) for k,v0 in want.items()}; leads[0] = sc.get('lead',0)
    scenes.append({'id':sc['id'],'start':round(t,3),'end':round(t+d,3),'words':out,'leads':leads})
    parts += [y, np.zeros(int(sc['gap']*SR),np.float32)]
    t += d + int(sc['gap']*SR)/SR
total = round(t+film['tail'],3)
parts.append(np.zeros(int(film['tail']*SR),np.float32))
a = np.concatenate(parts)
w = wave.open('narration.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes()); w.close()
json.dump({'total':total,'scenes':scenes},open('timing.json','w'),separators=(',',':'))
print(total); print(' '.join(f"{x['id']}:{x['start']:.1f}" for x in scenes))
