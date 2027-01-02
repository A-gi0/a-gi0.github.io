# How to AI

The code behind the longer (10:26) version of [the short film](../how-ai-works/). Same red dot, same paper worlds, same voice.
Many kinds of AI, all of which learn by guessing; language models, which read what you write and guess the next word; why language is the special one (loans, laws, science, medicine, DNA and code are all written, and so is AI); how an agent differs from a chat.
From there one example runs through the whole film: Nora, who has a bakery and wants a website. Three compartments: the app (a tab for the chat and one for the agent, the assistant for half an idea, which is a Dot in ChatGPT and Duet in Claude, the model behind all three, and a folder on your computer, or the same in the cloud, which is a data centre), the tools (connectors to your programs, a connection of your own for anything that isn't on the list, which is where API and MCP come in, and other AIs) and the settings, which are always the same four names with the same four drawings: permissions (what it may do, part of the app's code), instructions (what you tell it, plain text in the app's settings or in the project's `CLAUDE.md` / `AGENTS.md`), memory (what it picks up by itself) and skills (how to do one job). It ends with this film as an example, a hunch, and one quick run-through for the viewer's own idea: app, agent, folder, model, type, tools, and save what works.

| File | What it does |
| --- | --- |
| `script.json` | The words, scene by scene |
| `prep.py` | Joins the recordings in `takes/`, takes out sentences (`cut`, `drop`), sets every pause (`rest`, `gap`) and how early each page may turn (`lead`, `turn`), and writes `timing.json`, the time of every spoken word |
| `qa_pauses.py`, `qa_exits.sh`, `redo.py`, `align.py`, `shift.py` | Measure the pauses, show how each filmed clip hands over to the drawn dot, redraw a few seconds, and reuse the pictures that stay the same after new words |
| `engine.js`, `chapters/` | The animation. Every frame is a function of the time, and movements are tied to spoken words. `SETS` and `setIcon` in the engine hold the four settings, so every scene shows the same names and drawings |
| `noise.py`, `env.py` | The picture that appears out of noise, and the loudness curve the dot speaks with |
| `street.py` | More empty wall beside the paper street, so that the camera can stop at the hospital |
| `noball.py` | Takes the filmed ball out of the clip with the laptop and the data centre, so that the drawn dot makes the jump |
| `qa/` | Looks through the whole film: `stale.mjs` finds pictures drawn before their clip pictures were ready, `flash.py` blinks, `held.py` clips in which something moves only in every second picture |
| `even.py`, `arm.py` | Spread the movement evenly in clips that hold a picture too long; the arm of the barrier swings too far for that, so it is turned around its hinge |
| `mix.py` | Narration, music and synthesised sound effects, plus `captions.srt` |
| `tween.py` | Pictures in between two pictures of a clip, so clips that are stretched to fit the voice stay smooth |
| `render.mjs`, `full.sh` | Renders every frame with headless Chromium and encodes the film |
| `chess/` | The chess scene, made with Blender's Python module: `scene.py` plays a real game, mate in four moves, with the dot as Black's queen, works out the falling pieces and draws the moving parts, `join.py` puts the pictures together, `chess.mp4` is the finished clip |
| `youtube.md` | Title, chapters and sources, ready for the video description |

The filmed paper scenes, the bakery photos, the music and the narration were generated with Higgsfield and are not stored here
(`clips/`, `frames/`, `music/`, `takes/`), so the film cannot be rendered from this folder alone.

The notes in Japanese, Arabic and Hindi use a few letters cut out of the Noto Sans fonts (SIL Open Font License, see `fonts/NOTO-OFL.txt`).

Product names were checked between 31 December 2026 and 2 January 2027. They will not stay right for long, which the film says too.
