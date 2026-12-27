# FROSTPANE: trailer (v1)

A music-only YouTube trailer (English on screen), filmed live from the game frame by frame. 1920x1080, 30 fps, 1 min 23 s, 20 shots, none longer than 6.7 s.

| File | What it is |
|---|---|
| `frostpane-trailer.mp4` | the finished video |
| `thumbnail.jpg` / `thumbnail.png` | the YouTube thumbnail (1280x720 / 1920x1080), also the first shot |
| `storyboard.md` | what the viewer sees, shot by shot |
| `shots.mjs` | the timeline: order, length in beats, words, cuts |
| `acts.mjs` | what happens in each shot (camera, hand, travellers, Hollow, frost) |
| `stage.mjs` | tools for the acts; runs inside the game's own code |
| `kit.mjs` | serves and opens the game |
| `capture.mjs` | films the shots |
| `titles.mjs` | the words, and the cuts between shots (black, eyelids, ice, white) |
| `music.mjs` | the score, played on the instruments the game builds for itself |
| `thumb.mjs`, `render.mjs` | thumbnail, final join |
| `itch.mjs`, `itch/` | cover (630x500) and five screenshots for the itch.io page |
| `fonts/` | TeX Gyre Pagella, a free relative of the game's Palatino (GUST Font License) |

## Make it again

In this folder, with Node, Playwright (Chromium) and ffmpeg installed:

```bash
npm install
node capture.mjs --preview      # four frames per shot and preview/sheet.jpg, every shot in one picture
node capture.mjs                # films everything into clips/ (about 45 minutes on 4 CPU cores without a graphics card)
node music.mjs
node titles.mjs
node thumb.mjs
node render.mjs --preset slow
```

Film or preview single shots with `--only S03,S09`. `--preview --only S16 --frame 45` gives one full-size still.

`index.html` is never changed. The copy that is served loads three.js from `node_modules`, and the camera, the scraper and the starting positions come from `acts.mjs`. Who walks, who creeps, how the frost grows and the light are the game's own rules. Each shot opens a fresh browser, so no save is touched.

## Things to keep if you edit it

- **No spoilers.** The words stop at night three. Nothing from "Nine minutes" onwards is shown.
- **No line may be false**, the same rule as in the game (design.md, part 1). Door lines and murmurs are quoted from the game.
- **Cuts fall on beats** of the score (63 a minute). Change a length in `shots.mjs` and the beats in `music.mjs` have to follow.
- **The score stops one note short**, like the theme in the game.
