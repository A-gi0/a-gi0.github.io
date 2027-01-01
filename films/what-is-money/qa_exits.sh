#!/bin/bash
# qa_exits.sh out.jpg [first] [count]: every filmed clip just before, during and after it hands the ball over to the drawn dot
export NODE_PATH=$(npm root -g); node render.mjs stills 1; l=()
for q in $(python3 -c "
import json;x=json.load(open('events.json'))['exits'];a,n=int('${2:-0}'),int('${3:-7}')
print(' '.join(f'{c}:{round(round((t+d)*30)/30,2)}' for c,t in x[a:a+n] for d in (-.45,-.3,-.2,-.1,.0,.12)))"); do l+=(${q#*:}); n+=(${q%%:*}); done
[ ${#l[@]} = 0 ] && { echo "no clip in this film hands over a filmed ball"; exit 0; }
rm -f out/s_*.jpg; printf '%s\n' "${l[@]}" | xargs -P 4 -n 11 node render.mjs stills
m=(); for i in ${!l[@]}; do m+=(-label "${n[$i]} ${l[$i]}" out/s_$(python3 -c "print(('%.2f'%${l[$i]}).rjust(5,'0'))").jpg); done
montage "${m[@]}" -resize ${W:-300}x -tile 6x -geometry +3+3 -quality ${Q:-55} $1
