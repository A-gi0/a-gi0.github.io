"""Tighten the narration, lay the scenes on one timeline, write timing.json + narration.wav.
Needs: ffmpeg, numpy, faster-whisper. Input: script.json and vo/<n>.mp3 (one file per scene, in order)."""
import json, re, subprocess, sys, wave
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

try:
    words = json.load(open('words.json'))
except FileNotFoundError:
    from faster_whisper import WhisperModel
    m = WhisperModel('base.en',device='cpu',compute_type='int8'); words = {}
    for i in range(len(film['scenes'])):
        segs,_ = m.transcribe(f'vo/{i}.mp3',word_timestamps=True)
        words[str(i)] = [[w.word.strip(),float(w.start),float(w.end)] for s in segs for w in s.words]
    json.dump(words,open('words.json','w'))

t, parts, scenes = film['lead'], [np.zeros(int(film['lead']*SR),np.float32)], []
for i,sc in enumerate(film['scenes']):
    x = load(f'vo/{i}.mp3'); dur = len(x)/SR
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
    ws = [[re.sub(r'[^a-z0-9\']','',w.lower()), round(t+m(snap(a)),3), round(t+m(b),3)] for w,a,b in words[str(i)]]
    scenes.append({'id':sc['id'],'start':round(t,3),'end':round(t+d,3),'words':ws})
    parts += [y, np.zeros(int(sc['gap']*SR),np.float32)]
    t += d + int(sc['gap']*SR)/SR
total = round(t+film['tail'],3)
parts.append(np.zeros(int(film['tail']*SR),np.float32))
a = np.concatenate(parts)
w = wave.open('narration.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes()); w.close()
json.dump({'total':total,'scenes':scenes},open('timing.json','w'),separators=(',',':'))
print(open('timing.json').read())
