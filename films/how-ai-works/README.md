# What is an AI actually doing?

A narrated explainer for beginners. A red dot travels through three worlds: chat, coding agent, assistant.
Everything is drawn from the narration, so a longer version is mostly a longer script.

## How it fits together

| File | What it does |
| --- | --- |
| `script.json` | The narration, one line per scene, and the pause after each |
| `prep.py` | Tightens pauses, finds when each word is spoken, writes `timing.json` |
| `film.html` | The picture. Each scene hangs its motion on spoken words: `W('agent','folder')` |
| `render.mjs` | Renders `film.html` frame by frame |
| `mix.py` | Narration, music and small sound effects, plus `captions.srt` |

Not in the repo, because they are large: `vo/0.mp3 …` (one narration file per scene), `music/bed.mp3` and
`clips/{chat,agent,assistant}.mp4`. They were made with Higgsfield and are in that account's library.

## Build

```
python3 prep.py
for c in chat agent assistant; do mkdir -p frames/$c; ffmpeg -i clips/$c.mp4 -q:v 2 frames/$c/%04d.jpg; done
node render.mjs 0 99999 out/f
python3 mix.py
ffmpeg -framerate 30 -i out/f/%05d.jpg -i out/mix.wav -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 256k out/film.mp4
```

`node render.mjs stills 12.5 40` writes single frames for a quick look.

## Adding a chapter

1. Add a line to `script.json` before `next`, and its narration file to `vo/`.
2. Run `prep.py`.
3. Add a `scene('id', from, to, s => …)` in `film.html`.

Planned next: tools, MCP and APIs; skill files (`SKILL.md`); how an AI is set up, with examples.
