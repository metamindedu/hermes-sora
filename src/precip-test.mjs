// Run from any directory: node --test path/to/precip-test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const filename = new URL('./precip.js', import.meta.url);
const script = new vm.Script(readFileSync(filename, 'utf8'), { filename: filename.pathname });
const idle = { kind: 'none', intensity: 0.62, wind: 0, dark: true, ledges: [], strength: 1 };
const step = 1 / 24;

function fresh(seed = 0x5f3759df) {
  const math = Object.create(Math);
  math.random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const globals = { Math: math };
  script.runInNewContext(globals);
  assert.deepEqual(Object.keys(globals).sort(), ['Math', 'createPrecip']);
  return globals.createPrecip();
}

function canvas(record = false) {
  const props = ['globalAlpha', 'globalCompositeOperation', 'shadowColor', 'lineCap', 'lineJoin', 'lineWidth', 'fillStyle', 'strokeStyle', 'dash'];
  const initial = {
    globalAlpha: 1, globalCompositeOperation: 'screen', shadowColor: 'purple', lineCap: 'square',
    lineJoin: 'bevel', lineWidth: 2.2, fillStyle: 'magenta', strokeStyle: 'green', dash: [9, 3]
  };
  const ctx = {
    ...initial, calls: [], stack: [], current: [],
    save() { this.stack.push(Object.fromEntries(props.map(k => [k, this[k]]))); },
    restore() { assert.ok(this.stack.length); Object.assign(this, this.stack.pop()); },
    setLineDash(dash) { this.dash = dash; },
    beginPath() { if (record) this.current = []; },
    createLinearGradient(...args) {
      checkNumbers(args);
      const stops = [];
      return { args, stops, addColorStop(offset, color) {
        assert.ok(offset >= 0 && offset <= 1 && typeof color === 'string');
        stops.push([offset, color]);
      } };
    },
    paint(action, style) {
      assert.ok(this.globalAlpha >= 0 && this.globalAlpha <= 1);
      if (record) this.calls.push({ action, style, alpha: this.globalAlpha, segments: this.current.slice() });
    },
    fill() { this.paint('fill', this.fillStyle); },
    stroke() { this.paint('stroke', this.strokeStyle); }
  };
  function checkNumbers(args) {
    for (const n of args) assert.ok(Number.isFinite(n), `invalid canvas coordinate ${n}`);
  }
  for (const name of ['arc', 'ellipse', 'moveTo', 'lineTo', 'closePath', 'quadraticCurveTo', 'bezierCurveTo']) {
    ctx[name] = (...args) => {
      checkNumbers(args);
      if (name === 'arc' || name === 'ellipse') assert.ok(args[2] >= 0);
      if (name === 'ellipse') assert.ok(args[3] >= 0);
      if (record) ctx.current.push([name, ...args]);
    };
  }
  ctx.assertRestored = () => {
    assert.equal(ctx.stack.length, 0);
    for (const k of props) assert.deepEqual(ctx[k], initial[k], k);
  };
  return ctx;
}

function play(sim, ctx, seconds, env, width = 800, height = 480, dt = step) {
  for (let i = 0; i < Math.round(seconds / dt); i++) sim.draw(ctx, width, height, dt, env);
  return sim.stats();
}

function bankAt(bank, u) {
  const pos = u * (bank.profile.length - 1), i = Math.floor(pos);
  return bank.profile[i] + (pos - i) * (bank.profile[Math.min(i + 1, bank.profile.length - 1)] - bank.profile[i]);
}

function json(value) { return JSON.parse(JSON.stringify(value)); }

const ledges = [
  { id: 'top', x: 50, y: 168, width: 390 },
  { id: 'lower', x: 340, y: 340, width: 380 }
];

