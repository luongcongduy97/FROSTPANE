// The director's tools. This function runs inside the game's own scope (see kit.mjs), so every shot is the real game:
// real frost, real rules for who walks and who creeps, real light. Only the camera, the hand and the starting positions are ours.
// Pane: x -1.6..1.6, y .7..2.5, z 0. Eye of the player: 0, 1.62, 2.55. d = metres out from the window.
export const STAGE = () => {
  const S = window.__S = { u: 0, t: 0, v: null, h: null, focus: null, keep: [] };
  S.ease = u => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); }; S.io = u => .5 - .5 * Math.cos(Math.PI * clamp(u)); S.lin = u => clamp(u);
  // same picture, less work: draw what covers most first, and nothing outside behind the cabin wall
  const kids = outside.children, sky = kids.find(o => o.renderOrder === -9), land = kids.find(o => o.geometry?.index?.count === 117000); if (sky) sky.renderOrder = 4; if (land) land.renderOrder = 3;
  const c4 = V3(); S.crop = () => { let a = 1, b = -1, c = 1, d = -1, bad = false; for (const [x, y] of [[-1.6, .7], [1.6, .7], [-1.6, 2.5], [1.6, 2.5]]) { c4.set(x, y, 0); if (c4.distanceTo(cam.position) < .3) bad = true; c4.project(cam); a = Math.min(a, c4.x); b = Math.max(b, c4.x); c = Math.min(c, c4.y); d = Math.max(d, c4.y); }
    const m = .10, px = v => clamp(v * .5 + .5), x0 = px(a - m) * sw | 0, x1 = Math.ceil(px(b + m) * sw), y0 = px(c - m) * sh | 0, y1 = Math.ceil(px(d + m) * sh); T.out.scissorTest = !bad && !yard.visible; T.out.scissor.set(x0, y0, x1 - x0, y1 - y0); };

  // camera: [eye x, y, z, look x, y, z, zoom]. zoom 1 is the player's own view, smaller is closer
  S.mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  S.move = (a, b, e = S.io) => { S.v = u => S.mix(a, b, e(u)); };
  S.keys = (K, e = S.io) => { S.v = u => { let i = 1; while (i < K.length - 1 && K[i][0] < u) i++; const [t0, a] = K[i - 1], [t1, b] = K[i]; return S.mix(a, b, e((u - t0) / (t1 - t0))); }; };
  const P3 = V3(); S.ndc = (x, y) => { P3.set(x, y, 0).project(cam); mouse.x = P3.x; mouse.y = P3.y; };
  const view = () => { const v = S.v(S.u); cam.position.set(v[0], v[1], v[2]); cam.lookAt(v[3], v[4], v[5]); zoom(v[6]); cam.updateMatrixWorld(); Object.assign(world.eye, { x: v[0], y: v[1], z: v[2] }); if (S.h) { const h = S.h(S.t); mouse.down = h[2]; S.ndc(h[0], h[1]); } else { mouse.down = false; S.ndc(0, 3.4); } };
  // the hand: strokes [t0, t1, x0, y0, x1, y1, bend]; between strokes the blade is lifted and travels to the next one
  S.strokes = list => t => { let i = list.findIndex(s => t < s[1]); if (i < 0) { const l = list.at(-1), k = S.io((t - l[1]) / 1.1); return [lerp(l[4], l[4] + .5, k), lerp(l[5], .1, k), false]; } const s = list[i], p = list[i - 1];
    if (t < s[0]) { const a = p ? [p[4], p[5], p[1]] : [s[2] + .5, .15, s[0] - 1], k = S.io((t - a[2]) / Math.max(.01, s[0] - a[2])); return [lerp(a[0], s[2], k), lerp(a[1], s[3], k), false]; }
    const k = S.io((t - s[0]) / (s[1] - s[0])), dx = s[4] - s[2], dy = s[5] - s[3], b = (s[6] || 0) * Math.sin(Math.PI * k), L = Math.hypot(dx, dy) || 1; return [s[2] + dx * k - dy / L * b, s[3] + dy * k + dx / L * b, true]; };

  // the glass
  const F = world.frost; S.F = F;
  S.cut = (list, hold = 2, pw = .985) => { for (const [x0, y0, x1, y1, bend = 0] of list) { const n = 14, L = Math.hypot(x1 - x0, y1 - y0) || 1; let px = x0, py = y0; for (let i = 1; i <= n; i++) { const k = i / n, b = bend * Math.sin(Math.PI * k), x = lerp(x0, x1, k) - (y1 - y0) / L * b, y = lerp(y0, y1, k) + (x1 - x0) / L * b; F.scrape(px - PANE.x, py - PANE.y, x - PANE.x, y - PANE.y, pw, hold); px = x; py = y; } } };
  S.patch = (cx, cy, w, h, hold = 2) => { const L = []; const n = Math.max(1, Math.ceil(h / .2)); for (let i = 0; i < n; i++) { const y = cy - h / 2 + (i + .5) * h / n, q = w / 2 * (1 - .28 * Math.abs((i + .5) / n * 2 - 1) ** 2) + rand(-.06, .06), sgn = i & 1 ? -1 : 1; L.push([cx - q * sgn, y - .03, cx + q * sgn, y + .03, rand(-.03, .03)]); } S.cut(L, hold); };
  S.grow = (sec, edge = .1, hold = false) => { if (!hold) F.hold.fill(0); for (let i = 0; i < sec * 30; i++) F.step(1 / 30, edge); };
  S.rim = sec => { F.reset(0); S.grow(sec, .10); };                          // the frosted border the title has

  // people and the others
  S.night = n => { play(n); world.came = 99; world.nextT = 1e9; world.slots = []; world.nextG = 1e9; world.t = 20; world.bleat = true; world.toldStove = world.toldGust = true; world.travellers = []; world.hollows = []; S.v = () => [0, 1.62, 2.55, 0, 1.535, 0, 1]; tale.view = view; };
  S.at = (P, d) => (P.find(q => q[1] <= d) || P.at(-1))[2];
  S.trav = (who, pts, d, o = {}) => { const P = measure(curve(pts)), q = { P, len: P.at(-1)[2], s: S.at(P, d), x: 0, d, dx: 0, dd: -1, sight: 0, seen: false, away: 9, move: 0, hud: 1, ph: 1.3, k: 1, glow: 0, ...o, who }; if (o.on) Object.assign(q, { move: 1, hud: 0, glow: 1, seen: true, away: 0 }); const a = along(P, q.s); q.x = a.x; q.d = a.d; q.dx = a.dx; q.dd = a.dd; world.travellers.push(q); return q; };
  S.holl = (id, x, d, o = {}) => { const q = cold(id, x, d, { thaw: 0, waved: true, fade: 1, warned: true, ...o }); q.far = o.far ?? 40; q.x0 = x + (o.drift ?? 0); q.aim = x; q.ph = o.ph ?? 0; world.gaze[id] = o.gaze ?? 0; world.hollows.push(q); return q; };
  S.pin = (h, x, d) => { h.d = d; h.x0 = h.aim = x; h.ph = -d * .35; };                       // hold a Hollow to a mark
  S.lamps = (upTo, lit) => sillLamps.forEach((l, i) => { l.show = i < upTo; l.lit = i < lit; l.to = i < lit ? 1 : 0; if (i < lit) l.on = 1; });
  S.home = list => { world.home = [...list]; list.forEach(i => { sillLamps[i].show = true; sillLamps[i].to = 1; sillLamps[i].lit = true; }); };
  S.open = sec => { for (let i = 0; i < F.f.length; i++) if (F.f[i] < .5) F.hold[i] = sec; };                // what is clear now stays clear this long
  S.settle = (sec, u = 0) => {                                             // let light, springs and snow come to rest while glass and figures wait on their marks
    S.u = u; S.t = 0; const h = S.h, f = F.f.slice(), hold = F.hold.slice(), wet = F.wet.slice(), t0 = world.t, HS = world.hollows.map(o => ({ ...o })), TS = world.travellers.map(o => o.s), gaze = [...world.gaze]; S.h = null;
    for (let i = 0; i < sec * 30; i++) { F.f.set(f); F.hold.fill(99); world.lost = 0; world.t = t0; tick(1 / 30); SPOOR.draw(1 / 60); world.hollows.forEach((o, k) => Object.assign(o, { d: HS[k].d, x0: HS[k].x0, aim: HS[k].aim, fade: 1, out: false, thaw: HS[k].thaw })); world.travellers.forEach((o, k) => { o.s = TS[k]; }); world.gaze = [...gaze]; }
    F.f.set(f); F.hold.set(hold); F.wet.set(wet); S.h = h; };
  S.init = () => { pace.fixed = true; scale = 1; resize(); for (const l of [...sillLamps]) l.lit = false; };
  S.focusAt = null;
};
