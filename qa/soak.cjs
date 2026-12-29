'use strict';

// Offline lifecycle regression probe. The only input from the checkout is the shipped JS.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const { createHash } = require('node:crypto');
const { Script } = require('node:vm');
const { performance } = require('node:perf_hooks');

const WARMUP = 12, BATCH = 10, GAP_MS = 15 * 60 * 1000;
const limits = { heapBytes: 2 * 1024 * 1024, nodes: 50, listeners: 8, documents: 0, liveCanvases: 2 };
const html = `<!doctype html><meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">
  <link rel="icon" href="data:,"><style>
  *{box-sizing:border-box} body{margin:0} #app{display:flex}
  section[data-chat-surface]{position:relative;isolation:isolate;flex:none}
  [data-slot=composer-bounds],[data-slot=chat-overlay]{position:absolute;inset:0;overflow:hidden}
  [data-slot=chat-overlay]{pointer-events:none}
  </style><div id="app"></div>`;

const sdkModule = `
  import {useContext} from 'react';
  export const fixture = {}, host = {state:{}};
  export const THEMES_AREA='themes', CHAT_OVERLAY_AREA='chat.overlay', PALETTE_AREA='commands';
  export const gatewayActivationEpoch=()=>1, pluginSettingsHref=()=>'', useValue=a=>a.get();
  export const useTheme=()=>fixture.view, useChatOverlay=()=>useContext(fixture.chat);
  export const queryClient={ cancelQueries:async()=>{} };
  export const useQuery=q=>({data:q.enabled ? fixture.weather : undefined});
`;

