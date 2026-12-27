# FROSTPANE: music and sound

Everything is synthesised by the game itself. There are no audio files.

The instruments are computed once, from physics, when the page opens: about 130 short recordings, 80 MB in memory, 3 to 5 seconds of work in a background worker, so the picture never waits for it. Where workers are blocked, the same work is done in small pieces between frames. The audio context starts on the first click or key.

The code is in two parts of `index.html`: *sound, part one* (`forge`, the instruments) and *sound, part two* (`AU`, the room, the player and the music).

## Aims

1. **Nothing hurts.** The most-heard sounds, the scraper and the wind, have most of their energy below 3 kHz. Nothing in the game is a steady whistle.
2. **Nothing repeats exactly.** Every frequent sound has 3 to 8 takes. The same take never comes twice in a row, and pitch and loudness drift a little each time.
3. **Everything is in one key.** The wind in the chimney finds A, D and E. The arrival chime picks notes that fit the chord playing at that moment.
4. **There is room.** The music has whole sections with almost no notes. When a Hollow is near, the storm drops back so that it can be heard.
5. **Every sound says something:** which side, how far, how much frost is left on the glass.

## Signal path

`voices -> music / tension / effects / ambience -> pause filter -> 30 Hz high-pass, soft treble shelf -> glue 2:1 -> limiter -> soft corner -> volume`

- **Two rooms**, both computed: a small one made of logs (0.5 s, with early reflections) and a large one for the music (3.6 s, the treble dies first). Outdoor sounds reach the large room 0.11 s late and darker, which makes it the pass.
- **The glass.** Outdoor sounds go through a low-pass that opens as more glass is clear. In the scene seen from outside there is no glass, no stove, and the wind is at full width.
- **Stepping back.** The music dips for an arrival and for a Hollow's breath, then returns.
- **Pause** closes a 480 Hz low-pass over everything but the menu sounds.
- **Loudness** at the default volume, measured on simulated play: title -23 LUFS, nights -20 to -22, peaks under -7 dBFS. Volume comes last in the chain, so quiet settings keep the same balance. Volume and mute are saved between visits. Audio stops when the tab is hidden.

## Instruments

| Instrument | How it is made |
|---|---|
| Felt piano | stiff-string partials, two strings a hair apart, a quick first decay and a slow second one, a soft felt thump. 13 pitches; softer notes are also darker |
| Glass | the vibration modes of a wine glass (1 : 2.32 : 4.25 : 6.63) with a slow beat. 5 pitches |
| Plucked fiddle | the same string, plucked nearer the end, through the resonances of a violin body. 5 pitches |
| Bowed fiddle | a buzz that glides from note to note through the same body, with bow noise, and vibrato that comes in late |
| Strings, choir, low string | each harmonic is a smear as wide as the players disagree, with one player in the middle who holds the note. Turned into endless loops with no seam |
| Drum | a low skin tuned to D |

## Music

63 bpm, 4/4, D minor, resolving to D major at dawn.

**Theme (A).** Eight bars. It stops one note short of home every time. The last note is held back until dawn.

`D5 . A4 . | F5 . E5 . | C5 . A4 . | G4 . . . | D5 . A4 . | F5 . G5 . | E5 . . C#5 | . . . .`

Chords: `Dm9 | Bbmaj7 | Fmaj7 | A7sus4, A7`

**Second theme (B).** `Bb4 . A4 . | G4 . . . | A4 . F4 . | E4 . F4 . | G4 . Bb4 . | D5 . C5 . | A4 . . G4 | A4 . . .` over `Gm | Dm/F | Ebmaj7 | A7`. It does not reach home either.

**Rest (c).** Eight bars of chords over a low D, a few piano notes, now and then one note of glass.

**Dawn (D).** `D5 . A4 . | F#5 . E5 . | D5 . B4 . | G4 . A4 B4 | C#5 . E5 . | A5 . G5 . | F#5 . E5 C#5 | D5 . . .` with a bass that walks: `D | D/F# | G | Em7 | A/C# | A7 | Bm7 A7 | D`. The bar before the last slows down a little.

