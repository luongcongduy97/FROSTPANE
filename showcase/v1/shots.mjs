// The timeline of the FROSTPANE trailer. Every cut falls on a beat of the score (63 beats a minute, the pulse of the game).
// look: how the words appear. line (narration) · say (a door line: name, words) · word (one huge word) · title · hush (voices behind you) · none
// tin: how the shot comes in. cut · frost (ice closes over the last shot and opens on this one) · blink (eyelids) · white (out of the white-out) · dip (through black)
export const W = 1920, H = 1080, FPS = 30, BEAT = 60 / 63, MAX_SEG = 7;
export const SHOTS = [
  { id: 'T00', beats: 3, act: 'Thumbnail', look: 'thumb', text: ['DON\u2019T LOOK', 'AWAY'] },
  { id: 'S01', beats: 4, act: 'I \u00b7 First Snow', tin: 'dip', look: 'line', text: 'The storm came in at dusk.' },
  { id: 'S02', beats: 6, act: 'I \u00b7 First Snow', look: 'line', text: 'There are people on the slope.', at: 2.2 },
  { id: 'S03', beats: 5, act: 'I \u00b7 First Snow', look: 'line', text: 'They walk while you can see them.' },
  { id: 'S04', beats: 5, act: 'I \u00b7 First Snow', look: 'line', text: 'When the frost returns, they stop.', at: 1.2 },
  { id: 'S05', beats: 4, act: 'I \u00b7 First Snow', tin: 'frost', look: 'say', name: 'Old Tobias, the clockmaker', text: 'Nine minutes late. Unforgivable.' },
  { id: 'S06', beats: 4, act: 'I \u00b7 First Snow', look: 'say', name: 'Jory, the shepherd', text: 'Room for two? She\u2019s only small, and she\u2019s mostly wool.' },
  { id: 'S07', beats: 4, act: 'I \u00b7 First Snow', look: 'say', name: 'Ada, the bell-ringer', text: 'I rang until the rope froze. Did anyone hear?' },
  { id: 'S08', beats: 5, act: 'II \u00b7 The Hollow', tin: 'dip', look: 'line', text: 'Something out there moves\nwhen you are not looking.' },
  { id: 'S09', beats: 5, act: 'II \u00b7 The Hollow', look: 'line', text: 'Keep it in sight, and it backs away.', at: 1.6 },
  { id: 'S10', beats: 5, act: 'II \u00b7 The Hollow', look: 'line', text: 'You can never keep the whole window clear.' },
  { id: 'S11', beats: 5, act: 'II \u00b7 The Hollow', look: 'line', text: 'Lost track of everything? Burn a log.' },
  { id: 'S12', beats: 4, act: 'III \u00b7 The Long Dark', tin: 'blink', look: 'line', text: 'The wind has found the window again.' },
  { id: 'S13', beats: 2, act: 'III \u00b7 The Long Dark', tin: 'blink', look: 'word', text: 'DON\u2019T' },
  { id: 'S14', beats: 2, act: 'III \u00b7 The Long Dark', tin: 'blink', look: 'word', text: 'LOOK' },
  { id: 'S15', beats: 2, act: 'III \u00b7 The Long Dark', tin: 'blink', look: 'word', text: 'AWAY' },
  { id: 'S16', beats: 4, act: 'III \u00b7 The Long Dark', look: 'none' },
  { id: 'S17', beats: 5, act: 'III \u00b7 The Long Dark', tin: 'white', look: 'line', text: 'It knocked. Three times,\nthe way people do.', at: 2.35 },
  { id: 'S18', beats: 7, act: 'Title', tin: 'frost', look: 'title', text: 'FROSTPANE', sub: 'Keep the window clear. Bring them home.', note: 'Three nights  \u00b7  Mouse and keyboard  \u00b7  Plays in your browser' },
  { id: 'S19', beats: 6, act: 'After the title', tin: 'dip', look: 'hush', text: ['Why are those three dark?', 'Leave it, Captain.'] },
];
// where each shot starts, in beats, seconds and frames
export function timeline(shots = SHOTS) { let b = 0; const list = shots.map(s => { const f0 = Math.round(b * BEAT * FPS), at = b; b += s.beats; const f1 = Math.round(b * BEAT * FPS); return { ...s, beat: at, t: f0 / FPS, f0, frames: f1 - f0, dur: (f1 - f0) / FPS }; }); return { list, beats: b, total: list.at(-1).f0 / FPS + list.at(-1).dur }; }
if (process.argv[1]?.endsWith('shots.mjs')) { const { list, total } = timeline(); for (const s of list) console.log(s.id, 'beat', s.beat, s.t.toFixed(2) + 's', s.dur.toFixed(2) + 's', s.dur < MAX_SEG ? '' : 'TOO LONG'); console.log('total', total.toFixed(2)); }