// Serialized into the browser entry point. Do not close over Node variables.
function install(React, createRoot, flushSync, plugin, { fixture, host }) {
  function check(ok, label) { if (!ok) throw Error(label); }
  const h = React.createElement, app = createRoot(document.querySelector('#app'));
  fixture.chat = React.createContext(null);
  const pending = { timeouts: new Set(), intervals: new Set(), raf: new Set() };
  const fired = { timeouts: 0, intervals: 0, raf: 0 };
  // Wrap the installed Playwright clock, not the real timers. Keep IDs, never callbacks.
  for (const [method, kind] of [['setTimeout', 'timeouts'], ['setInterval', 'intervals'], ['requestAnimationFrame', 'raf']]) {
    const schedule = window[method].bind(window);
    window[method] = (fn, ...args) => {
      const id = schedule(function (...values) {
        if (kind !== 'intervals') pending[kind].delete(id);
        fired[kind]++;
        return fn.apply(this, values);
      }, ...args);
      pending[kind].add(id);
      return id;
    };
  }
  for (const method of ['clearTimeout', 'clearInterval', 'cancelAnimationFrame']) {
    const cancel = window[method].bind(window);
    window[method] = id => {
      if (method === 'cancelAnimationFrame') pending.raf.delete(id);
      else { pending.timeouts.delete(id); pending.intervals.delete(id); }
      cancel(id);
    };
  }
  let made = 0, external = 0, pulses = 0;
  const refs = new Set(), create = document.createElement.bind(document);
  document.createElement = (...args) => {
    const node = create(...args);
    if (node instanceof HTMLCanvasElement) { refs.add(new WeakRef(node)); made++; }
    return node;
  };
  const forbidden = () => { external++; throw Error('unexpected external call'); };
  window.open = window.fetch = host.request = host.navigate = forbidden;
  document.addEventListener('securitypolicyviolation', () => { external++; });
  const subscriptions = new Set(), events = new Set();
  function subscribe(set, fn) {
    const record = { fn };
    set.add(record);
    return () => set.delete(record);
  }
  const atom = value => ({ get: () => value, listen: fn => subscribe(subscriptions, fn) });
  Object.assign(host.state, {
    focusedSessionOwner: atom({ connectionId: 'local', profile: 'fixture' }),
    focusedSessionId: atom('tile-0'), activeSessionId: atom('tile-0'),
    connectionId: atom('local'), gatewayProfile: atom('fixture'), gateway: atom('closed'),
  });
  const rows = [], ends = [], store = new Map();
  function owned(remove) { ends.push(remove); return remove; }
  const ctx = {
    register: x => rows.push(x), registerSettingsPage: x => rows.push(x),
    onDispose: fn => ends.push(fn), onEvent: (_, fn) => owned(subscribe(events, fn)),
    os: { openExternal: forbidden },
    storage: { get: (k, fallback) => store.has(k) ? store.get(k) : fallback, set: (k, v) => store.set(k, v) },
    setInterval(fn, ms) {
      const id = setInterval(() => { pulses++; fn(); }, ms);
      return owned(() => clearInterval(id));
    },
    addEventListener(target, type, fn, options) {
      target.addEventListener(type, fn, options);
      return owned(() => target.removeEventListener(type, fn, options));
    },
  };
  let Overlay, mode, cycle, beforePulse, peakCanvases = 0;
  const weather = [['none', '맑음'], ['rain', '비'], ['snow', '눈'], ['none', '황사']];
  function boot(n) {
    cycle = n;
    beforePulse = pulses;
    mode = n % 2 ? 'wide' : 'tile';
    store.set('weather-source-v2', 'city:0');
    store.set('scene-v1:["local","fixture"]', n % 12);
    store.set('split-background-v1', { mode, pin: -1, animate: true });
    plugin.register(ctx);
    const theme = rows.find(x => x.area === 'themes').data;
    fixture.view = { theme, themeName: theme.name, renderedMode: n % 3 ? 'dark' : 'light' };
    Overlay = rows.find(x => x.area === 'chat.overlay').render;
  }
  function mount(count) {
    const [kind, text] = weather[count - 1];
    fixture.weather = { kind, text, time: Math.floor(Date.now() / 1000), cloud: count * 15, wind: 2,
      intensity: .7, dust: count === 4 ? 5 : 0, temp: 16, humidity: 74, pm10: 10, pm25: 5, offset: 32400 };
    const width = innerWidth / count, height = innerHeight;
    const tiles = Array.from({ length: count }, (_, i) => {
      const value = { width, height, landing: false, scrolledUp: false, focused: i === 0,
        sessionId: 'tile-' + i, busy: (cycle + i + count) % 2 === 0, composer: { left: 16, width: width - 32, top: height - 96 } };
      return h(fixture.chat.Provider, { key: i, value },
        h('section', { 'data-chat-surface': '', style: { width, height } },
          h('div', { 'data-slot': 'composer-bounds' },
            h('div', { 'data-slot': 'aui_thread-content' }, h('div', { 'data-slot': 'aui_turn-pair' }))),
          h('div', { 'data-slot': 'chat-overlay' }, h(Overlay))));
    });
    flushSync(() => app.render(tiles));
  }
  const all = selector => [...document.querySelectorAll(selector)];
  function verify(count) {
    const skies = all('canvas[data-sora-sky]');
    const layout = count === 1 ? 'tile' : mode;
    check(skies.length === count && skies.every(c => c.dataset.soraLayout === layout && c.dataset.ready === '1' && c.width > 1 && c.height > 1), `sky ${layout} x${count}`);
    check(all('canvas[data-sora-weather]').length === Number(count !== 1), `weather layer x${count}`);
    check(document.querySelector('[data-sora-hud]')?.title.includes(fixture.weather.text), `HUD x${count}`);
    peakCanvases = Math.max(peakCanvases, all('canvas').length);
  }
  function click(label) {
    const b = label === '배경 변경' ? document.querySelector('[data-sora-pick]') :
      all('dialog[open] button').find(el => (el.getAttribute('aria-label') || el.textContent) === label);
    check(b && !b.disabled, `missing or disabled: ${label}`);
    flushSync(() => b.click());
  }
  function play() {
    check(pulses > beforePulse, 'no SDK interval during time jump');
    check(document.hasFocus() && !document.hidden, 'inactive document');
    window.dispatchEvent(new Event('pointerdown'));
    click('배경 변경');
    check(all('dialog[open] [data-sora-preview] canvas').length === 1, 'preview not mounted');
    click(cycle % 2 ? '눈' : '비');
    click('하루 재생');
    check(document.querySelector('button[aria-label="하루 재생 중지"]'), 'day playback did not start');
    peakCanvases = Math.max(peakCanvases, all('canvas').length);
  }
  function reel() { click('하루 재생 중지'); click(cycle % 2 ? '3막 연속 재생' : '장면 재생'); }
  function position() {
    const el = document.querySelector('dialog[open] input[aria-label="장면 위치"]');
    check(el && el.valueAsNumber > 0, 'reel not advancing');
    return el.valueAsNumber;
  }
  function dispose(previous) {
    check(position() > previous, 'reel did not resume');
    if (cycle % 2) {
      click('장면 정지'); click('닫기');
      check(!document.querySelector('dialog'), 'modal not closed');
    }
    // Even cycles tear down with a playing dialog still mounted.
    flushSync(() => app.render(null));
    for (const finish of ends.splice(0).reverse()) finish();
    rows.length = 0;
    store.clear();
    fixture.weather = fixture.view = Overlay = null;
    return clean();
  }
  function clean() {
    const left = { timeouts: pending.timeouts.size, intervals: pending.intervals.size, raf: pending.raf.size,
      sdkListeners: subscriptions.size + events.size, canvases: all('canvas').length,
      pluginNodes: all('dialog,[data-sora-tile],[data-sora-veil]').length, external };
    check(!Object.values(left).some(Boolean), 'after dispose: ' + JSON.stringify(left));
    return left;
  }
  function status() {
    for (const ref of refs) if (!ref.deref()) refs.delete(ref);
    return { liveCanvases: refs.size, made, peakCanvases, pulses, fired, postDispose: clean(), clock: Date.now() };
  }
  window.qa = { boot, mount, verify, play, reel, click, position, dispose, clean, status };
}

