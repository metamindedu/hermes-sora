import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const script = new vm.Script(readFileSync(new URL('./precip.js', import.meta.url), 'utf8'));
const ledge = { id: 'composer', x: 48, width: 144, y: 104 };
const width = 240, height = 300;
const noop = () => {};

// Constant draws concentrate real snowfall into one small patch. Turn off
// incoming flakes before brushing: no cursor arrivals, no unrelated floor hits.
function scene(onFloor = false) {
  const sandbox = { Math: Object.assign(Object.create(Math), { random: () => 0.35 }) };
  script.runInNewContext(sandbox);
  const sim = sandbox.createPrecip(), dots = [];
  const ctx = {
    globalAlpha: 1, save: noop, restore: noop, setLineDash: noop, beginPath: noop,
    moveTo: noop, lineTo: noop, quadraticCurveTo: noop, closePath: noop, fill: noop, stroke: noop,
    createLinearGradient: () => ({ addColorStop: noop }), arc(x, y) { dots.push({ x, y }); }
  };
  const ledges = onFloor ? [] : [ledge];
  function frame(dt = 0.05, kind = 'none') {
    dots.length = 0;
    ctx.globalAlpha = 1;
    sim.draw(ctx, width, height, dt, { kind, intensity: 1, ledges, dark: true });
    return sim.stats();
  }
  for (let i = 0; i < 50; i++) frame(0.05, 'snow');
  const bank = () => onFloor ? sim.stats().floor : sim.stats().ledges[0];
  const before = bank();
  assert.ok(before.max > 7);
  if (!onFloor) assert.equal(sim.stats().floor.max, 0);
  // Saturation is deliberately uneven: its tallest bin can be at one end.
  // Start both directions in the middle of the occupied span, not at its maximum.
  const first = before.profile.findIndex(v => v > 0), last = before.profile.findLastIndex(v => v > 0);
  const x = before.x + (first + last) * 0.5 * spacing(before);
  const move = (offset, y = before.y) => sim.pointer(x + offset, y);
  move(0);
  frame();
  return { sim, dots, frame, bank, move, x };
}

const spacing = b => b.width / (b.profile.length - 1);
const area = b => b.profile.reduce((s, v) => s + v, 0) * spacing(b);

for (const onFloor of [false, true]) {
  for (const dir of [-1, 1]) {
    test(`${onFloor ? 'floor' : 'ledge'}: slow sweep carries a mound ${dir < 0 ? 'left' : 'right'}, then stops`, () => {
      const { sim, bank, frame, move, x } = scene(onFloor);
      const start = bank();
      for (let i = 1; i <= 6; i++) { move(i * 4 * dir); frame(); }
      const end = bank(), changes = Array.from(end.profile, (v, i) => ({
        ahead: (end.x + spacing(end) * i - x) * dir - 24, gain: v - start.profile[i]
      }));
      assert.ok(changes.some(p => p.ahead < 0 && p.gain < -2), 'cut along the path');
      assert.ok(changes.some(p => p.ahead > 0 && p.ahead < 32 && p.gain > 1),
        `missing mound from ${x} to ${x + 24 * dir}: ${JSON.stringify(changes.filter(p => p.gain !== 0))}`);
      assert.ok(changes.every(p => p.gain <= 0 || (p.ahead > 0 && p.ahead < 32)), 'no rear or distant copy');
      assert.ok(area(end) < area(start) && sim.stats().brushedSnow > 0);
      const cut = sim.stats().brushedSnow;
      for (let i = 0; i < 5; i++) { move(24 * dir); frame(); }
      assert.equal(sim.stats().brushedSnow, cut);
      assert.ok(bank().profile.every((v, i) => v <= end.profile[i]), 'no idle plowing');
    });
  }
}

test('same path in less time clears more, lifts more spray and retains less area', () => {
  const sweep = dt => {
    const { bank, frame, move, sim } = scene();
    for (let i = 1; i <= 5; i++) { move(i * 4); frame(dt); }
    return { ...sim.stats(), remaining: area(bank()) };
  };
  const slow = sweep(0.05), fast = sweep(0.005);
  assert.ok(fast.brushedSnow > slow.brushedSnow * 1.2, `${fast.brushedSnow} vs ${slow.brushedSnow}`);
  assert.ok(fast.spray > slow.spray && fast.remaining < slow.remaining);
});

test('queued samples share the frame interval; zero-dt paints consume neither input nor snow', () => {
  function sweep(count) {
    const { sim, frame, move, bank } = scene();
    for (let i = 0; i < 4; i++) {
      const before = sim.stats();
      for (let j = 1; j <= count; j++) move(4 * (i + j / count));
      assert.deepEqual(frame(0), before);
      frame();
    }
    return { cut: sim.stats().brushedSnow, bank: bank() };
  }
  const sparse = sweep(1), dense = sweep(8);
  assert.ok(Math.abs(sparse.cut - dense.cut) < 0.01);
  assert.ok(sparse.bank.profile.every((v, i) => Math.abs(v - dense.bank.profile[i]) < 0.1));
});

