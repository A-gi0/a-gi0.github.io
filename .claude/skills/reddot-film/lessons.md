# Lessons from splitting the debt film

They hold for every film.

## The script

- **Call things by their real word.** Once the picture is understood, say asset, cost or interest. A word of our own ("is it an oven or lunch?") has to be decoded, and viewers get lost in it.
- **One straight order.** Finish a subject before the next one starts. If something has to be picked up again later, move it.
- **An everyday example at every hard step**, from the viewer's own life and not only from the village: rent paid in haircuts, a gift card, a mortgage, an auction, the price of a used car.
- **One film, one thought.** If a script passes ten minutes, look for the second thought in it. Each part gets its own question, its own answer and its own ending.
- After something is moved or cut, read the whole script again. The places that go wrong are words that point back ("that ball", "the same bill") to something that now comes later or not at all.

## The pictures

- A title on an empty ground for more than a second and a half is too empty. Let the people or buildings stand there from the start, and let the *action* wait for its word.
- White paper needs a dark ground when there's no outline: wheels, chips and tags disappear on white.
- The small caption at the bottom left hides behind figures that stand there. Leave it out when the title says the same thing.

## Several films with one toolkit

- A new film is a folder with its own `script.json`, `film.html` and `chapters/`. Everything else is a link to `../what-is-money`. The `.gitignore` of such a folder needs the names without a slash at the end, since links aren't folders.
- `here()` in `engine.js` gives the place where the dot is, so that the next world can open from there.
- Pictures of a scene with depth can be used again in another film when the recording is the same: copy them with the frame numbers shifted by a whole number, and give `camera()` the same shift as its last argument, so that the camera sways in step.
- `render.mjs` and `render3.mjs` skip pictures that exist. After a change, delete exactly the pictures it touches, and render again.
- Check before the full render, in this order: stills of every scene, `qa_overlap.mjs`, `qa_pauses.py`. Afterwards: a contact sheet of the whole film, `qa_hold.py`, `qa_dot.py`.
