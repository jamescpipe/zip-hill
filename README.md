# Zip Hill

A 3D learn-to-read game for children aged about 4 to 6. Read a word and something wonderful happens: a giant cat becomes a slide, a village lift appears, a bear gets his ham bun.

One HTML file. No installation, no internet needed, no adverts, no accounts, no tracking.

![The seven levels](docs/levels.jpg)

## Play

**[Play it in your browser](https://jamescpipe.github.io/zip-hill/)**, on a laptop.

To play offline, download [`index.html`](index.html) and open it in Chrome, Edge, Safari or Firefox on a laptop. Use the left, right and up arrow keys, or click. The downloaded file needs no internet, so it is good for flights.

Press the shirt button to change the names, faces, hair and outfits of the two sisters.

## The levels

| Level | What happens | Words |
|---|---|---|
| Ski race | Ski over the letters, read the word, zoom past a friend | am, man, fan, Sam, mat, sat |
| Village climb | Words make lifts, balloons and stairs, then a bus and gondola lead to the race | man, fan, Sam, mat, sat, at |
| Sledge Run | Choose the path with the right word | cat, hat, map, van, bat, cap |
| Lifts and Runs | A dice game with ski lifts up and ski runs down, for one or two teams | pig, dog, log, pot, lid, pin |
| Hot Choc Hut | Read each order card and serve it | bun, jam, nut, cup, red, ham |
| Night Groomer | Drive along giant letters in school stroke order | cat, hat, dog, log, sun, bun |
| Summer Bikes | A bike race through mud, webs and sunflowers | mud, web, hen, bug, net, sun |

Every level ends with a whole sentence, and the words are collected in the Hill Book to read together.

## How it teaches

- Words can be sounded out letter by letter. It assumes the child knows most single letter sounds.
- The answer is never shown next to the question, so pictures alone will not get you through.
- Nothing is scary and nothing can be lost. There are no timers. A wrong answer gets gentle help and still earns the full reward.
- It works best with a grown-up alongside.

## The voice

Some spoken lines come with a natural voice built in. The rest appear as captions for a grown-up to read. To add the missing ones, press **Add new voice lines** on the title screen. This downloads the open [Kokoro](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) voice model once (about 92 MB) and runs it on your own computer. Then press **Save a copy of the game with the voice inside** to keep a complete offline version.

In the Grown-ups area you can record your own voice, including the letter sounds, which computer voices tend to get wrong.

## Saving

Progress is kept in the browser. Grown-ups can also save it to a small text file, which is easy to move to another computer or edit by hand.

## Build it yourself

There are no dependencies: plain JavaScript, a small hand-written WebGL2 engine, and one Python script that joins it all into a single file.

```
python3 src/build.py
```

This writes `index.html` (the game) and `build/test.html` (used by the tests). To add a level, see [docs/building-levels.md](docs/building-levels.md).

The tests play the levels in a real browser. They need Chrome and Python with Playwright and Pillow:

```
python3 tests/test_all.py
python3 tests/test_sledge.py
```

## Licence

The code is under the [MIT licence](LICENSE). The font is a subset of [Comic Relief](https://github.com/loudifier/Comic-Relief), under the [SIL Open Font License](licenses/OFL-ComicRelief.txt). The included voice clips were made with Kokoro-82M (Apache 2.0).
