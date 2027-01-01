#!/bin/bash
# full.sh [workers]  renders every frame (resumable), mixes the sound and encodes out/film.mp4
cd "$(dirname "$0")"; n=${1:-8}; export NODE_PATH=$(npm root -g); T=$(python3 -c "import json,math;print(math.ceil(json.load(open('timing.json'))['total']*30))")
[ -f tween.json ] || { node render.mjs tween && python3 tween.py 4; }
# interleaved short chunks keep all workers busy until the end
seq 0 150 $((T-1)) | xargs -P $n -I{} sh -c 'node render.mjs {} $(({}+150)) out/f 2>>out/render.err' && ls out/f/*.jpg | wc -l
[ $(ls out/f/*.jpg | wc -l) = $T ] || { echo incomplete; exit 1; }
node render.mjs stills 1 && python3 mix.py &&
ffmpeg -v error -y -framerate 30 -i out/f/%05d.jpg -i out/mix.wav -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset medium -crf 18 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 256k -shortest -movflags +faststart out/film.mp4 && echo DONE
