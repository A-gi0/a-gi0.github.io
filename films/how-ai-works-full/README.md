# How AI works: the full film

The code behind the longer (11:46) version of [the short film](../how-ai-works/). Same red dot, same paper worlds, same voice.
Many kinds of AI and how they learn, why language is the special one (loans, laws, code and DNA are all written, and so is AI), who makes what, and how an agent differs from a chat. Then three compartments: the app, the settings (in the cloud or on your own computer, then the limits, then notes in plain words and where they live) and the tools. It ends with a first project, step by step: one folder that holds the holiday photos, the notes, the website and a little film.

| File | What it does |
| --- | --- |
| `script.json` | The words, scene by scene |
| `prep.py` | Joins the recordings in `takes/`, takes out sentences (`cut`, `drop`), sets every pause (`rest`, `gap`) and how early each page may turn (`lead`, `turn`), and writes `timing.json`, the time of every spoken word |
| `qa_pauses.py`, `qa_exits.sh`, `redo.py`, `align.py`, `shift.py` | Measure the pauses, show how each filmed clip hands over to the drawn dot, redraw a few seconds, and reuse the pictures that stay the same after new words |
| `engine.js`, `chapters/` | The animation. Every frame is a function of the time, and movements are tied to spoken words |
| `noise.py`, `env.py` | The picture that appears out of noise, and the loudness curve the dot speaks with |
| `mix.py` | Narration, music and synthesised sound effects, plus `captions.srt` |
| `tween.py` | Pictures in between two pictures of a clip, so clips that are stretched to fit the voice stay smooth |
| `render.mjs`, `full.sh` | Renders every frame with headless Chromium and encodes the film |
| `chess/` | The chess scene, made with Blender's Python module: `scene.py` plays a real game, mate in four moves, with the dot as Black's queen, works out the falling pieces and draws the moving parts, `join.py` puts the pictures together, `chess.mp4` is the finished clip |
| `youtube.md` | Title, chapters and sources, ready for the video description |

The filmed paper scenes, the holiday photos, the music and the narration were generated with Higgsfield and are not stored here
(`clips/`, `frames/`, `music/`, `takes/`), so the film cannot be rendered from this folder alone.

Product names were checked on 31 December 2026. They will not stay right for long, which the film says too.
