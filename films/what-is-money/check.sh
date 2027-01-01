#!/bin/bash
# check.sh: does every chapter run? With made-up timing, so it needs neither the voice nor the pictures
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); [ -f timing.json ] || python3 - <<'P'
import json,re
t=.5;S=[]
for s in json.load(open('script.json'))['scenes']:
    w=[re.sub('[^a-z0-9]','',x.lower()) for x in s['say'].split()];a=t;W=[]
    for x in w: W.append([x,round(t,3),round(t+.3,3)]);t+=.36
    S.append(dict(id=s['id'],start=a,end=round(t,3),words=W,leads={'0':.42}));t+=s['gap']
json.dump(dict(total=t+2.8,scenes=S),open('timing.json','w'))
P
mkdir -p art; [ -f art/sizes.js ] || echo 'const ART={}' > art/sizes.js
node render.mjs stills 1 2>&1 | grep -v "missing\|404" | head -20; python3 -c "import json;e=json.load(open('events.json'));print('length',round(e['total'],1),'sounds',len(e['events']))"