test('classic-script API, isolated instances, context restoration and reset', () => {
  const sim = fresh(), other = fresh(), ctx = canvas(true);
  assert.deepEqual(Object.keys(sim).sort(), ['draw', 'leave', 'pointer', 'reset', 'stats']);
  const start = json(sim.stats());
  assert.equal(start.floor, null);
  sim.pointer(400, 240);
  sim.draw(ctx, 800, 480, 0, { ...idle, kind: 'mixed' });
  assert.equal(ctx.calls.length, 0);
  assert.equal(sim.stats().floor.y, 479);
  play(sim, canvas(), 2, { ...idle, kind: 'mixed', ledges });
  assert.equal(sim.stats().cursorActive, true);
  assert.ok(sim.stats().rain > 0 && sim.stats().snow > 0);
  assert.deepEqual(json(other.stats()), start);
  sim.draw(ctx, 800, 480, step, { ...idle, kind: 'mixed', ledges });
  assert.ok(ctx.calls.length);
  ctx.assertRestored();
  const snapshot = sim.stats();
  snapshot.floor.profile[0] = 500;
  snapshot.hits.rain.floor = -1;
  snapshot.limits.rain = 0;
  assert.notEqual(sim.stats().floor.profile[0], 500);
  assert.ok(sim.stats().hits.rain.floor >= 0 && sim.stats().limits.rain > 0);
  sim.pointer(10, 10);
  sim.reset();
  assert.deepEqual(json(sim.stats()), start);
  play(sim, canvas(), 0.25, idle);
  assert.equal(sim.stats().cursorActive, false);
});

test('swept rain reaches ledges/floor and makes tapered streaks, lifted spray and small flattened rings', () => {
  const sim = fresh(991), ctx = canvas(true);
  const env = { ...idle, kind: 'rain', intensity: 0.3, ledges };
  const frames = [];
  for (let i = 0; i < 55; i++) {
    ctx.calls.length = 0;
    sim.draw(ctx, 800, 480, 0.05, env);
    frames.push(ctx.calls.slice());
  }
  const { hits, snow, rain, floor } = sim.stats();
  assert.ok(rain > 20 && snow === 0);
  assert.ok(hits.rain.ledge > 15 && hits.rain.floor > 15);
  assert.ok(floor.rainHits === hits.rain.floor && floor.max === 0);
  const calls = frames.flat(), streak = calls.find(op => op.segments.some(([name]) => name === 'quadraticCurveTo'));
  assert.ok(streak && streak.segments.filter(([name]) => name === 'quadraticCurveTo').length === 2);
  const rings = calls.flatMap(op => op.segments.filter(([name]) => name === 'ellipse'));
  assert.ok(rings.some(([, , y]) => y > 475), 'floor ripple appears in view');
  assert.ok(rings.every(([, , y, r, yr]) => r <= 17 && yr / r < 0.3 && y + yr < 480));
  assert.ok(calls.some(op => op.style === '#e2f6ff' && op.segments.some(([name, , y]) => name === 'arc' && y > 447 && y < 476)), 'some spray rises above the floor');
});

test('low-intensity held cursor receives repeated rain impacts, even just below a wide ledge', () => {
  for (const [x, y] of [[412, 286], [412, 186], [0, 6], [799, 475]]) {
    const sim = fresh(22), ctx = canvas();
    const env = { ...idle, kind: 'rain', intensity: 0.3, wind: -40, ledges: [{ id: 'roof', x: 0, y: 170, width: 800 }] };
    sim.pointer(x, y);
    let count = 0, last = 0, worstGap = 0, visible = false;
    for (let i = 1; i <= 96; i++) {
      sim.draw(ctx, 800, 480, step, env);
      const now = sim.stats();
      if (now.hits.rain.cursor > count) {
        worstGap = Math.max(worstGap, (i - last) * step);
        last = i;
        count = now.hits.rain.cursor;
        visible ||= now.spray > 0 && now.ripples > 0;
      }
    }
    assert.ok(count >= 6 && worstGap < 0.86 && visible, `${x},${y}: ${count}, max gap ${worstGap.toFixed(3)}`);
    sim.leave();
    assert.equal(sim.stats().cursorActive, false);
    assert.equal(play(sim, ctx, 1.5, env).hits.rain.cursor, count);
  }
});

