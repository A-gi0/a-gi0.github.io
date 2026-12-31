"""Free stand-in voice (Kokoro) for script lines that have not been recorded yet: standin/<id>.wav. Only for previews and timing."""
import json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D = os.path.expanduser('~/kokoro/'); k = Kokoro(D+'kokoro-v1.0.onnx', D+'voices-v1.0.bin'); os.makedirs('standin', exist_ok=True)
for s in json.load(open('script.json'))['scenes']:
    o, txt = f"standin/{s['id']}", s.get('tts', s['say'])
    if 'take' in s or os.path.exists(f"takes/{s['id']}.mp3") or os.path.exists(o+'.txt') and open(o+'.txt').read() == txt: continue
    x, sr = k.create(txt, voice='bm_george', speed=1.04, lang='en-gb')
    x = x*.085/np.sqrt(np.mean(x[np.abs(x) > .02]**2)); sf.write(o+'.wav', np.clip(x, -1, 1), sr); open(o+'.txt','w').write(txt); print(s['id'], round(len(x)/sr, 1))
