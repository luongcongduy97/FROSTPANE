# FROSTPANE: music and sound

Everything is synthesised at run time with the Web Audio API. There are no audio files. The audio context starts on the first click.

## Signal path

`voices -> group gain (music / effects / ambience) -> master gain -> soft limiter -> output`

- A shared reverb is built from a generated impulse: 2.8 s of decaying noise with a low-pass that closes over time, for a "small wooden room, big mountain outside" sound.
- Footsteps outside go through a low-pass that opens as more glass is clear. A frosted window also muffles the world.
- Volume and mute are saved between visits. Audio pauses when the tab is hidden.

## Music

Tempo 63 bpm, 4/4, D minor (natural), resolving to D major at dawn.

**Theme.** An eight-bar phrase on a glassy bell. It stops one note short of home every time it plays. The last note is held back until dawn.

`D5 . A4 . | F5 . E5 . | C5 . A4 . | G4 . . . | D5 . A4 . | F5 . G5 . | E5 . . C#5 | . . . .` and at dawn, in the major key, it reaches `D5`

**Dawn theme:** `D5 . A4 . | F#5 . E5 . | D5 . B4 . | G4 . A4 B4 | C#5 . E5 . | A5 . G5 . | F#5 . E5 C#5 | D5 . . .`

**Chords, one per two bars:** `Dm(add9) | Bbmaj7 | Fmaj7 | A7sus4`. At dawn: `D(add9) | G | A | D`.

| Layer | How it is made | When it plays |
|---|---|---|
| Bell | two sine partials (1 : 2.76) with a fast attack and long decay, into reverb | always; most notes the first time round, about 60% after that, so it stays sparse |
| Pad | two detuned triangle voices per chord note through a slow low-pass | always, quiet |
| Low drone | sine D2 and its fifth, slow tremolo | from night 2, louder with danger |
| Pulse | soft muted thump on beats 1 and 3, every beat above 0.6, off-beats above 0.75 | danger above 0.35 |
| Shiver | high, narrow band-passed saw cluster (E6, F6) with fast tremolo | danger above 0.6 |

**Danger** runs from 0 to 1: distance of the closest Hollow, with a little added on nights 2 and 3 while the glass is almost fully frozen. It is smoothed over about a second so the music swells rather than switches.

**Losing** cuts all layers to a single low-passed D minor chord that falls a semitone.

**Dawn** moves everything to D major and plays the full theme once, ending on the note that was missing all night, with a small rising chord under it.

**The ending.** The music stops when the watch starts to run and stays away until morning. The dawn theme then plays once, and its last note, the one missing all night, is joined by a bowed string: two detuned saws through a soft low-pass, with vibrato that comes in late.

## Sound effects

| Sound | How it is made | When it plays |
|---|---|---|
| Scrape | looping noise through three band-passes (about 0.6, 2 and 5 kHz) with a rough flutter below 50 Hz; level and pitch follow mouse speed, and the amount of frost under the blade sets the loudness | while scraping |
| Clean glass squeak | short sine glides from about 2 kHz, very quiet | blade moving over clear glass |
| Ice crack | 3 to 6 random clicks (short noise bursts through resonant band-passes) plus a low thud | start of a night, then every 5 to 12 s, more often in danger |
| Wind | brown noise through a wandering band-pass, with a thin whistle in strong wind | always, louder each night, almost still at dawn |
| Gust | wind swell with a rising whistle (resonant band-pass 400 to 1100 Hz) and ice ticking on the glass, panned to the side it hits | 1.2 s before and during a gust |
| Stove crackle | random filtered noise ticks with a warm low rumble | always, quiet |
| Stoke | rumble swell, burst of crackles, soft "whoomph" | Space |
| Melt drips | short falling sine drops | after a stoke, and at dawn |
| Footsteps in snow | two short crunchy noise bursts, panned by position | traveller walking while seen |
| Arrival chime | rising D-F#-A-D bell figure, then two wooden knocks and a latch | traveller arrives |
| Hollow warning | breathy formant tone that bends down a semitone, panned by position | a Hollow passes 11 m, at most every 7 s |
| Humming | the first four notes of the theme, an octave down, breathed | after the warning, when it is the first Hollow |
| Lamb | seven short falling saw notes through a band-pass | once on night 2, Jory's lamb and the small Hollow both in sight |
| Mug set down | three high sine partials and a soft knock | closing cards of nights 1 and 2 |
| Hollow caught | one faint high glass note | a Hollow comes into sight |
| Heartbeat | paired low sine thumps | a Hollow within 5 m |
| Hollow leaves | reversed bell swell | pushed back into the trees |
| Watch | two very short band-passed ticks | once a second through the nine seconds of black, at the end of night 3 |
| Far bell | four partials through a low-pass, the last three cut short | in the same black, faster and faster until it stops |
| Slide | brown noise swelling from 60 to 210 Hz with a falling sine | in the same black |
| Three knocks | low falling sines with a wooden burst | end of the black, and at the door until it is opened |
| Latch | two clicks and a thud | the door opens, and closes |
| Lost night | fast crackle over the whole stereo field, then near silence | a Hollow reaches the window |
| UI hover / click | short soft wooden tick / tick with a bell partial | menus |