test('cursor splashes start on the arrow slope, never in the air above or to the left', () => {
  const sim=fresh(59), ctx=canvas(true), x=244, y=110;
  sim.pointer(x,y);
  let contacts=0;
  for(let i=0;i<120;i++) {
    ctx.calls.length=0;
    sim.draw(ctx,800,480,step,{...idle,kind:'rain',wind:28});
    for (const op of ctx.calls) {
      const [method,cx,cy,r,,angle]=op.segments[0]??[];
      if (method!=='ellipse'||angle===0) continue;
      assert.ok(cx>=x && cx<=x+10 && Math.abs(cy-y-(cx-x))<1e-6 && r<6);
      assert.equal(angle,Math.PI/4);contacts++;
    }
  }
  assert.ok(contacts>5);
});

test('the accumulated cap overlaps the sloping edge from the tip to the right shoulder',()=>{
  const sim=fresh(), x=244, y=110, env={...idle,kind:'snow'};
  sim.pointer(x,y);
  for (const duration of [1,4]) {
    play(sim,canvas(),duration,env);
    const ctx=canvas(true);sim.draw(ctx,800,480,0,env);
    const cap=ctx.calls.find(c=>c.action==='fill'&&c.segments.filter(s=>s[0]==='lineTo').length===20);
    assert.ok(cap);const path=cap.segments;
    assert.deepEqual(path[0],['moveTo',x,y+0.65]);
    assert.deepEqual(path.at(-2).slice(-2),[x+10,y+10+0.65]);
    assert.ok(path.filter(s=>s[0]==='lineTo').every(([,a,b])=>b-y<a-x));
  }
});

test('snow builds early on both ledges and floor; still-cursor cap grows and sheds', () => {
  const sim = fresh(), ctx = canvas();
  const env = { ...idle, kind: 'snow', intensity: 0.3, wind: 22, ledges };
  sim.pointer(260, 207);
  const early = play(sim, ctx, 1, env);
  assert.ok(early.cursorSnow > 0 && early.cursorSnow < 2.5, `early cap ${early.cursorSnow}`);
  assert.ok(early.floor.max > 1 && early.ledges.every(b => b.snowHits > 0));
  const built = play(sim, ctx, 3.25, env);
  assert.ok(built.cursorSnow >= 8 && built.cursorSnow <= 9, `4.25s cap ${built.cursorSnow}`);
  assert.ok(built.floor.mean > 2 && built.ledges.every(b => b.mean > 2));
  assert.ok(built.floor.max > built.floor.mean * 1.3 && built.ledges.some(b => b.max > b.mean * 1.3), 'banks remain mounded');
  assert.ok(built.floor.max <= 22 && built.ledges.every(b => b.max <= 10));
  assert.ok(built.hits.snow.cursor >= 10);
  sim.pointer(490, 210);
  const moved = play(sim, ctx, step, env);
  assert.equal(moved.cursorSnow, 0);
  assert.ok(moved.shedSnow >= 8 && moved.spray > 0);
  assert.equal(moved.cursorStillSeconds, 0);
  const regrown = play(sim, ctx, 1, env);
  assert.ok(regrown.cursorSnow > 0);
  sim.leave();
  assert.equal(sim.stats().cursorSnow, 0);
  assert.equal(sim.stats().cursorActive, false);
});

