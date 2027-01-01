#!/bin/bash
# look.sh out.jpg t1 t2 …   stills of the film at these seconds on one sheet (W = width of each, C = columns)
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); o=$1; shift; rm -f out/s_*.jpg
if [ $# -gt 6 ]; then h=$((($#+1)/2)); node render.mjs stills "${@:1:$h}" & node render.mjs stills "${@:$((h+1))}"; wait; else node render.mjs stills "$@"; fi
m=(); for t in "$@"; do m+=(-label "$t" out/s_$(python3 -c "print(('%.2f'%$t).rjust(5,'0'))").jpg); done
montage "${m[@]}" -resize ${W:-470}x -tile ${C:-4}x -geometry +3+3 -quality ${Q:-72} $o; ls -la $o
