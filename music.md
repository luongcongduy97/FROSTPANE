# FROSTPANE: music and sound

Everything is synthesised at run time with the Web Audio API. There are no audio files. The audio context starts on the first click.

## Signal path

`voices -> group gain (music / effects / ambience) -> master gain -> soft limiter -> output`

- A shared reverb is built from a generated impulse: 2.8 s of decaying noise with a low-pass that closes over time, for a "small wooden room, big mountain outside" sound.
- Outdoor sounds (wind, footsteps, Hollow) go through a low-pass that opens as more glass is clear. A frosted window also muffles the world.
- Volume and mute are saved between visits. Audio pauses when the tab is hidden.

## Music

Tempo 63 bpm, 4/4, D minor (natural), resolving to D major at dawn.

**Theme.** An eight-bar phrase on a glassy bell. It stops one note short of home every time it plays. The last note is held back until dawn.

`D5 . A4 . | F5 . E5 . | C5 . A4 . | G4 . . . | D5 . A4 . | F5 . G5 . | E5 . . C#5 | . . . .` and at dawn: `D5`

**Chords, one per two bars:** `Dm(add9) | Bbmaj7 | Fmaj7 | A7sus4`. At dawn: `D(add9) | G | A | D`.

| Layer | How it is made | When it plays |
|---|---|---|
| Bell | two sine partials (1 : 2.76) with a fast attack and long decay, into reverb | always, about 60% of notes, so it stays sparse |
| Pad | three detuned triangle voices per chord note through a slow low-pass | always, quiet |
| Low drone | sine D2 and its fifth, slow tremolo | from night 2, louder with danger |
| Pulse | soft muted thump on beats 1 and 3, then every beat | danger above 0.35 |
| Shiver | high, narrow band-passed saw cluster (E6, F6) with fast tremolo | danger above 0.65 |

**Danger** runs from 0 to 1: distance of the closest Hollow, with a little added for how much of the glass is frozen. It is smoothed over about 1.5 s so the music swells rather than switches.

**Losing** cuts all layers to a single low-passed chord that falls a semitone.
**Dawn** moves the pad to D major over four seconds, then plays the full theme with its missing last note.

## Sound effects

| Sound | How it is made | When it plays |
|---|---|---|
| Scrape | looping noise through two band-passes (2.1 kHz and 5.4 kHz) with a rough 30 to 70 Hz amplitude flutter; level and pitch follow mouse speed, amount of frost under the blade sets the grit | while scraping |
| Clean glass squeak | short sine glide 1.9 to 2.6 kHz, very quiet | blade moving over clear glass |
| Ice crack | 3 to 6 random clicks (short noise bursts through resonant band-passes) plus a low thud | frost closing a patch, Hollow near, start of a night |
| Wind | brown noise through a wandering band-pass, stereo drift | always, louder on night 3 |
| Gust | wind swell with a rising whistle (resonant band-pass 400 to 1100 Hz) | 1.2 s before and during a gust |
| Stove crackle | random filtered noise ticks with a warm low rumble | always, quiet |
| Stoke | rumble swell, burst of crackles, soft "whoomph" | Space |
| Melt drips | short falling sine drops | after a stoke, and at dawn |
| Footsteps in snow | two short crunchy noise bursts, panned by position | traveller walking while seen |
| Arrival chime | rising D-F#-A bell figure, then a wooden knock and a latch | traveller arrives |
| Hollow warning | breathy formant tone that bends down a semitone, panned by position | a Hollow passes 11 m |
| Heartbeat | paired low sine thumps | a Hollow within 5 m |
| Hollow leaves | reversed bell swell | pushed back to the tree line |
| Lost night | fast crackle over the whole stereo field, then near silence | a Hollow reaches the window |
| UI hover / click | short soft wooden tick / tick with a bell partial | menus |
