// What happens in every shot. set() puts the scene in order, at(t, u) is called before each frame (t seconds, u 0..1). Both run inside the game.
export const ACT = {
  // the opener and the thumbnail are the same picture: one of each, looking at you
  T00: { set: () => { const S = __S; S.night(1); S.lamps(10, 5); S.holl(0, .62, 2.05); S.trav(1, [[-3.3, 12.5], [-2.75, 10], [-2.25, 8], [-1.85, 6.4], [-1.2, 5], [2, 4.2]], 9.6, { on: true });
      S.F.reset(1); S.patch(-.66, 1.46, 1.05, .95, 9); S.patch(.42, 1.66, 1.05, 1.12, 9); S.grow(1.2, .07); S.open(9); S.move([0, 1.60, 2.55, .02, 1.60, 0, .56], [.05, 1.61, 2.45, .05, 1.62, 0, .52], S.lin); TUNE.walk = .8; S.settle(3); },
    at: () => { const h = world.hollows[0]; __S.pin(h, .62, 2.05); h.back = 0; world.gaze[0] = 0; world.danger = .1; } },

  S01: { set: () => { const S = __S; S.night(0); S.lamps(5, 0); S.F.reset(1); S.trav(0, [[-7, 20], [-3.5, 14], [-1.2, 11], [1, 8], [3, 5]], 13); S.move([.05, 1.62, 3.25, 0, 1.46, 0, 1], [0, 1.62, 2.72, -.04, 1.50, 0, .96]); S.settle(6); }, at: () => { } },

  S02: { set: () => { const S = __S; S.night(0); S.lamps(5, 0); S.F.reset(1); S.trav(0, [[-7, 20], [-2.8, 14], [-.9, 11], [1.4, 8], [3, 5]], 13.4);
      S.h = S.strokes([[.25, 1.05, -.95, 1.30, .62, 1.98, .10], [1.25, 1.95, .70, 1.66, -.86, 1.06, -.08], [2.15, 2.85, -.72, 1.72, .80, 1.34, .06], [3.05, 3.7, .55, 1.12, -.80, 1.52, .05], [3.9, 4.5, -.6, 1.95, .5, 1.98, .02]]);
      S.move([0, 1.62, 2.60, 0, 1.52, 0, .90], [0, 1.62, 2.52, -.06, 1.50, 0, .74]); S.settle(6); }, at: () => { } },

  S03: { set: () => { const S = __S; S.night(0); S.lamps(5, 1); S.F.reset(1); S.trav(1, [[-4.4, 15.5], [-3.1, 12.6], [-1.5, 10], [-.1, 8], [1.0, 6], [2.4, 4.6]], 12.6, { on: true }); S.patch(-.10, 1.30, 1.85, .95, 9); S.grow(1.6, .08); S.open(9); S.settle(4);
      S.v = u => { const o = world.travellers[0], k = 2.55 / (2.55 + o.d), x = o.x * k, y = 1.62 + (slope(o.x, o.d) + .92 - 1.62) * k; S.ax = S.ax === undefined ? x : lerp(S.ax, x, .08); S.ay = S.ay === undefined ? y : lerp(S.ay, y, .08); return [0, 1.62, 2.55, S.ax + .05, S.ay + .03, 0, lerp(.42, .36, S.io(u))]; }; }, at: () => { } },

  S04: { set: () => { const S = __S; S.night(0); S.lamps(5, 2); S.F.reset(1); S.trav(4, [[4.6, 14], [2.6, 11], [.8, 8.8], [-.4, 7.4], [1.8, 5.4]], 9.2, { on: true }); S.patch(.12, 1.30, 1.30, .86, 9); S.grow(.8, .08); S.move([0, 1.62, 2.55, .10, 1.32, 0, .50], [0, 1.62, 2.48, .06, 1.30, 0, .44]); S.settle(3); },
    at: (t, u) => { const e = .05 + .17 * __S.io(u * 1.4), F = __S.F; F.hold.fill(0); F.step(1 / FPS, e); } },

  S05: { set: () => { const S = __S; S.night(0); S.lamps(5, 0); S.F.reset(0); S.grow(3, .10); S.home([0, 1, 2]); S.keys([[0, [-1.10, 1.80, 1.30, -1.66, 1.70, .14, .50]], [.36, [-1.08, 1.76, 1.28, -1.65, 1.68, .14, .48]], [.70, [-.76, 1.24, 1.36, -1.10, .64, .16, .66]], [1, [-.70, 1.20, 1.30, -1.05, .63, .16, .62]]]); S.settle(5); rattle(.5, .15, -1.6); sillLamps[3].to = 0; },
    at: t => { if (t > 1.7 && !__S.a) { __S.a = 1; __S.home([0, 1, 2, 3]); rattle(.3, 0, -.9); } if (t > 2.5 && !__S.b) { __S.b = 1; __S.home([0, 1, 2, 3, 4]); rattle(.3, 0, -.7); } } },

  S06: { set: () => { const S = __S; S.night(1); S.lamps(10, 5); S.F.reset(1); S.trav(7, [[-1.7, 11], [-1.0, 8.4], [-.35, 6.4], [.15, 4.9], [.7, 3.6], [1.4, 2.8]], 7.6, { on: true }); S.patch(-.02, 1.20, 1.5, 1.15, 9); S.grow(1, .08); S.open(9); TUNE.walk = .85; S.settle(3); S.track = [.10, 1.12, .33, .33]; S.v = S.follow; }, at: () => { } },
  S07: { set: () => { const S = __S; S.night(1); S.lamps(10, 6); S.F.reset(1); S.trav(11, [[1.9, 11], [1.1, 8.4], [.4, 6.4], [-.05, 4.9], [-.3, 3.6], [.4, 2.8]], 7.6, { on: true }); S.patch(.05, 1.20, 1.5, 1.15, 9); S.grow(1, .08); S.open(9); TUNE.walk = .85; S.settle(3); S.track = [.05, 1.12, .33, .33]; S.v = S.follow; }, at: () => { } },

  S08: { set: () => { const S = __S; S.night(1); S.lamps(10, 7); S.F.reset(1); S.patch(0, 2.18, 2.7, .55, 9); S.grow(1.2, .07); S.open(9); S.holl(0, -1.7, 12, { ph: 1 }); S.holl(1, 1.9, 10, { ph: 3 }); S.move([0, 1.62, 2.75, 0, 1.72, 0, .90], [0, 1.62, 2.55, 0, 1.52, 0, .74]); S.settle(8); S.pin(world.hollows[0], -1.7, 12); S.pin(world.hollows[1], 1.9, 10); },
    at: t => { const S = __S, [a, b] = world.hollows; S.pin(a, -1.7 + .10 * t, 12 - 1.15 * t); S.pin(b, 1.9 - .08 * t, 10 - 1.0 * t); a.back = b.back = 0; } },

  S09: { set: () => { const S = __S; S.night(1); S.lamps(10, 7); S.F.reset(1); S.holl(0, .15, 5.4, { ph: .5, gaze: .9 }); S.h = S.strokes([[.55, 1.15, -.62, 1.22, .55, 1.86, .08], [1.32, 1.85, .60, 1.50, -.52, 1.30, -.06], [2.02, 2.5, -.45, 1.72, .50, 1.98, .04], [2.7, 3.15, .52, 1.18, -.36, 1.04, .03]]); S.move([0, 1.62, 2.55, .0, 1.56, 0, .70], [0, 1.62, 2.50, .03, 1.56, 0, .52]); S.settle(6); S.pin(world.hollows[0], .15, 5.2); },
    at: t => { const h = world.hollows[0]; if (!h.seen && !h.was) h.d = 5.2; if (h.seen) h.was = 1; if (h.was) world.gaze[0] += 1.1 / FPS; } },

  S10: { set: () => { const S = __S; S.night(1); S.lamps(10, 7); S.F.reset(1); S.trav(5, [[-5.4, 13], [-3.4, 9.6], [-1.9, 7.6], [-.6, 6.2], [2, 4.6]], 9.4); S.holl(1, 2.2, 7.2, { ph: -2.5, gaze: 1 }); S.patch(-.75, 1.36, .5, .4, .2); S.grow(1.2, .16);
      S.h = S.strokes([[.15, .55, -1.12, 1.18, -.38, 1.44, .03], [.65, 1.05, -.40, 1.24, -1.08, 1.52, .02], [1.45, 1.85, .26, 1.16, .98, 1.50, .04], [1.92, 2.28, .96, 1.18, .30, 1.42, .03], [2.36, 2.7, .30, 1.58, .95, 1.72, .02], [3.05, 3.4, -.24, 1.46, -.94, 1.18, .03], [3.48, 3.82, -.90, 1.44, -.22, 1.20, .02], [4.2, 4.6, .24, 1.24, .95, 1.56, .02]]);
      S.move([0, 1.62, 2.62, 0, 1.46, 0, .88], [0, 1.62, 2.50, 0, 1.44, 0, .80], S.lin); S.settle(6); }, at: () => { const h = world.hollows[0]; h.d = Math.max(5.2, h.d); __S.F.step(1 / FPS, .13); } },

  S11: { set: () => { const S = __S; S.night(1); S.lamps(10, 8); S.F.reset(1); S.holl(0, -1.15, 4.6, { ph: 1, gaze: .4 }); S.holl(1, 1.35, 4.2, { ph: 3, gaze: .4 }); S.trav(9, [[1.2, 14], [.4, 11], [-.2, 9], [.4, 7], [2, 5]], 9.6); S.move([0, 1.62, 2.75, 0, 1.44, 0, .96], [0, 1.62, 2.50, 0, 1.52, 0, .80]); S.settle(5); S.pin(world.hollows[0], -1.15, 4.4); S.pin(world.hollows[1], 1.35, 4.0); world.logs = 2; },
    at: t => { const S = __S; if (t < .9) { S.pin(world.hollows[0], -1.15, 4.4 - t * .3); S.pin(world.hollows[1], 1.35, 4.0 - t * .3); } if (t >= .75 && !S.a) { S.a = 1; world.stoke(); } } },

  S12: { set: () => { const S = __S; S.night(2); S.lamps(16, 10); S.F.reset(0); S.grow(2, .10); S.trav(10, [[-5, 13], [-2.8, 9.8], [-1.4, 7.8], [0, 6.2], [2.2, 4.6]], 9.4, { on: true }); S.trav(14, [[5, 16], [3.6, 13], [2.4, 11], [1.2, 8], [2.4, 5]], 12.6, { on: true }); S.move([0, 1.62, 2.55, 0, 1.52, 0, .92], [.03, 1.62, 2.50, .05, 1.50, 0, .84], S.lin); S.settle(6); },
    at: t => { const S = __S; if (t >= .05 && !S.a) { S.a = 1; world.gust = { side: 0, t: -.55 }; world.emit('gust', 0); } if (t >= 1.75 && !S.b) { S.b = 1; world.gust = { side: 2, t: -.35 }; world.emit('gust', 2); } } },

  // three looks at the same thing. It is never seen to move
  S13: { set: () => __S.closer(9.5, .16), at: () => __S.still(9.5, .16) },
  S14: { set: () => __S.closer(5.2, .12), at: () => __S.still(5.2, .12) },
  S15: { set: () => __S.closer(2.5, .08), at: () => __S.still(2.5, .08) },
  S16: { set: () => { const S = __S; S.night(2); S.lamps(16, 12); S.F.reset(1); S.holl(2, .06, 1.75, { ph: 1.2, gaze: 9 }); S.patch(.05, 1.72, .80, .84, 9); S.grow(1.4, .10); S.open(9); S.move([0, 1.62, 2.42, .04, 1.72, 0, .46], [0, 1.62, 2.24, .05, 1.74, 0, .36]); S.settle(3); S.pin(world.hollows[0], .06, 1.75); world.danger = .9; },
    at: t => { const S = __S, h = world.hollows[0]; if (!world.lost) { S.pin(h, .06, t < 1.80 ? 1.72 - .12 * t : 1.30); h.back = 0; h.seen = false; world.F0 ??= 0; } } },

  S17: { set: () => { const S = __S; S.night(2); S.lamps(16, 12); S.F.reset(1); S.holl(2, .10, 1.7, { gaze: 0 }); S.move([0, 1.60, 2.66, 0, 1.50, 0, .92], [0, 1.60, 2.50, .02, 1.54, 0, .80]); S.settle(6); },
    at: t => { const S = __S; S.pin(world.hollows[0], .10, 1.7); world.hollows[0].back = 0; world.danger = .7; [.952, 1.392, 1.852].forEach((k, i) => { if (t >= k && !(S.k & 1 << i)) { S.k |= 1 << i; rattle([.95, .85, 1][i], 0, 1.95); jolt(.34); } }); } },

  S18: { set: () => { const S = __S; S.night(1); toTitle(); S.patch(0, 2.22, 2.6, .45, 9); S.grow(.8, .08); world.idle(0); world.travellers[0].s = 6; world.travellers[0].who = 0; tale.view = S.view_; S.move([0, 1.62, 2.75, 0, 1.56, 0, 1], [0, 1.62, 2.55, 0, 1.535, 0, .94], S.lin); S.settle(7); }, at: () => { } },

  S19: { set: () => { const S = __S; S.night(1); S.lamps(10, 9); S.home([0, 1, 2, 3, 4, 5, 6, 7]); S.F.reset(1); S.cut([[-1.2, 1.7, .4, 1.9]], 5); S.grow(2, .1); S.move([-1.20, 1.00, 1.42, -1.60, .755, .185, .46], [-1.42, .96, 1.24, -1.655, .75, .185, .40]); S.settle(6); }, at: () => { } },
};
// shared by several shots
export const MORE = () => { const S = __S;
  S.view_ = tale.view;
  S.follow = u => { const o = world.travellers[0] || { x: 0, d: 6 }, [dx, h, z0, z1] = S.track, k = world.eye.z / (world.eye.z + o.d), x = o.x + dx, y = slope(o.x, o.d) + h; S.ax = S.ax === undefined ? x : lerp(S.ax, x, .10); S.ay = S.ay === undefined ? y : lerp(S.ay, y, .10); S.az = o.d; return [0, 1.62, 2.55, S.ax * 2.55 / (2.55 + o.d), 1.62 + (S.ay - 1.62) * 2.55 / (2.55 + o.d), 0, lerp(z0, z1, S.io(u))]; };
  S.closer = (d, x) => { S.night(2); S.lamps(16, 11); S.F.reset(1); S.holl(2, x, d, { ph: 1.2, gaze: 9 }); S.patch(.04, 1.66, .98, .98, 9); S.grow(1.0, .10); S.open(9); S.move([0, 1.62, 2.55, .04, 1.64, 0, .52], [0, 1.62, 2.50, .04, 1.65, 0, .48], S.lin); S.settle(3); S.still(d, x); world.danger = clamp(1.2 - d / 11); };
  S.still = (d, x) => { const h = world.hollows[0]; S.pin(h, x, d); h.back = 0; h.seen = false; h.thaw = 1; };
};
