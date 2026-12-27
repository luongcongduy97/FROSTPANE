// Opens the real game for filming. Nothing in index.html is changed on disk: the served copy only
// loads three.js from node_modules, hands its own scope to the director (window.__run) and does not start its own clock.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright'); }
export const HERE = path.dirname(fileURLToPath(import.meta.url)), GAME = path.resolve(HERE, '../../index.html');
const THREE_DIR = path.join(HERE, 'node_modules/three/build');

const swap = (s, a, b) => { if (!s.includes(a)) throw new Error('index.html has changed, cannot find: ' + a); return s.replace(a, () => b); };
export function gameSource() {
  let s = fs.readFileSync(GAME, 'utf8');
  s = s.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/build\//g, '/three/').replaceAll('three.module.min.js', 'three.module.js').replaceAll('three.core.min.js', 'three.core.js');
  s = swap(s, "toTitle(); world.idle(0); world.travellers[0].s = 9;\nrequestAnimationFrame(frame);", 'toTitle(); world.idle(0); world.travellers[0].s = 9; window.__run = code => eval(code); window.__ready = true;');
  return s;
}
export function serve(sink = {}) {                                          // sink.frame(buffer): receives finished frames from the page
  const server = http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x').pathname;
    if (q.method === 'POST') { const b = []; q.on('data', d => b.push(d)); q.on('end', async () => { try { await sink.frame?.(Buffer.concat(b), u); r.end('ok'); } catch (e) { r.statusCode = 500; r.end(String(e)); } }); return; }
    if (u === '/') { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end(gameSource()); }
    if (u === '/blank') { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end('<!doctype html><meta charset=utf-8><body style="margin:0;background:transparent">'); }
    const f = u.startsWith('/three/') ? path.join(THREE_DIR, path.basename(u)) : path.join(HERE, path.normalize(u).replace(/^(\.\.[/\\])+/, ''));
    if (!f.startsWith(HERE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    r.setHeader('content-type', { '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png' }[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
  });
  return new Promise(ok => server.listen(0, '127.0.0.1', () => ok({ server, url: `http://127.0.0.1:${server.address().port}` })));
}
export const launch = () => pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
export async function openGame(browser, url, { w = 1920, h = 1080, seed = 33 } = {}) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); page.setDefaultTimeout(0);
  page.on('pageerror', e => console.error('page:', e.message)); page.on('console', m => m.type() === 'error' && !/404|favicon/.test(m.text()) && console.error('console:', m.text().slice(0, 400)));
  await page.addInitScript(seed => { let s = seed; window.__seed = n => { s = n | 0; }; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }, seed);
  await page.goto(url + '/'); await page.waitForFunction(() => window.__ready || document.getElementById('fail').classList.contains('on')); 
  if (!await page.evaluate(() => window.__ready)) throw new Error(await page.evaluate(() => document.getElementById('failP').textContent));
  return page;
}