| Where | Order | What plays |
|---|---|---|
| Title, night 1 | A c B c | felt piano, glass, strings |
| Night 2 | A c A B | less glass. Once Sunniva is indoors she plucks the theme along, an octave lower, from inside the room |
| Night 3 | c A B A | starts almost empty, no glass on the melody, thinner left hand |
| Nine minutes to the door | nothing | the music stops when the watch starts to run |
| Dawn | D, then rest, S, rest, E, rest | the theme builds, and its last note is bowed. In S the fiddle, which has its bow back, plays the whole theme alone. E is the quiet version |

The left hand is improvised from the chord within limits, so no two rounds are the same. The first four notes of the theme always play, because a Hollow hums them.

**Danger** runs from 0 to 1: distance of the closest Hollow, with a little added on nights 2 and 3 while the glass is almost fully frozen. It is smoothed over about a second.

| Danger | What happens |
|---|---|
| rising from 0 | a low string swells, the storm drops back by up to a third |
| from 0.25 | piano notes fall away |
| above 0.35 | drum on beats 1 and 3; every beat above 0.6; off-beats above 0.75 |
| above 0.5 | a section trembles on A and B flat, low and dark, not shrill |

**The one who knocks** gets the only major chord before morning.

## Sound effects

| Sound | How it is made | When it plays |
|---|---|---|
| Scrape | thousands of tiny fractures plus a blade that skips. Loudness follows the frost under the blade; speed opens the tone and raises the pitch a little | while scraping |
| Bite | a short crunch and a knock of the handle | the blade meets frost at the start of a stroke |
| Bare glass | soft rubbing, and rarely a small squeak at 500 to 900 Hz | blade over clear glass |
| Wind | seamless stereo noise in two layers, three tuned notes in the chimney, dry snow on the pane | always, more each night, almost still at dawn |
| Gust | heard coming for 1.2 s, then it leans on the wall and throws ice | with each gust, and when the door opens |
| Pane | a few ticks that hurry, and the glass answers | start of a night, then every 6 to 13 s, more often in danger |
| Far ice | a falling call: long sheets of ice carry high notes faster than low ones | nights 2 and 3, every 20 to 46 s |
| Stove | rumble that licks, embers, single pops | always, indoors |
| Stoke | a log lands, embers fly, the fire takes a breath | Space |
| Footsteps | the crust breaks, the snow packs and creaks, the toe follows. 8 takes, panned, darker when far | travellers, the line of four, your own steps outside, and the people leaving in the morning |
| Arrival | four notes that fit the chord, two knocks, latch, door | traveller arrives |
| Cabin | logs creaking under snow; with people indoors, a floorboard, a spoon, a sleeve | nights, more with more people |
| Lanterns | small glass and brass | whenever a knock or a gust shakes the sill |
| Hollow breath | a slow breath with two low voices a semitone apart | a Hollow passes 11 m, at most every 7 s |
| Humming | the first four notes of the theme, mouth closed | after the breath, when it is the first Hollow, and when it joins the line |
| Lamb | a shaking voice through a small throat | once on night 2 |
| Hollow caught / leaves | one faint glass note / glass played backwards and a puff of snow | a Hollow comes into sight / is pushed back |
| Heartbeat | two low beats with enough body for small speakers | a Hollow within 5 m |
| Watch | the wood it hangs on, more than the metal | once a second through the nine seconds of black |
| Far bell | a church bell with its minor third, a valley away, the last three strokes cut short | in the same black |
| Slide | a slope that goes, and then nothing at all | in the same black |
| Three knocks, latch | the modes of a heavy door; iron, then wood | end of the black, and at the door |
| Lost night | frost taking the pane, one drum, a D minor chord that sinks a semitone | a Hollow reaches the window |
| Drops, ice chips, falling snow | a bubble rising in pitch; ice on wood; a soft thump | melting, scraping, trees letting go |
| Morning birds | two or three whistled notes, far off | dawn |
| Menus | soft wood; a press also touches one glass note in key | hover, click |
