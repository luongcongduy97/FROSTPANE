# FROSTPANE: gameplay

Desktop only: mouse and keyboard, about 9 minutes: three nights and an ending.

## The rule

**What you can see, you can affect.** Both kinds of figure read the same thing, the clear glass between them and you, and respond in opposite ways.

| | Seen through clear glass | Hidden behind frost |
|---|---|---|
| **Traveller** | walks to the cabin | stops, huddles, waits |
| **Hollow** | backs away | creeps closer |

## Controls

| Input | Action |
|---|---|
| Hold left mouse and drag | Scrape frost |
| Space | Stoke the stove (limited logs) |
| Esc | Pause |
| M | Mute |
| F | Fullscreen |

Moving the mouse also shifts the viewpoint slightly, so you can peek past the edge of a clear patch.

## Seeing

The pane is 3.2 m x 1.8 m, simulated as a 320 x 180 grid of frost thickness from 0 (clear) to 1 (solid).

Every figure has a set of body points. Each frame, every point is projected from the eye onto the pane and the frost there is read. *Sight* is the share of points behind clear glass.

| | Starts being seen at | Stops being seen under |
|---|---|---|
| Traveller | 0.34 | 0.20 |
| Hollow | 0.34 | 0.20 |

Figures behind frost are not invisible. Lantern light and pale eyes still bleed through as blurred glows, so the player always knows roughly where to scrape.

## Frost

- Frost spreads cell to cell from the frame and from the edge of every scraped patch. It runs faster along crystal stems, so branches shoot out first and fill in afterwards.
- Freshly scraped glass stays clear for a moment before frost can take it again.
- The scraper is 0.28 m wide. Strokes up to about 3.4 m/s clean fully. Faster ones skate over the ice and leave some behind, so frantic scribbling is not the best answer.
- The full pane can never be kept clear. Sweeping the whole window non-stop holds about 30% of it. Following the figures that matter takes 10 to 15%.
- On night 1 a patch 0.8 m across starts to close after about 3 seconds and is gone after about 11.

## The three nights

| Value | Night 1 | Night 2 | Night 3 |
|---|---|---|---|
| Length | 110 s | 120 s | 130 s |
| Frost edge speed | 0.078 m/s | 0.094 m/s | 0.106 m/s |
| Clear time after a scrape | 2.5 s | 2.0 s | 1.7 s |
| Travellers | 5 | 5 | 5, and one more after the night |
| Most on the slope at once | 2 | 2 | 3 |
| Seconds between travellers | 19 | 21 | 22 |
| Hollow, and when each may first appear | none | 2: at 6 s and 52 s | 3: at 5 s, 26 s and 66 s |
| Hollow speed while hidden | - | 1.4 m/s | 1.65 m/s |
| Hollow appear this far out, start to end of night | - | 23 m to 14.5 m | 22 m to 12.5 m |
| Logs for the stove | 1 | 2 | 3 |
| Wind gusts | none | none | every 14 to 20 s |

If nobody is on the slope, the next traveller comes after 1.6 s, so quick players are never left waiting.

## Travellers

- Start at the tree line, about 33 m out, and follow a winding path to the door on the right, keeping at least 1.3 m from the three posts on the slope.
- Walk at 1.6 m/s, so each needs about 23 to 25 seconds of being seen.
- They stop after 0.35 s out of sight. Nothing hurts them, but a night is short: anyone still on the slope when it ends is not counted as saved. They shelter in the trees. Anyone within the last 4 m of the path is let in.
- When a traveller arrives, a chime plays, they say one line, and their lantern is lit on the window sill.

## The Hollow

- Appear at the edge of the trees and creep towards the window while hidden. Later in a night they step out closer to you.
- Back away at 1.3 m/s while seen. When one is pushed back to where it appeared, it dissolves and returns somewhere else after 4 to 7 s.
- There are three, always the same ones, each from the direction of its own post in the snow: the first left of centre, the second right, the third (night 3 only) in the middle.
- The second is two thirds the size of the others. The third moves at 0.88 of the speed in the table.
- Three seconds of being seen, added up over the night, bring out a colour on each. This changes nothing in the rules.
- The closer it is, the larger it is, and the more glass it takes to keep it in sight.
- **Warning at 11 m:** cold blue pulse on the glass around it and a low breath.
- **Close at 5 m:** the pane edges darken, breath fogs faster, rime spreads over the frame and a heartbeat starts.
- **At the window (1.35 m):** the pane freezes white and the night is lost.

## Stove

Space melts the entire pane in under a second and holds it clear for 2.2 s. It is the answer to "I have lost track of everything". Unused logs do not carry over.

## Wind gusts (night 3)

A gust is announced 1.2 s ahead by sound and by snow streaking across the glass. It then refreezes one third of the pane (left, middle or right) in about a second, never the same third twice in a row. The first comes 11 s into the night.

## Win and lose

- **Win a night:** last until the end of it. The number of travellers saved carries forward.
- **Lose a night:** a Hollow reaches the window. Restart is instant and resets only that night. Travellers saved on earlier nights stay saved.
- **After night 3** comes an ending that cannot be lost. For part of it the player holds the scraper and must learn not to use it: a line of figures crosses the pane only while it stays frosted. There is no timer. Later `Space` opens the door. The rest is watched. `Esc` pauses all of it up to the morning, and once it has been seen `Space` skips the last two parts.
- **Score:** the total out of 16 is shown at the end. The sixteenth traveller always arrives. The best total is remembered in the browser.

## Difficulty curve

1. **Night 1** has a single demand: find the glow, clear it, follow it. The second traveller sets out after 19 s and overlaps the first, which introduces choosing.
2. **Night 2** adds the opposite demand. Glass kept clear for a Hollow is glass not kept clear for a traveller.
3. **Night 3** removes certainty. Gusts undo work, so logs become a real decision.

### Balance check

Simulated players with a limited hand speed, reaction time and aim were run through the same rules:

| Player | Night 1 | Night 2 | Night 3 |
|---|---|---|---|
| Does nothing | saves 0 | lost after about 21 s | lost after about 17 s |
| Casual | 4 of 5 | 4 of 5, Hollow within 6 to 7 m | 5 of 6, Hollow within 4 to 5 m |
| Average | 5 of 5 | 5 of 5, Hollow within 10 m | 6 of 6, Hollow within 7 m |

They know where to look at once, which people do not, so expect real first attempts to be harder than this.
