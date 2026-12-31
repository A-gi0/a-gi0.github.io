# How AI works: the full film

The code behind the longer (11:50) version of [the short film](../how-ai-works/). Same red dot, same paper worlds, same voice.
Who makes what, then the three things to learn: the app, the settings and the tools.

| File | What it does |
| --- | --- |
| `script.json` | The words, scene by scene |
| `prep.py` | Joins the recordings in `takes/`, tightens the pauses and writes `timing.json`, the time of every spoken word |
| `engine.js`, `chapters/` | The animation. Every frame is a function of the time, and movements are tied to spoken words |
| `noise.py`, `env.py` | The picture that appears out of noise, and the loudness curve the dot speaks with |
| `mix.py` | Narration, music and synthesised sound effects, plus `captions.srt` |
| `render.mjs`, `full.sh` | Renders every frame with headless Chromium and encodes the film |
| `youtube.md` | Title, chapters and sources, ready for the video description |

The filmed paper scenes, the bread lighthouse, the music and the narration were generated with Higgsfield and are not stored here
(`clips/`, `frames/`, `music/`, `takes/`), so the film cannot be rendered from this folder alone.

Product names and market shares were checked on 31 December 2026. They will not stay right for long, which is rather the joke in chapter two.
