#!/bin/bash
# look3.sh shot out.jpg t1 t2 …   pictures of a scene with depth on one sheet
s=$1; o=$2; shift 2; export NODE_PATH=$(npm root -g); cd "$(dirname "$0")/.."; rm -f out/3_*.jpg; node three/render3.mjs $s stills "$@" || exit 1
m=(); for t in "$@"; do m+=(-label "$t" out/3_$(python3 -c "print('%.2f'%$t)").jpg); done; montage "${m[@]}" -resize ${W:-620}x -tile ${C:-3}x -geometry +3+3 -quality 84 $o