test('same-ID resize resamples the banks; distinct or removed IDs never inherit snow', () => {
  const sim = fresh(14), ctx = canvas();
  const env = { ...idle, kind: 'snow', ledges };
  const before = play(sim, ctx, 7, env);
  assert.ok(before.floor.mean > 3 && before.ledges.every(b => b.mean > 3));
  const movedTop = { id: 'top', x: 160, y: 115, width: 780 };
  sim.draw(ctx, 1600, 660, 0, { ...env, ledges: [movedTop, { ...ledges[1], id: 'replacement' }] });
  const after = sim.stats();
  assert.deepEqual(Array.from(after.ledges, b => b.id), ['top', 'replacement']);
  assert.equal(after.floor.y, 659);
  assert.equal(after.floor.width, 1600);
  assert.equal(after.ledges[0].x, movedTop.x);
  assert.equal(after.ledges[0].y, movedTop.y);
  assert.equal(after.ledges[0].width, movedTop.width);
  assert.equal(after.ledges[0].snowHits, before.ledges[0].snowHits);
  for (const u of [0, 0.18, 0.45, 0.5, 0.71, 1]) {
    assert.ok(Math.abs(bankAt(before.floor, u) - bankAt(after.floor, u)) < 0.5);
    assert.ok(Math.abs(bankAt(before.ledges[0], u) - bankAt(after.ledges[0], u)) < 0.5);
  }
  assert.ok(after.ledges[1].profile.every(v => v === 0));
  assert.deepEqual(json(after.hits), json(before.hits), 'zero dt changes geometry only');
  sim.draw(ctx, 1600, 660, 0, { ...env, ledges: [] });
  sim.draw(ctx, 1600, 660, 0, env);
  assert.ok(sim.stats().ledges.every(b => b.max === 0));
});

test('two far-apart pointer samples brush across the whole path, but re-entry never connects strokes', () => {
  const sim = fresh(200), untouched = fresh(200), ctx = canvas();
  const env = { ...idle, kind: 'snow', intensity: 0.85 };
  for (const s of [sim, untouched]) play(s, ctx, 8, env);
  const before = sim.stats().floor;
  const y = before.y - before.mean;
  sim.pointer(112, y);
  untouched.pointer(112, y);
  play(sim, ctx, step, env);
  play(untouched, ctx, step, env);
  sim.pointer(680, y);
  untouched.leave();
  untouched.pointer(680, y);
  const brushed = play(sim, ctx, step, env), control = play(untouched, ctx, step, env);
  assert.ok(brushed.brushedSnow > 800 && brushed.spray > 0);
  assert.equal(control.brushedSnow, 0);
  for (const u of [0.22, 0.32, 0.42, 0.52, 0.62, 0.72, 0.8]) {
    assert.ok(bankAt(control.floor, u) - bankAt(brushed.floor, u) > 1.7, `gap at ${u}`);
  }
  assert.ok(Math.abs(bankAt(control.floor, 0.04) - bankAt(brushed.floor, 0.04)) < 0.5, 'outside stroke is not erased');
});

test('mixed mode shares surfaces; rain melts snow and none clears visible residues', () => {
  const sim = fresh(90), ctx = canvas(true), env = { ...idle, kind: 'mixed', ledges, dark: false };
  sim.pointer(550, 280);
  play(sim, canvas(), 6, env);
  const mixed = sim.stats();
  assert.ok(mixed.rain > 0 && mixed.snow > 0 && mixed.cursorSnow > 8);
  assert.ok(mixed.hits.rain.ledge > 15 && mixed.hits.snow.ledge > 15 && mixed.floor.mean > 2);
  sim.draw(ctx, 800, 480, step, env);
  assert.ok(ctx.calls.some(op => op.style === '#527496' && op.segments.some(([method]) => method === 'arc')), 'light underpaint');
  assert.ok(ctx.calls.some(op => op.action === 'stroke' && op.segments.filter(([method]) => method === 'lineTo').length === 18), 'six arms with two twigs each');
  assert.ok(ctx.calls.some(op => typeof op.style === 'object' && op.style.stops.length === 3), 'bank/cap gradient');
  const rainOnly = play(sim, canvas(), 1, { ...env, kind: 'rain' });
  assert.ok(rainOnly.snow === 0 && rainOnly.cursorSnow < mixed.cursorSnow && rainOnly.floor.mean < mixed.floor.mean);
  const empty = play(sim, canvas(), 6, { ...env, kind: 'none' });
  assert.deepEqual([empty.rain, empty.snow, empty.spray, empty.ripples, empty.cursorSnow, empty.floor.max], [0, 0, 0, 0, 0, 0]);
  assert.ok(empty.ledges.every(b => b.max === 0));
  ctx.calls.length = 0;
  sim.draw(ctx, 800, 480, step, { ...env, kind: 'none' });
  assert.equal(ctx.calls.length, 0);
  ctx.assertRestored();
});