async function build(fixtureDir, load, source) {
  const entry = `import React from 'react'; import { createRoot } from 'react-dom/client';
    import { flushSync } from 'react-dom'; import plugin from 'candidate';
    import * as sdk from '@hermes/plugin-sdk'; (${install.toString()})(React,createRoot,flushSync,plugin,sdk);`;
  const result = await load('esbuild').build({
    stdin: { contents: entry, resolveDir: fixtureDir }, bundle: true, write: false, platform: 'browser',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [{ name: 'offline', setup(b) {
      b.onResolve({ filter: /^(candidate|@hermes\/plugin-sdk)$/ }, ({ path }) => ({ path, namespace: 'fixture' }));
      b.onLoad({ filter: /.*/, namespace: 'fixture' }, ({ path }) => ({
        contents: path === 'candidate' ? source : sdkModule, resolveDir: fixtureDir,
      }));
    } }],
  });
  const js = result.outputFiles[0].text;
  new Script(js); // Syntax only; never evaluate the application in Node.
  return js;
}

async function exercise(page, n) {
  await page.evaluate(i => qa.boot(i), n);
  for (let count = 1; count <= 4; count++) {
    await page.evaluate(c => qa.mount(c), count);
    await page.clock.runFor(64);
    await page.evaluate(c => qa.verify(c), count);
  }
  await page.clock.fastForward(GAP_MS);
  await page.evaluate(() => qa.play());
  await page.clock.fastForward(320);
  await page.evaluate(() => qa.reel());
  await page.clock.runFor(160);
  const paused = await page.evaluate(() => { qa.click('일시정지'); return qa.position(); });
  await page.clock.fastForward(300);
  await page.evaluate(value => {
    if (qa.position() !== value) throw Error('pause drift');
    qa.click('이어서 재생');
  }, paused);
  await page.clock.runFor(160);
  await page.evaluate(value => qa.dispose(value), paused);
  await page.clock.fastForward(1000);
  await page.evaluate(() => qa.clean());
}

async function sample(page, cdp, cycles) {
  // Allow native close/resize events and compositor frames to drain outside the fake clock.
  await page.evaluate(() => new Promise(done => window.realFrame(() => window.realFrame(() => done()))));
  await cdp.send('HeapProfiler.collectGarbage');
  await cdp.send('HeapProfiler.collectGarbage');
  const state = await page.evaluate(() => qa.status());
  const { usedSize } = await cdp.send('Runtime.getHeapUsage');
  const { documents, nodes, jsEventListeners } = await cdp.send('Memory.getDOMCounters');
  return { cycles, heapBytes: usedSize, nodes, listeners: jsEventListeners, documents, ...state };
}

