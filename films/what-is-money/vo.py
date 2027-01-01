"""script.json -> vo.json: one voice request per scene, in groups of 12 (Higgsfield's largest batch).
python3 vo.py [scene ...]   only these scenes. The voice is the same in every RedDot film."""
import json, sys
S = json.load(open('script.json'))['scenes']
V = dict(model='auto', use_case='voiceover', voice_type='preset', voice_id='d8ba9f14-8a24-44db-932b-99e16c45bd32')
R = [{'index': i, 'params': {**V, 'prompt': s.get('tts', s['say'])}} for i, s in enumerate(S) if not sys.argv[1:] or s['id'] in sys.argv[1:]]
B = {f'b{k//12}': R[k:k+12] for k in range(0, len(R), 12)}
json.dump(B, open('vo.json', 'w'), ensure_ascii=False)
print({k: [S[r['index']]['id'] for r in v] for k, v in B.items()})
