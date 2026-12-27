// Pictures for the itch.io page, taken from the running game: a 630x500 cover and five 1920x1080 screenshots with the game's own interface. node itch.mjs [--only cover,2-hollow]
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { HERE, serve, launch, openGame } from './kit.mjs'; import { STAGE } from './stage.mjs'; import { ACT, MORE } from './acts.mjs';
const out = path.join(HERE, 'itch'); fs.mkdirSync(out, { recursive: true });
const SHOTS = {
  cover: { n: 2, w: 1260, h: 1000, size: '630:500', set: () => { __A.base.set(); __S.v = () => [.02, 1.61, 2.50, -.12, 1.50, 0, .56]; }, at: () => __A.base.at() },

  '1-scrape': { n: 108, set: () => { const S = __S; S.night(0); S.lamps(5, 1); S.F.reset(1); S.trav(1, [[-4.4, 15.5], [-3.1, 12.6], [-1.5, 10], [-.1, 8], [1, 6], [2.4, 4.6]], 8.8);
      S.h = S.strokes([[.2, .9, -1.05, 1.28, .55, 1.92, .10], [1.1, 1.7, .62, 1.62, -.95, 1.06, -.08], [1.9, 2.5, -.80, 1.72, .70, 1.34, .06], [2.7, 3.2, .55, 1.12, -.85, 1.50, .05], [3.3, 3.9, -.55, 1.92, .85, 1.72, .04]]); S.v = () => [0, 1.62, 2.55, 0, 1.535, 0, .90]; S.settle(4); }, at: () => { } },

  '2-hollow': { n: 30, set: () => { const S = __S; S.night(1); S.lamps(10, 7); S.F.reset(1); S.holl(0, .85, 6.0, { gaze: 3, thaw: 1 }); S.trav(5, [[-5.4, 13], [-3.4, 9.6], [-2.4, 7.8], [-1.2, 6.2], [2, 4.6]], 7.6, { on: true });
      S.patch(-.64, 1.32, 1.05, .86, 9); S.patch(.44, 1.62, 1.0, 1.18, 9); S.grow(1, .07); S.open(9); S.h = () => [1.02, 1.16, false]; S.v = () => [0, 1.62, 2.55, 0, 1.535, 0, .90]; S.settle(3); }, at: () => { __S.pin(world.hollows[0], .85, 6.0); world.hollows[0].back = 0; } },

  '3-arrival': { n: 45, set: () => { const S = __S; S.night(1); S.lamps(10, 5); S.home([0, 1, 2, 3, 4, 6, 7]); S.F.reset(1); S.trav(11, [[4.4, 13], [2.4, 9.6], [1.1, 7.6], [.2, 6], [2.4, 4.4]], 7.4, { on: true });
      S.patch(.05, 1.42, 1.5, 1.05, 9); S.grow(1.2, .07); S.open(9); S.v = () => [0, 1.62, 2.55, 0, 1.535, 0, 1]; S.settle(6); }, at: () => { if (!__S.a) { __S.a = 1; say(PEOPLE[7]); } } },

  '4-storm': { n: 44, set: () => { const S = __S; S.night(2); S.lamps(16, 10); S.home([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); S.F.reset(0); S.grow(2, .10); S.holl(0, -2.3, 8.0, { gaze: 3, thaw: 1 });
      S.trav(10, [[-5, 13], [-2.8, 9.8], [-1.4, 7.8], [0, 6.2], [2.2, 4.6]], 8.4, { on: true }); S.trav(14, [[5, 16], [3.6, 13], [2.4, 11], [1.2, 8], [2.4, 5]], 11.4, { on: true }); S.v = () => [0, 1.62, 2.55, 0, 1.535, 0, .94]; S.settle(5); },
    at: t => { __S.pin(world.hollows[0], -2.3, 8.0); if (!__S.a) { __S.a = 1; world.toldGust = false; world.gust = { side: 2, t: -.55 }; world.emit('gust', 2); } } },

  '5-window': { n: 30, set: () => { const S = __S; S.night(2); S.lamps(16, 12); S.home([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]); S.F.reset(1); S.holl(2, .10, 2.6, { gaze: 9, thaw: 1 }); S.patch(.08, 1.66, 1.15, 1.15, 9); S.grow(1, .10); S.open(9); S.v = () => [0, 1.62, 2.55, 0, 1.56, 0, .84]; S.settle(3); },
    at: () => { __S.pin(world.hollows[0], .10, 2.6); world.hollows[0].back = 0; } },
};
const i0 = process.argv.indexOf('--only'), only = i0 > 0 && process.argv[i0 + 1].split(','), queue = Object.keys(SHOTS).filter(k => !only || only.includes(k));
const { server, url } = await serve();
async function shoot(id) {
  const s = SHOTS[id], browser = await launch(), page = await openGame(browser, url, { w: s.w || 1920, h: s.h || 1080 }), run = c => page.evaluate(c => window.__run(c), c);
  // the game asks for Palatino; give it the free cut of the same letters
  await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' + [['regular', 400, 'normal'], ['italic', 400, 'italic'], ['bold', 700, 'normal']].map(([f, w, st]) => `@font-face{font-family:'Palatino Linotype';src:url(/fonts/texgyrepagella-${f}.otf);font-weight:${w};font-style:${st}}`).join('') });
  await page.evaluate(() => Promise.all(['400', 'italic 400', '700'].map(f => document.fonts.load(f + " 20px 'Palatino Linotype'"))));
  await run(`window.FPS=30;(${STAGE})();__S.init();tale.view=null;__S.night(0);(${MORE})();window.__A={base:{set:${ACT.T00.set},at:${ACT.T00.at}},set:${s.set},at:${s.at}};__seed(${[...id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)});__A.set();`);
  await run(`for(let i=0;i<${s.n};i++){__S.t=i/30;__S.u=i/${s.n - 1};if(mode==='paused')resume();__A.at(__S.t,__S.u);tick(1/30);SPOOR.draw(1/60);} render();`);
  if (id === 'cover') await page.evaluate(() => { const st = document.createElement('style'); st.textContent = `#night,#logs,#tools,#hint,#say,#hush{display:none!important} #cov{position:fixed;inset:0;background:linear-gradient(transparent 60%,rgba(3,8,20,.55) 78%,rgba(3,8,20,.90))} #cov b{position:absolute;left:0;right:0;bottom:52px;text-align:center;padding-left:.07em;font:700 164px/1.1 'Palatino Linotype';letter-spacing:.07em;background:linear-gradient(178deg,#fffdf6 18%,#f4ead8 42%,#bfe3fb 66%,#7fb4dc 92%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 30px rgba(150,205,255,.60)) drop-shadow(0 5px 6px rgba(0,3,14,1)) drop-shadow(0 0 14px rgba(0,3,14,.9))}`; document.head.appendChild(st); const d = document.createElement('div'); d.id = 'cov'; d.innerHTML = '<b>FROSTPANE</b>'; document.body.appendChild(d); });
  await page.waitForTimeout(2600);                                          // words and the interface finish fading in
  const png = path.join(out, id + '.png'); await page.screenshot({ path: png });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', (s.size ? `scale=${s.size}:flags=lanczos,` : '') + 'format=yuvj444p', '-q:v', '2', path.join(out, (id === 'cover' ? 'cover' : 'screenshot-' + id) + '.jpg')]); fs.unlinkSync(png);
  await browser.close(); console.log(id, 'ok');
}
await Promise.all(Array.from({ length: Math.min(4, queue.length) }, async () => { while (queue.length) { const k = queue.shift(); try { await shoot(k); } catch (e) { console.log(k, 'FAILED', e.message.slice(0, 500)); } } }));
server.close(); process.exit(0);
