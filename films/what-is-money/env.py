"""narration.wav -> env.json: loudness of the voice, 50 values a second, 0..1 (the dot speaks with it)"""
import json, subprocess, numpy as np
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','narration.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
e=np.sqrt(np.mean(x[:len(x)//320*320].reshape(-1,320)**2,axis=1)); e/=np.percentile(e[e>.01],95); e=np.convolve(np.minimum(e,1.15),[.25,.5,.25],'same')
json.dump([round(float(v),2) for v in e],open('env.json','w'))
