# Voice, sound, tools and checks

## The voice

Always the same narrator: Higgsfield `generate_audio_batch`, preset voice **Cillian**.

| Setting | Value |
| --- | --- |
| `voice_id` | `d8ba9f14-8a24-44db-932b-99e16c45bd32` |
| `voice_type` | `preset` |
| `model` | `auto` |
| `use_case` | `voiceover` |
| Speed | 1.04, set in `script.json` and applied by `prep.py` (never above 1.06), and 1.0 for the hardest steps |

- One recording per scene, 15 to 45 words. Record two or three versions and choose by listening data: clicks, level, pitch, and how the sentences are joined.
- Write what should be *heard*: "A.I.", "dot M.D.", "twenty twenty-two". In `script.json`, `tts` holds that version and `say` the one for captions.
- Transcribe the recordings and compare them with the script word by word before animating.

**Pauses.** Each page finishes, turns and settles before the narrator goes on.

| Where | Silence |
| --- | --- |
| Between scenes (`gap`) | 0.8 to 1.3 s |
| Page turn or new picture inside a scene (`rest`) | 0.5 to 0.6 s |
| Ordinary full stop | 0.3 to 0.38 s |
| After a joke | a little longer than feels natural |

## Music and sound

- Music: `use_case` `music_bed`, with `duration` and `force_instrumental: true`. Calm, one family of tunes, and a change of tune only where a group begins. A long group keeps one steady tune.
- No silent stretch in the music before the ending (measure it).
- Small sounds belong to something that happens on the screen: a tick, a page, a key.
- Finished film: −14 LUFS, peak at or below −1.5 dB.

## Pictures made with AI

- **Stills**: `generate_image_batch`, model `auto`, `use_case` `product`, 1k (2k for the first picture of a clip), `background` `transparent`. Always send a reference picture, by job id: people `a2577c49-5c93-4f35-82fc-bb8dfa8df735`, village `9ba5f08c-ec1d-40e7-84fb-c8d34a17137e`. The prompt:

  > [the thing], made of folded matte white paper, in the same handmade paper-sculpture style as the reference picture. Alone, front view. All white paper. Cut out on a transparent background, no floor, no cast shadow, no text. Soft daylight from the left.

- **Filmed moments**: `seedance_2_6`, mode `omni_reference`, with `start_image`, no sound, 1080p, 16:9, 4 to 5 s. For the few things code can't do. Leave the dot out of the prompt, because it's drawn on top.
- Words, numbers, windows and diagrams are always drawn by the code. Never let a picture model write text.

## The films so far, and what to copy

| Film | Folder | Good for |
| --- | --- | --- |
| How to AI | `films/how-ai-works-full` | explaining a product or a skill: menu at the top, app windows, notes and files, a worked example, a summary, a first project |
| Your money isn't there | `films/what-is-money` (branch `claude/exciting-darwin-mh9rr1` until it's merged) | explaining a system: paper village, scenes with depth (`three/`), cuts through the ground, charts made of real things |

Start from a copy of the one that's closest. Each folder's `README.md` or file heads say what every file does. In short:

- `script.json` holds the words and pauses, `prep.py` turns recordings into `narration.wav` and `timing.json`.
- `engine.js` has the dot, the worlds and the timing by spoken word (`W('scene','word')`), and `chapters/*.js` the animation.
- Everything is timed to spoken words, never to fixed seconds. Every picture depends only on the time, so any single one can be redrawn.
- `mix.py` makes sound and captions, `render.mjs` the pictures.
- After a change in the words, `align.py` keeps the pictures that are still right, so only the changed part is drawn again.
- Pictures, recordings and music don't go into the repository.
- Drawing and encoding run in the Higgsfield sandbox, or on the session's own machine, which is faster for scenes with depth if its network allows `upload.higgsfield.ai`. The sandbox may be busy with another film: never stop programs or touch folders that belong to it.

## YouTube

- The connector uploads from a link, at most 100 MB per file. The description holds at most 5,000 characters.
- First **unlisted** (only people with the link) or private. Public only after a clear yes.
- The title, the description, the cover picture and who can see it can be changed afterwards. **The film itself can't**: a changed film is a new upload with a new link.
- `youtube.md` holds the title, two or three plain sentences, the chapters, how it was made, and the sources. Update the chapter times after every change.

## The checklist

Script and sound
- [ ] The transcript of the finished film matches the script.
- [ ] The join test: last sentence of each scene plus the first of the next, read in a row.
- [ ] All pauses as asked for (`qa_pauses.py`), no hole in the music, −14 LUFS.
- [ ] Every fact has been read on its original page, or the owner knows which ones haven't.

Pictures
- [ ] Every new or changed scene looked at from its start to its end as a row of stills, at least two a second.
- [ ] Nothing overlaps, is cut off or covers a word. The dot is never on a word.
- [ ] With the sound off, each picture still shows the idea.
- [ ] Things from real life look real. Names in app windows are the real ones.
- [ ] No lag, no jerks, no hard cuts, and boxes that stand still once they're open.
- [ ] No blinks: the blink and lag checks (`qa/` in `films/how-ai-works-full`) are run on the **whole** film, every time, not only on what changed.
- [ ] Order and names are the same in the menu, the parts, the examples and the summary.

File
- [ ] The whole file plays without errors, and the number of pictures matches the length.
- [ ] Under 100 MB, and the uploaded copy is identical to the checked one.
- [ ] Chapter times, captions and description fit the new version.
