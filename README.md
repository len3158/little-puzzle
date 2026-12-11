# Little Puzzle: Find My Cats 🐈‍⬛

A small "Where's Waldo" game for the browser, starring my two rescue cats, **Binouze** and **Raclette**.
I built it in September 2020 as a gift for friends: each round shows a busy collage, and you have to click on the cat hiding in it.

**▶ Play it: https://len3158.github.io/little-puzzle/**

## How it plays

| Round | Picture | Goal |
|------:|---------|------|
| 1 | A collage of memes and pop culture | Find **Binouze**, a black cat |
| 2 | A wall of raclette cheese | Find **Raclette**, who only shows a tiny bit of his face |

If you click the wrong spot, you land on a "that wasn't the cat" page and try again. Find both cats and you get a short page about who they are (both are FIV+ rescues. Adopt, don't shop!).

## How it works

It's plain HTML, CSS and a few lines of vanilla JavaScript. There's no framework and no build step.

- Each puzzle page is just an image plus a config written in `data-*` attributes:

  ```html
  <div class="puzzle"
       data-rows="11" data-cols="10"
       data-hits="5,7;5,8;6,7;6,8"
       data-win="foundBinouze.html"
       data-miss="notBinouze.html">
    <img src="img/binouze-puzzle.png" alt="…" />
  </div>
  ```

- [`js/puzzle.js`](js/puzzle.js) lays an invisible CSS grid over the image. Each cell is a `<button>`, and the "hit" cells send you to the win page.
- The grid is sized in percentages on top of the image, so the hotspots stay in place on any screen size.

```
.
├── index.html            # landing page
├── binouzepuzzle.html    # round 1
├── raclettepuzzle.html   # round 2
├── found*/not*/winPage   # result pages
├── js/puzzle.js          # grid overlay logic
├── css/style.css
└── img/
```

## Run it locally

You can open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 2026 revamp

The original version had two hand-written 10×11 HTML tables of `<a onclick=…>` cells (about 1,000 lines). In this revamp I:

- replaced the tables with the data-driven grid in `puzzle.js`;
- made the layout responsive (it used fixed 1024px widths), and made the cells keyboard-focusable buttons;
- added the missing "not Raclette" page (wrong clicks in round 2 used to do nothing) and a landing page;
- widened round 1's hotspot to all four cells the cat covers;
- fixed invalid HTML (`<meta>` outside `<head>`, `heigth`) and some typos.
