# FROSTPANE: gameplay

Desktop only: mouse and keyboard, about 6 minutes, three nights.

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
- The full pane can never be kept clear. Sweeping the whole window non-stop holds about 30% of it; following the people who matter takes 10 to 15%.
- A patch 0.8 m across starts to close after about 3 seconds and is gone after about 11. A fully clear pane closes in about 12.

| Value | Night 1 | Night 2 | Night 3 |
|---|---|---|---|
| Average frost edge speed | 0.070 m/s | 0.078 m/s | 0.086 m/s |
| Clear time after a scrape | 2.6 s | 2.4 s | 2.2 s |
| Night length | 110 s | 120 s | 130 s |
| Travellers | 5 | 5 | 6 |
| Most travellers on the slope | 2 | 2 | 3 |
| Hollow at once | 0 | 1, then 2 | 2 |
| Logs for the stove | 1 | 2 | 3 |
| Wind gusts | none | none | every 14 to 20 s |

## Travellers

- Start at the tree line, about 33 m out, and follow a winding path to the door on the right.
- Walk at 1.75 m/s, so each needs about 20 seconds of being seen.
- They stop after 0.35 s out of sight. Nothing hurts them, but a night is short: anyone still on the slope when the night ends is not counted as saved. They shelter in the trees.
- When a traveller arrives, a chime plays, they say one line, and a lantern is lit on the window sill.

## The Hollow

- Appear at the tree line and creep towards the window at 0.95 m/s while hidden (1.05 on night 3).
- Back away at 2.6 m/s while seen. When one is pushed back to the tree line it dissolves and returns somewhere else after 4 to 7 s.
- The closer it is, the larger it is, and the more glass it takes to keep it in sight.
- **Warning at 11 m:** cold blue pulse on the glass around it and a low drone.
- **Close at 5 m:** the pane edges darken, breath fogs faster and a heartbeat joins the music.
- **At the window (1.35 m):** the pane freezes white and the night is lost.

## Stove

Space melts the entire pane in under a second and holds it clear for 2.2 s. It is the answer to "I have lost track of everything". Unused logs do not carry over.

## Wind gusts (night 3)

A gust is announced 1.2 s ahead by sound and by snow blowing sideways. It then refreezes one third of the pane (left, middle or right) in about a second.

## Win and lose

- **Win a night:** last until the end of it. The number of travellers saved carries forward.
- **Lose a night:** a Hollow reaches the window. Restart is instant and resets only that night.
- **Ending:** after night 3, dawn breaks, the frost melts and the total out of 16 is shown.

## Difficulty curve

1. **Night 1** has a single demand: find the glow, clear it, follow it. The second traveller overlaps the first after about 25 s, which introduces choosing.
2. **Night 2** adds the opposite demand. Glass kept clear for a Hollow is glass not kept clear for a traveller.
3. **Night 3** removes certainty. Gusts undo work, so logs become a real decision.