test('accelerating across a bare stretch scatters the load instead of copying it ahead', () => {
  function run(dt) {
    const { move, frame, bank, x } = scene(true);
    // Keep the weather on here to exclude time-dependent melt. The controlled
    // stream lands behind us, never on the bare section ahead of the brush.
    for (let i = 1; i <= 8; i++) { move(i * 6); frame(0.05, 'snow'); }
    const before = bank();
    const ahead = b => b.profile.reduce((s, v, i) => s + (spacing(b) * i > x + 48 ? v : 0), 0);
    assert.ok(ahead(before) > 1);
    assert.ok(before.profile.every((v, i) => spacing(before) * i <= x + 80 || v === 0));
    let state;
    for (let i = 1; i <= 4; i++) { move(48 + i * 10); state = frame(dt, 'snow'); }
    return { ahead: ahead(state.floor), spray: state.spray };
  }
  const slow = run(0.05), fast = run(0.005);
  assert.ok(fast.spray > slow.spray && fast.ahead < slow.ahead, JSON.stringify({ slow, fast }));
});

test('a vertical pass cuts snow without projecting it sideways or spilling over a lip', () => {
  const { sim, move, frame, bank } = scene();
  sim.leave();
  const start = bank();
  move(0, ledge.y - 40); move(0, ledge.y + 40);
  assert.ok(frame().brushedSnow > 0);
  assert.ok(bank().profile.every((v, i) => v <= start.profile[i]));
  for (let i = 0; i < 20; i++) frame();
  assert.equal(sim.stats().floor.snowHits, 0);
});

for (const dir of [-1, 1]) {
  test(`carried snow falls past the ${dir < 0 ? 'left' : 'right'} lip before settling on the floor`, () => {
    const { sim, frame, move, dots, x, bank } = scene();
    const edge = ledge.x + (dir > 0 ? ledge.width : 0);
    const initial = area(bank());
    for (let d = 8; d <= Math.abs(edge - x) + 8; d += 8) {
      move(d * dir);
      const s = frame(0.04);
      assert.equal(s.floor.max, 0, 'no instant transfer');
      assert.equal(s.hits.snow.floor, 0);
    }
    sim.leave(); // The released load must finish falling without an active pointer.
    let midway = false, landed;
    for (let i = 0; i < 30; i++) {
      const s = frame();
      if (s.floor.max > 0) { landed = s; break; }
      midway ||= dots.some(p => (p.x - edge) * dir > 8 && p.y > ledge.y + 40 && p.y < height - 40);
    }
    assert.ok(midway && landed, 'visible downward flight followed by a real deposit');
    assert.equal(landed.hits.snow.floor, landed.floor.snowHits);
    assert.ok(landed.floor.snowHits > 0);
    assert.ok(landed.floor.profile.some((v, i) => v > 0 && (i * spacing(landed.floor) - edge) * dir > 0));
    assert.ok(area(bank()) + area(landed.floor) < initial);
    for (let i = 0; i < 110; i++) frame();
    assert.equal(sim.stats().floor.max, 0);
    assert.equal(sim.stats().spray, 0);
  });
}

test('leave cancels queued strokes, re-entry never transports a previous ridge, reset clears flight', () => {
  const { sim, frame, move, bank } = scene();
  move(6); frame();
  const cut = sim.stats().brushedSnow;
  move(120); sim.leave(); move(120);
  assert.equal(frame().brushedSnow, cut);
  for (let i = 0; i < 20; i++) frame();
  assert.equal(sim.stats().floor.snowHits, 0);
  assert.ok(bank().max > 0);
  move(-120);
  assert.ok(frame().spray > 0);
  sim.reset();
  for (let i = 0; i < 25; i++) frame();
  const state = sim.stats();
  assert.deepEqual([state.brushedSnow, state.spray, state.floor.max, state.floor.snowHits], [0, 0, 0, 0]);
});

test('dense reversals, edge spills and fresh snow share the original bounded pools', () => {
  const { move, frame } = scene();
  for (let i = 0; i < 80; i++) {
    for (let j = 0; j < 64; j++) move(j % 2 ? 108 : -76);
    const s = frame(0.04, 'snow');
    assert.ok(s.brushedSnow > 0 && s.spray <= 88 && s.snow <= 320);
    assert.ok(s.floor.profile.every(v => v >= 0 && v <= 22));
    assert.ok(s.ledges[0].profile.every(v => v >= 0 && v <= 10));
  }
});