test('wind reverses rain lean; dark/light and strength change the paint without changing physics', () => {
  const profile = (wind, dark, strength) => {
    const sim = fresh(91), ctx = canvas(true);
    play(sim, canvas(), 0.75, { ...idle, kind: 'rain', wind, dark, strength });
    sim.draw(ctx, 800, 480, 0, { ...idle, kind: 'rain', wind, dark, strength });
    return { stats: json(sim.stats()), trails: ctx.calls.filter(op => op.segments.some(([name]) => name === 'quadraticCurveTo')) };
  };
  const plus = profile(40, true, 1), minus = profile(-40, true, 1), light = profile(40, false, 1), weak = profile(40, true, 0.5);
  function slope({ trails }) {
    return trails.reduce((sum, { segments }) => sum + segments[2][1] - segments[0][1], 0) / trails.length;
  }
  assert.ok(plus.trails.length > 20 && slope(plus) > 0.5 && slope(minus) < -0.5);
  assert.deepEqual(plus.stats, light.stats);
  assert.deepEqual(plus.stats, weak.stats);
  assert.notEqual(plus.trails[0].style, light.trails[0].style);
  assert.ok(Math.abs(weak.trails[0].alpha * 2 - plus.trails[0].alpha) < 1e-9);
});

test('ambient streak opacity is lower across the reading area', () => {
  const sim = fresh(771), ctx = canvas(true);
  const env = { ...idle, kind: 'rain', intensity: 1 };
  const center = [], margins = [];
  for (let i = 0; i < 22; i++) {
    ctx.calls.length = 0;
    sim.draw(ctx, 800, 480, step, env);
    for (const op of ctx.calls) {
      const part = op.segments.find(([name]) => name === 'lineTo');
      if (op.style !== '#9cd6ff' || !part) continue;
      const [, x, y] = part;
      if (y < 150 || y > 350) continue;
      if (x > 265 && x < 535) center.push(op.alpha);
      if (x < 50 || x > 750) margins.push(op.alpha);
    }
  }
  const mean = values => values.reduce((a, b) => a + b, 0) / values.length;
  assert.ok(center.length > 25 && margins.length > 25);
  assert.ok(mean(center) < mean(margins) * 0.67);
});

test('large bounds, churn and long runs respect row, particle and effect limits', () => {
  const sim = fresh(654), ctx = canvas();
  const many = Array.from({ length: 40 }, (_, n) => ({ id: `ledge${n}`, x: n * 30, y: 35 + n * 85, width: 3000 }));
  let latest;
  for (let i = 0; i < 420; i++) {
    const width = i % 18 ? 4096 : 3200;
    const height = i % 60 ? 2160 : 1440;
    sim.pointer(50 + i % 5 * 950, 620 + i % 3 * 200);
    const env = { ...idle, kind: 'mixed', intensity: 1, wind: i % 2 ? 40 : -40, ledges: i % 53 ? many : [...many].reverse() };
    sim.draw(ctx, width, height, 0.05, env);
    latest = sim.stats();
    for (const kind of ['rain', 'snow', 'spray', 'ripples']) assert.ok(latest[kind] <= latest.limits[kind]);
    assert.ok(latest.ledges.length <= latest.limits.ledges);
    assert.ok(latest.floor.profile.length <= 256 && latest.floor.max <= 22);
    assert.ok(latest.ledges.every(b => b.profile.length <= 96 && b.max <= 10));
    assert.ok(latest.floor.profile.every(v => v >= 0 && Number.isFinite(v)));
  }
  assert.ok(latest.hits.rain.floor + latest.hits.rain.ledge > 200);
  assert.ok(latest.hits.snow.floor + latest.hits.snow.ledge > 300);
  ctx.assertRestored();
});