async function run(chromium, js, out) {
  const chrome = process.env.SORA_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser = await chromium.launch({ headless: true,
    executablePath: process.env.SORA_CHROME || (fs.existsSync(chrome) ? chrome : undefined),
    args: ['--disable-background-networking', '--disable-component-update'] });
  const timeout = setTimeout(() => { out.errors.push('5 minute deadline'); void browser.close(); }, 300000);
  try {
    out.chromium = browser.version();
    const context = await browser.newContext({ offline: true, serviceWorkers: 'block', timezoneId: 'Asia/Seoul',
      viewport: { width: 1056, height: 640 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
    const origin = 'https://sora-qa.invalid/'; // One synthetic secure document for crypto.randomUUID().
    let initial = true;
    await context.route('**/*', route => {
      const req = route.request();
      if (initial && req.isNavigationRequest() && req.url() === origin) {
        initial = false;
        return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
      }
      out.blockedRequests++;
      return route.abort();
    });
    await context.routeWebSocket(/.*/, socket => { out.blockedRequests++; return socket.close(); });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    page.on('pageerror', e => out.errors.push(e.message.slice(0, 240)));
    page.on('console', msg => { if (msg.type() === 'error') out.errors.push(msg.text().slice(0, 240)); });
    await page.goto(origin);
    await page.evaluate(() => { window.realFrame = requestAnimationFrame.bind(window); });
    await page.clock.install({ time: new Date('2026-12-29T00:00:00Z') });
    await page.clock.pauseAt(new Date('2026-12-29T00:00:05Z'));
    await page.addScriptTag({ content: js });
    const start = performance.now();
    for (let n = 0; n < WARMUP + out.requestedCycles; n++) {
      out.iteration = n + 1;
      await exercise(page, n);
      if (out.blockedRequests || out.errors.length) throw Error('unexpected request or page error');
      const done = n + 1 - WARMUP;
      if (done < 0) continue;
      out.completedCycles = done;
      if (done % BATCH !== 0 && done !== out.requestedCycles) continue;
      const s = await sample(page, cdp, done);
      out.samples.push(s);
      if (!done) out.warmupWallMs = Math.round(performance.now() - start);
      out.measuredWallMs = Math.round(performance.now() - start) - out.warmupWallMs;
      out.simulatedMs = s.clock - out.samples[0].clock;
    }
    const first = out.samples[0], last = out.samples.at(-1);
    out.delta = {};
    for (const [key, limit] of Object.entries(limits)) {
      const diff = out.delta[key] = last[key] - first[key];
      if (!Number.isFinite(diff) || diff > limit) out.errors.push(`${key} delta ${diff} exceeds ${limit}`);
    }
  } finally {
    clearTimeout(timeout);
    await browser.close();
  }
}

const out = { ok: false, errors: [], blockedRequests: 0, samples: [] };
async function main() {
  const [dir, count = '100', flag] = process.argv.slice(2);
  if (!dir || !/^[1-9]\d*$/.test(count) || !Number.isSafeInteger(Number(count)) ||
      (flag && flag !== '--bundle-only') || process.argv.length > 5) {
    throw Error('Usage: node qa/soak.cjs FIXTURE_DIR [CYCLES] [--bundle-only]');
  }
  const fixtureDir = path.resolve(dir), load = createRequire(path.join(fixtureDir, 'package.json'));
  const file = path.resolve(__dirname, '../newmeta-sora/desktop/plugin.js');
  const source = fs.readFileSync(file);
  out.sha256 = createHash('sha256').update(source).digest('hex');
  out.versions = Object.fromEntries(['react', 'react-dom', 'esbuild', 'playwright-core'].map(k => [k, load(k + '/package.json').version]));
  const js = await build(fixtureDir, load, source.toString('utf8'));
  out.bundleBytes = Buffer.byteLength(js);
  out.mode = flag ? 'bundle-only' : 'soak';
  if (!flag) {
    Object.assign(out, { requestedCycles: Number(count), completedCycles: 0, warmup: WARMUP, batch: BATCH, gapMs: GAP_MS, limits });
    await run(load('playwright-core').chromium, js, out);
  }
  out.ok = !out.errors.length && !out.blockedRequests;
}
const started = performance.now();
main().catch(e => out.errors.push(e.message)).finally(() => {
  out.totalWallMs = Math.round(performance.now() - started);
  process.stdout.write(JSON.stringify(out) + '\n');
  if (!out.ok) process.exitCode = 1;
});
