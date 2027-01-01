---
name: reddot-film
description: How to make a film for the YouTube channel RedDot Explains - the same red dot, the same voice and the same white paper style every time, from idea to finished file. Use it for every RedDot creation - ideas, scripts, films, shorts, thumbnails, channel artwork, and changes to an existing film.
---

# A RedDot Explains film

Three things never change: **the dot, the voice, the paper.** The topic, the jokes and the order of things are free.

Work in this order, and show the owner the result of each step before the next one: idea → script → voice → pictures → animation → film.
Nothing goes public without a clear yes. Uploads to YouTube start as private.

## 1. The idea comes before the script

- The viewers are smart adults. Take something complex and make it simple. Don't explain something simple.
- Find **one central thought** and explain it deeply. Everything else in the film follows from it.
- Say what the problem is first and give it most of the time. After that, several ways to fix it side by side, without a favourite.
- Ideas that aren't proven are welcome. First their logic, told fairly and with interest. Then, plainly: it isn't proven.
- Play with the big question ("or is that really a problem?") and add thoughts of our own. A film shouldn't be a summary.
- Use large countries as examples (USA, UK, Japan and so on).

## 2. The script

- **Give an overview by grouping.** Sort the topic into a few compartments that are easy to remember.
- **Nothing may be wrong.** It doesn't have to be technically complete. Check every fact on the original page and list them with their source.
- One chain of logic: each step solves a problem and leaves the next one open. One small example world from beginning to end, such as one village with one baker. Very little history.
- About 3 minutes is ideal. 10 minutes is the limit for a large topic.
- Say each point once. Afterwards, read the whole script again and look for lines that repeat or contradict each other.
- Shorter means fewer words. Never squeeze the voice or the pauses.
- The narrator doesn't announce the structure ("remember this, it comes back").
- No fear-mongering and no lecturing. Dry humour, in few words.
- Say "some people think" unless the owner wants a name in the film.
- No "next week" and no teaser. Each film stands on its own and ends on its own thought, ideally by coming back to its first picture.

## 3. The voice

Always the same narrator: Higgsfield `generate_audio`, preset voice **Cillian**.

| Setting | Value |
| --- | --- |
| `voice_id` | `d8ba9f14-8a24-44db-932b-99e16c45bd32` |
| `voice_type` | `preset` |
| `model` | `auto` |
| `use_case` | `voiceover` |
| Speed | 1.04, set in `prep.py` (never above 1.06) |

- One recording per scene, 15 to 45 words.
- Write what should be *heard*: "A.I.", "twenty twenty-two". The field `tts` in `script.json` holds that version, and `say` holds the one for captions.
- Transcribe the recordings and compare them with the script word by word before animating.

**Pauses.** Each page finishes, turns and settles before the narrator goes on.

| Where | Silence |
| --- | --- |
| Between scenes (`gap`) | 0.7 to 1.0 s |
| Page turn inside a scene (`rest`) | 0.5 to 0.6 s |
| Ordinary full stop | 0.3 to 0.38 s |

`qa_pauses.py` measures them in the finished narration.

## 4. The look

**The dot.** One red ball, always the same one, drawn by the code (`#dot` in `film.html`) and never part of a picture. It always has a job: it's the full stop, the point of a question mark, the coin, the finger on a key, the hand of the clock, the fire in the oven. It moves in arcs and lands softly. It's never decoration, never doubled, and never on top of a word.

**The world.** Sculptures of folded, matte white paper in soft daylight from the left. They're cut out and moved by the code like a paper theatre: they hop, tilt and sway a little, and never stand completely still.

| Colour | Value | Used for |
| --- | --- | --- |
| White | soft light grey | the normal world |
| Teal | `#12393b` | how something works underneath |
| Sun | `#e9bd59` | people, experiments, warm moments |
| Ink | `#17191c` | night, and the hard part |

Font: Outfit, large and short. 1920×1080, 30 frames a second.

**Pictures**: `generate_image_batch`, model `auto`, `use_case` `product`, 1k (2k for the first picture of a clip), `background` `transparent`. Always send a reference picture, by job id: people `a2577c49-5c93-4f35-82fc-bb8dfa8df735`, village `9ba5f08c-ec1d-40e7-84fb-c8d34a17137e`. The prompt:

> [the thing], made of folded matte white paper, in the same handmade paper-sculpture style as the reference picture. Alone, front view. All white paper. Cut out on a transparent background, no floor, no cast shadow, no text. Soft daylight from the left.

**Filmed moments**: `seedance_2_6`, mode `omni_reference`, with `start_image`, no sound, 1080p, 16:9, 4 to 5 s. Use them for the few things paper theatre can't do (a bridge that falls, a cat that jumps). Leave the dot out of the prompt, because it's drawn on top.

**Illustrate the idea, not the sentence.** A list of ideas should happen to *one* picture that stays on screen, so that they can be compared. In the money film, every idea changes the same shelf: dashed loaves are promised, solid ones are baked.

## 5. Making the film

Start from a copy of `films/what-is-money`. Its parts:

| File | What it does |
| --- | --- |
| `script.json` | scenes, words, pauses |
| `prep.py` | recordings → `narration.wav` and `timing.json` |
| `engine.js` | the dot, the worlds, scenes, timing by spoken word (`W('scene','word')`) |
| `village.js` | paper people, coins, loaves, tags, keyboards, jars |
| `chapters/*.js` | the animation itself |
| `sprites.py`, `even.py`, `tween.py` | cut-outs, and pictures in between for clips |
| `render.mjs`, `full.sh` | all frames, sound, finished file |
| `mix.py` | voice, music, small sounds, captions |
| `check.sh`, `look.sh` | does everything run, and how do chosen seconds look |
| `qa_hold.py`, `qa_pauses.py` | stand-stills, hard cuts and broken frames; the length of every pause |

- Everything is timed to spoken words and never to fixed seconds.
- Things are stacked in the order they're created. Create a ground or a clip *before* the scene that stands on it, or it will cover the scene.
- Pictures and recordings don't go into the repository.

## 6. Before the owner sees it

- [ ] Look at every scene at its start, middle and end. Nothing overlaps, is cut off or covers a word.
- [ ] No lag (`qa_hold.py`): nothing with people or things in it stands still, and no clip repeats a picture. Plain text may rest for half a second.
- [ ] No hard cuts (`qa_hold.py` lists jumps): the only large changes are worlds that open from the dot.
- [ ] One title leaves before the next one comes. Two never show on top of each other.
- [ ] The dot doesn't jump, above all where a clip begins or ends (`qa_exits.sh`).
- [ ] All pauses are as asked for (`qa_pauses.py`).
- [ ] The transcript matches the script, and captions are made.
- [ ] Every fact has been read on its original page, or the owner is told which ones haven't.
- [ ] Loudness −14 LUFS, and the file is under 100 MB, which is the upload limit of the YouTube connection.
- [ ] Watch the whole film once as a viewer. Where does it drag? Cut there.
