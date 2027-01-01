/** Standalone precipitation; the host clears and scales ctx to CSS pixels first.
 * draw(ctx, w, h, dt, { kind, intensity, wind, dark, ledges, strength })
 * kind: rain | snow | mixed | none; dt: seconds [0, .05]; intensity: [.3, 1];
 * wind: signed CSS px/s [-40, 40]; dark: boolean; strength: opacity [.5, 1.3];
 * ledges: { id: string, x: number, y: number, width: number }[] in CSS pixels.
 * No clearing or transform changes. Canvas state is restored; the path is scratch.
 * pointer(x, y) queues CSS-pixel samples for the next positive-dt draw; leave()
 * ends that stroke and releases the cap immediately. reset() clears all state.
 * stats() copies live particle/effect counts, reset-scoped impact totals, cursor
 * state, and each bank's left-to-right height samples (px, before edge feather).
 * brushedSnow totals removed profile area (px²); shedSnow totals cap height (px).
 */
function createPrecip() {
  const limits = { rain: 160, snow: 320, spray: 88, ripples: 28, ledges: 16, samples: 32 };
  const TAU = Math.PI * 2;
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => lerp(a, b, Math.random());
  const finite = Number.isFinite;
  const snow = [], rain = [], spray = [], ripples = [], samples = [];
  const banks = new Map(), visible = [];
  const hitTotals = () => ({ cursor: 0, ledge: 0, floor: 0 });
  const hits = { rain: hitTotals(), snow: hitTotals() };
  const palettes = {
    dark: {
      trail: '#9cd6ff', tip: '#e2f8ff', shadow: '#7dafdf', ice: '#e2f6ff', ripple: '#c1e8ff',
      bank: ['#ffffff', 'rgba(249,252,255,.97)', 'rgba(224,235,247,.83)'],
      rim: '#ffffff'
    },
    light: {
      trail: '#557da5', tip: '#7fa5c5', shadow: '#527496', ice: '#e5f4fc', ripple: '#567e9d',
      bank: ['#ffffff', 'rgba(252,253,255,.99)', 'rgba(199,217,234,.89)'],
      rim: '#97b1c8'
    }
  };
  const arms = Array.from({ length: 6 }, (_, i) => [Math.cos(i * TAU / 6), Math.sin(i * TAU / 6)]);
  const p = { active: false, x: 0, y: 0, ox: 0, oy: 0, ax: 0, ay: 0, still: 0, cap: 0 };
  let floor = null, lastPoint = null, frame = 0, w = 0, h = 0, clock = 0;
  let rainBudget = 0, snowBudget = 0, raining = false, snowing = false;
  let nextRain = 0, nextSnow = 0, nextSpray = 0, nextCursorSpray = 0;
  let brushedSnow = 0, shedSnow = 0, powderBudget = 0, powderSlots = 0;

  function reset() {
    for (const list of [snow, rain, spray, ripples, visible, samples]) list.length = 0;
    banks.clear();
    Object.assign(p, { active: false, x: 0, y: 0, ox: 0, oy: 0, ax: 0, ay: 0, still: 0, cap: 0 });
    Object.assign(hits.rain, hitTotals());
    Object.assign(hits.snow, hitTotals());
    floor = lastPoint = null;
    frame = w = h = clock = rainBudget = snowBudget = nextRain = nextSnow = nextSpray = nextCursorSpray = 0;
    brushedSnow = shedSnow = powderBudget = powderSlots = 0;
    raining = snowing = false;
  }

  function pointer(x, y) {
    if (!finite(x) || !finite(y)) return;
    const last = samples[samples.length - 1];
    if (last && last.x === x && last.y === y) return;
    if (!last && lastPoint && lastPoint.x === x && lastPoint.y === y) return;
    samples[Math.min(samples.length, limits.samples - 1)] = { x, y };
  }

  function leave() {
    shed(p.cap, 0);
    p.active = false;
    p.still = 0;
    lastPoint = null;
    samples.length = 0;
    powderBudget = 0;
    nextRain = nextSnow = nextCursorSpray = clock;
    // A pending arrival must not home onto a different hover after re-entry.
    for (const a of rain) a.aim = false;
    for (const a of snow) a.aim = false;
  }

  function peakAt(profile, u) {
    const i = clamp(u, 0, 1) * (profile.length - 1), j = Math.floor(i);
    return lerp(profile[j], profile[Math.min(j + 1, profile.length - 1)], i - j);
  }

  function reshape(bank, x, y, width, isFloor) {
    const n = clamp(Math.ceil(width / (isFloor ? 8 : 6)) + 1, isFloor ? 2 : 5, isFloor ? 256 : 96);
    if (!bank) bank = { profile: new Float32Array(n), top: 0, snowHits: 0, rainHits: 0 };
    if (bank.x !== x || bank.y !== y || bank.width !== width) bank.ridge = null;
    if (bank.profile.length !== n) {
      const profile = new Float32Array(n);
      for (let i = 0; i < n; i++) profile[i] = peakAt(bank.profile, i / (n - 1));
      bank.profile = profile;
      bank.top = Math.max(...profile);
    }
    bank.x = x;
    bank.y = y;
    bank.width = width;
    bank.step = width / (n - 1);
    bank.isFloor = isFloor;
    bank.limit = isFloor ? 22 : 10;
    return bank;
  }

  function layout(width, height, ledges) {
    w = width;
    h = height;
    frame++;
    floor = reshape(floor, 0, h - 1, w, true);
    visible.length = 0;
    for (let i = 0, added = 0; i < Math.min(ledges.length, 128) && added < limits.ledges; i++) {
      const ledge = ledges[i];
      if (!ledge || typeof ledge.id !== 'string' || !finite(ledge.x) || !finite(ledge.y) ||
          !finite(ledge.width) || ledge.width < 1 || !finite(ledge.x + ledge.width)) continue;
      const prior = banks.get(ledge.id);
      if (prior && prior.frame === frame) continue;
      const bank = reshape(prior, ledge.x, ledge.y, ledge.width, false);
      bank.id = ledge.id;
      bank.frame = frame;
      banks.set(ledge.id, bank);
      added++;
      if (bank.x < w && bank.x + bank.width > 0 && bank.y >= 0 && bank.y < floor.y) visible.push(bank);
    }
    for (const [id, bank] of banks) if (bank.frame !== frame) banks.delete(id);
    // Logically the floor exists independently, even if a ledge is the same width or id.
    visible.push(floor);
  }

  function edgeFade(bank, x) {
    return bank.isFloor ? 1 : clamp(Math.min(x - bank.x, bank.x + bank.width - x) / Math.min(10, bank.width * 0.5), 0, 1);
  }

  function surface(bank, x) {
    return bank.y - peakAt(bank.profile, (x - bank.x) / bank.width) * edgeFade(bank, x);
  }

  function melt(bank, loss) {
    const a = bank.profile;
    let top = 0;
    for (let i = 0; i < a.length; i++) {
      a[i] = Math.max(0, a[i] - loss);
      top = Math.max(top, a[i]);
    }
    bank.top = top;
  }

  function deposit(bank, x, depth) {
    const { profile, step } = bank;
    const at = (x - bank.x) / step;
    const radius = (bank.isFloor ? 20 : 15) + 7 * depth;
    const reach = Math.max(1.03, radius / step);
    for (let i = Math.max(0, Math.ceil(at - reach)); i <= Math.min(profile.length - 1, Math.floor(at + reach)); i++) {
      const t = 1 - Math.abs(i - at) / reach;
      const packing = 0.91 + 0.09 * Math.sin(i * 0.71 + 0.75);
      const u = i / (profile.length - 1);
      // A low, uneven saturation ceiling keeps mature drifts from becoming bars.
      const roll = Math.sin(u * TAU * (bank.isFloor ? 4.6 : 1.8) + 0.45 * Math.sin(u * 11));
      const ceiling = bank.limit * (0.89 + 0.11 * roll);
      const fill = profile[i] + (1.1 + depth * 1.4) * t * t * (3 - 2 * t) * packing;
      profile[i] = Math.max(profile[i], Math.min(ceiling, fill));
      bank.top = Math.max(bank.top, profile[i]);
    }
  }

  function emitBead(x, y, vx, vy, life, size, flake) {
    if (spray.length < limits.spray) spray.push({ x, y, vx, vy, age: 0, life, size, flake });
  }

  function shed(amount, toward) {
    if (amount <= 0) return;
    p.cap = Math.max(0, p.cap - amount);
    shedSnow += amount;
    if (amount < 0.18) return;
    for (let i = 0; i < Math.min(9, Math.ceil(amount * 1.45)); i++) {
      const u = rand(0, arrowWidth);
      emitBead(p.x + u, p.y + arrowRoof(u, p.cap + amount) + rand(-1, 1), toward + rand(-30, 30), rand(-44, -8), rand(0.35, 0.66), rand(0.8, 1.9), true);
    }
  }

  // Transfer profile area, not a fresh flake's fixed depth. A smooth envelope
  // scales with the room left under the hard ceiling; excess becomes powder.
  function mound(bank, x, radius, area, ridge) {
    const { profile, step, limit } = bank;
    const at = (x - bank.x) / step, reach = Math.max(1.05, radius / step);
    const first = Math.max(0, Math.ceil(at - reach));
    const last = Math.min(profile.length - 1, Math.floor(at + reach));
    if (ridge) { ridge.first = first; ridge.last = last; }
    const room = i => (limit - profile[i]) * (1 - ((i - at) / reach) ** 2) ** 2;
    let capacity = 0, added = 0;
    for (let i = first; i <= last; i++) capacity += room(i);
    const fill = capacity > 0 ? Math.min(1, area / (capacity * step)) : 0;
    for (let i = first; i <= last; i++) {
      const before = profile[i];
      profile[i] += fill * room(i);
      const gain = profile[i] - before;
      if (ridge) ridge.gains[i] = gain;
      added += gain;
      bank.top = Math.max(bank.top, profile[i]);
    }
    return added * step;
  }

  // Spill just outside the editor mask. These grains share the existing effect
  // pool and clock, but carry a finite area all the way down to the floor.
  function spill(bank, edge, dir, area, fast) {
    const x = clamp(edge + dir * 10, 0, w);
    // Combine sub-pixel samples at this lip before consuming another slot.
    if (bank.spillFrame !== frame) {
      bank.spillFrame = frame;
      bank.drops = 0;
      bank.lastDrop = null;
    }
    let left = area;
    while (left > 0) {
      let drop = bank.lastDrop;
      if (!drop || drop.x !== x || drop.area >= 32) {
        if (bank.drops >= 8 || spray.length >= limits.spray) break;
        drop = { x, y: bank.y, area: 0, age: 0, life: 5, flake: true,
          vx: dir * (rand(9, 32) + fast * 18), vy: rand(18, 56) };
        spray.push(drop);
        bank.lastDrop = drop;
        bank.drops++;
      }
      const load = Math.min(left, 32 - drop.area);
      drop.area += load;
      drop.size = 0.85 + Math.sqrt(drop.area) * 0.32;
      left -= load;
    }
    return area - left;
  }

  // Integrate a soft footprint along the segment. A full pass has the same
  // pressure whether delivered as one long segment or many short samples.
  function pressure(t) {
    const u = clamp((t + 1) * 0.5, 0, 1);
    return u * u * (3 - 2 * u);
  }

  function brush(bank, from, to, distance, fast) {
    if (bank.top <= 0 || Math.max(from.y, to.y) < bank.y - bank.top - 13 || Math.min(from.y, to.y) > bank.y + 13) return;
    const a = bank.profile, sx = 20, sy = 12;
    const dx = (to.x - from.x) / sx, dy = (to.y - from.y) / sy;
    const length = Math.hypot(dx, dy);
    const dir = Math.sign(dx), edge = bank.x + (dir > 0 ? bank.width : 0);
    const gap = (edge - to.x) * dir;
    const pushing = Math.abs(to.x - from.x) >= Math.abs(to.y - from.y) &&
      to.y >= bank.y - bank.top - sy && to.y <= bank.y + sy;
    // The moving ridge is already visible in the profile. Lift only our own
    // last contribution on a continuing stroke; turns, pauses and leave settle it.
    let carried = 0;
    const ridge = bank.ridge;
    if (pushing && ridge?.point === from && ridge.dir === dir && clock <= ridge.until) {
      for (let i = ridge.first; i <= ridge.last; i++) {
        const before = a[i];
        a[i] = Math.max(0, before - ridge.gains[i]);
        carried += before - a[i];
      }
      carried *= bank.step;
    }
    const first = Math.max(0, Math.floor((Math.min(from.x, to.x) - sx - bank.x) / bank.step));
    const last = Math.min(a.length - 1, Math.ceil((Math.max(from.x, to.x) + sx - bank.x) / bank.step));
    let removed = 0, sumX = 0, sumY = 0;
    const force = 5 + 11 * fast;
    for (let i = first; i <= last; i++) {
      if (a[i] <= 0) continue;
      const x = bank.x + i * bank.step, y = bank.y - a[i] * edgeFade(bank, x);
      const rx = (x - from.x) / sx;
      const contact = pushing ? clamp(lerp(from.y, to.y, clamp(rx / dx, 0, 1)), y, bank.y) : y;
      const ry = (contact - from.y) / sy;
      const along = (rx * dx + ry * dy) / length;
      const proximity = 1 - Math.abs(rx * dy - ry * dx) / length;
      if (proximity <= 0 || along <= -1 || along >= length + 1) continue;
      const before = a[i];
      a[i] = Math.max(0, before - force * proximity ** 2 * (pressure(along) - pressure(along - length)));
      const cut = before - a[i];
      removed += cut;
      sumX += x * cut;
      sumY += y * cut;
    }
    if (removed <= 0 && carried <= 0) return;
    const area = removed * bank.step;
    brushedSnow += area;
    melt(bank, 0); // Refresh the largest height used for collision broad-phase.
    let saved = 0;
    if (pushing) {
      // Accelerating an existing mound also scatters it, even over a bare
      // stretch. Distance-based decay is independent of event subdivision.
      const load = carried * Math.exp(-distance * fast / 45) + area * (0.94 - 0.8 * fast);
      if (!bank.isFloor && gap <= 12 && edge >= 0 && edge <= w) {
        saved = spill(bank, edge, dir, load, fast);
      } else if (gap > 0) {
        const next = bank.ridge ??= { gains: new Float32Array(a.length) };
        next.point = to;
        next.dir = dir;
        next.until = clock + 0.12;
        const lead = Math.max(16, bank.step * 1.5);
        saved = mound(bank, to.x + dir * lead, lead, load, next);
      }
    }
    // Charge by lost area, never per event. Leave space for lip falls, cursor
    // shedding and rain even during a rapid back-and-forth sweep.
    powderBudget += Math.max(0, area + carried - saved) * (0.015 + 0.055 * fast);
    const count = Math.min(Math.floor(powderBudget), powderSlots, Math.max(0, 56 - spray.length));
    powderSlots -= count;
    powderBudget %= 1;
    for (let i = 0; i < count; i++) {
      const x = (removed ? sumX / removed : to.x) + rand(-1, 1) * Math.min(38, distance * 0.28);
      emitBead(clamp(x, bank.x, bank.x + bank.width), removed ? sumY / removed : bank.y,
        dir * (10 + 65 * fast) + rand(-25, 25), rand(-56, -12) - 38 * fast, rand(0.28, 0.56), rand(0.65, 1.6), true);
    }
  }

  function trackPointer(dt) {
    p.ox = p.x;
    p.oy = p.y;
    // All samples share one draw interval. Include reversals and the segment
    // from the previous frame, but never bridge a leave or an initial arrival.
    let path = 0, previous = lastPoint;
    for (const at of samples) {
      // Bound the math, not the cursor footprint at the edge of the viewport.
      at.x = clamp(at.x, -w - 40, w * 2 + 40);
      at.y = clamp(at.y, -h - 40, h * 2 + 40);
      if (previous) path += Math.hypot(at.x - previous.x, at.y - previous.y);
      previous = at;
    }
    const fast = clamp((path / dt - 60) / 620, 0, 1);
    powderSlots = 16;
    let moved = false;
    for (const at of samples) {
      if (!lastPoint) {
        p.ox = p.ax = at.x;
        p.oy = p.ay = at.y;
        p.still = 0;
      } else {
        const dx = at.x - lastPoint.x, dy = at.y - lastPoint.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0.001) for (const bank of visible) brush(bank, lastPoint, at, distance, fast);
        if (distance >= 2.5 || Math.hypot(at.x - p.ax, at.y - p.ay) >= 3.5) {
          shed(Math.min(p.cap, 0.9 + Math.max(distance, Math.hypot(at.x - p.ax, at.y - p.ay)) * 0.28), clamp(dx * 5, -48, 48));
          p.ax = at.x;
          p.ay = at.y;
          p.still = 0;
          moved = true;
        }
      }
      p.active = at.x >= 0 && at.x <= w && at.y >= 0 && at.y <= h;
      p.x = at.x;
      p.y = at.y;
      lastPoint = at;
    }
    samples.length = 0;
    if (p.active && (p.x < 0 || p.x > w || p.y < 0 || p.y > h)) leave();
    if (p.active && !moved) p.still = Math.min(60, p.still + dt);
    if (!p.active && p.cap > 0) shed(p.cap, 0);
  }

  function newParticle(isSnow, x, y, aim, wind) {
    const depth = Math.random();
    const fall = isSnow ? rand(66, 104) + depth * 66 : rand(420, 600) + depth * 220;
    return {
      x, y, aim, depth, fall, age: 0, faded: 1,
      vx: wind * (isSnow ? 0.45 + 0.55 * depth : 1) + rand(-9, 9),
      phase: rand(0, TAU), wobble: rand(0.85, 2.5),
      size: isSnow ? 0.65 + 1.7 * depth * depth : rand(10, 17) + 10 * depth,
      crystal: isSnow && depth > 0.55 && Math.random() < 0.15
    };
  }

  function emitAir(list, isSnow, count, wind, seed) {
    // Near-surface flakes make accumulation responsive even far below the top
    // of a tall canvas. They fade in above the surface and still have to hit it.
    let weightedWidth = 0;
    if (isSnow) for (const bank of visible) weightedWidth += Math.min(w, bank.x + bank.width) - Math.max(0, bank.x);
    count = Math.min(count, (isSnow ? limits.snow : limits.rain) - 5 - list.length);
    for (let i = 0; i < count; i++) {
      let x = rand(-27, w + 27), y = rand(-40, -4);
      if (isSnow && Math.random() < (seed ? 0.68 : 0.43)) {
        let pick = rand(0, weightedWidth), bank = floor;
        for (const item of visible) {
          pick -= Math.min(w, item.x + item.width) - Math.max(0, item.x);
          if (pick <= 0) { bank = item; break; }
        }
        x = rand(Math.max(0, bank.x), Math.min(w, bank.x + bank.width));
        const bottom = surface(bank, x);
        y = bottom - rand(42, Math.min(210, h + 42));
        for (const obstacle of visible) {
          if (obstacle.y < bank.y && x >= obstacle.x && x <= obstacle.x + obstacle.width) {
            y = Math.max(y, Math.min(bottom - 4, surface(obstacle, x) + 3));
          }
        }
      } else if (seed || (isSnow && Math.random() < 0.53)) {
        y = rand(-15, Math.max(0, h - 15));
        // Never start on the underside of settled snow.
        for (const bank of visible) if (x >= bank.x && x <= bank.x + bank.width && y <= bank.y) y = Math.min(y, surface(bank, x) - 1);
      }
      list.push(newParticle(isSnow, x, y, false, wind));
    }
  }

  function emitAimed(list, isSnow, wind) {
    if (list.length >= (isSnow ? limits.snow : limits.rain)) return;
    const span = clamp(Math.min(w - p.x, h - 1.5 - p.y), 0, arrowWidth);
    const x = p.x + span * rand(0.09, 0.91), top = p.y + arrowRoof(x - p.x) - 0.5;
    const a = newParticle(isSnow, x, top, true, wind);
    a.aimX = x - p.x;
    a.y -= a.fall * rand(isSnow ? 0.28 : 0.17, isSnow ? 0.42 : 0.25);
    for (const bank of visible) {
      if (x >= bank.x && x <= bank.x + bank.width) {
        const roof = surface(bank, x);
        if (roof < top) a.y = Math.max(a.y, Math.min(top - 1, roof + 1));
      }
    }
    list.push(a);
  }

  function lineHit(bank, x0, y0, x1, y1) {
    if (y1 < bank.y - bank.top || y0 > bank.y) return Infinity;
    const dx = x1 - x0, dy = y1 - y0;
    const left = Math.max(0, bank.x), right = Math.min(w, bank.x + bank.width);
    let start = 0, end = 1;
    if (dx === 0) {
      if (x0 < left || x0 > right) return Infinity;
    } else {
      const a = (left - x0) / dx, b = (right - x0) / dx;
      start = Math.max(0, Math.min(a, b));
      end = Math.min(1, Math.max(a, b));
      if (start > end) return Infinity;
    }
    if (bank.top === 0) {
      const t = (bank.y - y0) / dy;
      return t >= start && t <= end ? t : Infinity;
    }
    if (y0 + dy * start > surface(bank, x0 + dx * start) || y0 + dy * end < surface(bank, x0 + dx * end)) return Infinity;
    for (let i = 0; i < 7; i++) {
      const mid = (start + end) / 2;
      if (y0 + dy * mid >= surface(bank, x0 + dx * mid)) end = mid;
      else start = mid;
    }
    return end;
  }

  // Windows arrow: clientX/Y is its sharp tip, not the centre of the icon.
  // The exposed edge runs down-right. Both paint and impact use the same roof.
  const arrowWidth = 10;
  function arrowRoof(u, cap = p.cap) {
    const t = u / arrowWidth;
    return u - cap * (0.34 + 0.70 * Math.sin(Math.PI * t) + 0.06 * t);
  }
  function cursorHit(x0, y0, x1, y1) {
    if (!p.active) return Infinity;
    const x = x0 - p.ox, y = y0 - p.oy;
    const dx = x1 - p.x - x, dy = y1 - p.y - y;
    if (Math.max(x, x + dx) < 0 || Math.min(x, x + dx) > arrowWidth) return Infinity;
    if (!p.cap) {
      if (dy <= dx) return Infinity;
      const t = (x - y) / (dy - dx), u = x + dx * t;
      return t >= 0 && t <= 1 && u >= 0 && u <= arrowWidth ? t : Infinity;
    }
    let lo = 0, hi = 1;
    if (dx !== 0) {
      const a = -x / dx, b = (arrowWidth - x) / dx;
      lo = Math.max(0, Math.min(a, b)); hi = Math.min(1, Math.max(a, b));
    }
    if (y + dy * lo > arrowRoof(x + dx * lo) || y + dy * hi < arrowRoof(x + dx * hi)) return Infinity;
    for (let i = 0; i < 10; i++) {
      const mid = (lo + hi) / 2;
      if (y + dy * mid >= arrowRoof(x + dx * mid)) hi = mid; else lo = mid;
    }
    return hi;
  }

  function splash(x, y, depth, vx, place, wind) {
    const cursor = place === 'cursor';
    if (cursor ? clock < nextCursorSpray : clock < nextSpray) return;
    if (cursor) nextCursorSpray = clock + 0.09;
    else nextSpray = clock + 0.045;
    if (ripples.length < limits.ripples) ripples.push({ x, y, cursor, age: 0, life: cursor ? rand(0.13, 0.19) : rand(0.28, 0.47), span: cursor ? 2.5 + depth * 1.8 : 6 + depth * 5 });
    const count = cursor ? 7 : 3 + Math.round(depth * 3);
    for (let i = 0; i < count; i++) {
      if (cursor) emitBead(x, y, rand(-21, 65) + vx * 0.1, rand(-76, -26), rand(0.16, 0.3), rand(0.5, 1.1), false);
      else emitBead(x, y - 0.5, rand(-56, 56) + vx * 0.23 + wind * 0.1, rand(-98, -36), rand(0.2, 0.4), rand(0.45, 1.15), false);
    }
  }

  function stepAir(list, isSnow, enabled, dt, wind) {
    const tag = isSnow ? 'snow' : 'rain';
    for (let i = list.length - 1; i >= 0; i--) {
      const a = list[i], x0 = a.x, y0 = a.y;
      a.age += dt;
      if (!enabled) { a.faded -= dt * 2.8; a.aim = false; }
      a.phase = (a.phase + a.wobble * dt) % TAU;
      const drift = Math.sin(a.phase) * (isSnow ? 18 + a.depth * 11 : 6);
      let vx = wind * (isSnow ? 0.45 + a.depth * 0.55 : 1) + drift;
      if (a.aim && p.active) vx = clamp((p.x + a.aimX - x0) * 11, -140, 140) + wind * 0.15;
      a.vx = lerp(a.vx, vx, Math.min(1, dt * (a.aim ? 17 : 5)));
      a.x += a.vx * dt;
      a.y += a.fall * dt;
      // Align the whole final segment, not just its endpoint. At the right
      // boundary as little as one pixel of the sloping edge may be visible.
      if (a.aim && p.active && a.y >= p.y - p.cap * 1.15 - a.fall * 0.055 - 2 && Math.abs(a.x - p.x - a.aimX) < 2.5) {
        a.x = p.x + a.aimX;
      }
      let hit = false;
      if (enabled && a.y >= -1 && a.x >= -40 && a.x <= w + 40) {
        let t = cursorHit(x0, y0, a.x, a.y), target = null;
        for (const bank of visible) {
          const earlier = lineHit(bank, x0, y0, a.x, a.y);
          if (earlier < t) { t = earlier; target = bank; }
        }
        if (t <= 1) {
          hit = true;
          const x = lerp(x0, a.x, t), y = lerp(y0, a.y, t);
          const place = target ? (target.isFloor ? 'floor' : 'ledge') : 'cursor';
          hits[tag][place]++;
          if (target) {
            if (isSnow) { target.snowHits++; deposit(target, x, a.depth); }
            else target.rainHits++;
          }
          if (!isSnow) splash(x, y, a.depth, a.vx, place, wind);
          else if (!target && p.still > 0) {
            p.cap = Math.max(p.cap, Math.min(9 * Math.min(1, p.still / 4), p.cap + 1.02 + 0.24 * a.depth));
          }
        }
      }
      if (hit || a.faded <= 0 || a.y > h + 26 || a.x < -90 || a.x > w + 90) {
        list[i] = list[list.length - 1];
        list.pop();
      }
    }
  }

  function stepEffects(dt, wind) {
    for (let i = spray.length - 1; i >= 0; i--) {
      const a = spray[i], g = a.area ? 520 : a.flake ? 105 : 295;
      a.age += dt;
      a.x += (a.vx + wind * 0.15) * dt;
      a.y += (a.vy + 0.5 * g * dt) * dt;
      a.vy += g * dt;
      if (a.area) {
        a.x = clamp(a.x, 0, w);
        if (a.y >= surface(floor, a.x)) {
          mound(floor, a.x, 18, a.area);
          floor.snowHits++;
          hits.snow.floor++;
          a.life = 0;
        }
      }
      if (a.age >= a.life || a.y > h + 4) { spray[i] = spray[spray.length - 1]; spray.pop(); }
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      const a = ripples[i];
      a.age += dt;
      if (a.age >= a.life) { ripples[i] = ripples[ripples.length - 1]; ripples.pop(); }
    }
  }

  function update(dt, kind, intensity, wind) {
    const hasRain = kind === 'rain' || kind === 'mixed';
    const hasSnow = kind === 'snow' || kind === 'mixed';
    const density = clamp(w / 980, 0.38, 2.1);
    const rainRate = (22 + 123 * intensity) * density * (kind === 'mixed' ? 0.52 : 1);
    const snowRate = (39 + 120 * intensity) * density * (kind === 'mixed' ? 0.73 : 1);
    clock += dt;
    trackPointer(dt);
    stepEffects(dt, wind);
    if (!hasSnow) {
      const loss = dt * (hasRain ? 5.7 : 4.3);
      for (const bank of banks.values()) if (bank.top > 0) melt(bank, loss);
      if (floor.top > 0) melt(floor, loss);
      p.cap = Math.max(0, p.cap - dt * 5.3);
    }
    if (hasRain) {
      rainBudget += dt * rainRate;
      const count = Math.floor(rainBudget);
      rainBudget -= count;
      if (!raining) emitAir(rain, false, Math.round(rainRate * clamp(h / 840, 0.22, 0.95)), wind, true);
      emitAir(rain, false, count, wind, false);
      if (p.active && clock >= nextRain) { emitAimed(rain, false, wind); nextRain = clock + rand(0.37, 0.58); }
    } else {
      rainBudget = 0;
      nextRain = clock;
    }
    if (hasSnow) {
      snowBudget += dt * snowRate;
      const count = Math.floor(snowBudget);
      snowBudget -= count;
      if (!snowing) emitAir(snow, true, Math.round(snowRate * clamp(h / 460, 0.35, 1.55)), wind, true);
      emitAir(snow, true, count, wind, false);
      if (p.active && clock >= nextSnow) { emitAimed(snow, true, wind); nextSnow = clock + rand(0.27, 0.34); }
    } else {
      snowBudget = 0;
      nextSnow = clock;
    }
    raining = hasRain;
    snowing = hasSnow;
    stepAir(rain, false, hasRain, dt, wind);
    stepAir(snow, true, hasSnow, dt, wind);
  }

  function quiet(x, y) {
    const nx = (x / w - 0.5) * 2, ny = (y / h - 0.53) * 1.54;
    const edge = clamp((nx * nx + ny * ny - 0.12) / 0.76, 0, 1);
    return 0.48 + 0.52 * edge * edge * (3 - 2 * edge);
  }

  function dot(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  function streak(ctx, a, palette, alpha, dark) {
    const tilt = a.vx / a.fall, length = a.size, width = 0.32 + 0.46 * a.depth;
    ctx.globalAlpha = alpha * (dark ? 0.53 : 0.54);
    ctx.fillStyle = palette.trail;
    ctx.beginPath();
    ctx.moveTo(a.x - tilt * length, a.y - length);
    ctx.quadraticCurveTo(a.x - tilt * length * 0.32 - width, a.y - length * 0.32, a.x - width, a.y - 0.85);
    ctx.lineTo(a.x + tilt * 0.8, a.y + 0.65);
    ctx.quadraticCurveTo(a.x - tilt * length * 0.38 + width * 0.43, a.y - length * 0.38, a.x - tilt * length, a.y - length);
    ctx.fill();
    ctx.globalAlpha = alpha * (dark ? 0.73 : 0.49);
    ctx.strokeStyle = palette.tip;
    ctx.lineWidth = 0.47 + a.depth * 0.36;
    ctx.beginPath();
    ctx.moveTo(a.x - tilt * length * 0.21, a.y - length * 0.21);
    ctx.lineTo(a.x, a.y);
    ctx.stroke();
  }

  function crystal(ctx, a, palette, alpha, dark) {
    const r = a.size * 1.73, cos = Math.cos(a.phase), sin = Math.sin(a.phase);
    ctx.beginPath();
    for (const [ux, uy] of arms) {
      const dx = r * (ux * cos - uy * sin), dy = r * (ux * sin + uy * cos);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + dx, a.y + dy);
      ctx.moveTo(a.x + dx * 0.66, a.y + dy * 0.66);
      ctx.lineTo(a.x + dx * 0.46 - dy * 0.25, a.y + dy * 0.46 + dx * 0.25);
      ctx.moveTo(a.x + dx * 0.66, a.y + dy * 0.66);
      ctx.lineTo(a.x + dx * 0.46 + dy * 0.25, a.y + dy * 0.46 - dx * 0.25);
    }
    if (!dark) {
      ctx.globalAlpha = alpha * 0.6;
      ctx.strokeStyle = palette.shadow;
      ctx.lineWidth = 0.96;
      ctx.stroke();
    }
    ctx.globalAlpha = alpha * (dark ? 0.89 : 0.61);
    ctx.strokeStyle = palette.ice;
    ctx.lineWidth = 0.48;
    ctx.stroke();
  }

  function flake(ctx, a, palette, alpha, dark) {
    alpha *= 0.55 + 0.45 * a.depth;
    if (a.crystal) { crystal(ctx, a, palette, alpha, dark); return; }
    if (!dark || a.depth > 0.33) {
      ctx.fillStyle = palette.shadow;
      ctx.globalAlpha = alpha * (dark ? 0.23 : 0.46);
      dot(ctx, a.x + (dark ? 0 : 0.22), a.y + (dark ? 0 : 0.38), a.size * (dark ? 1.68 : 1.28));
    }
    ctx.fillStyle = palette.ice;
    ctx.globalAlpha = alpha * (dark ? 0.8 : 0.73);
    dot(ctx, a.x, a.y, a.size * (dark ? 0.9 : 0.76));
  }

  function crest(ctx, bank) {
    const a = bank.profile;
    let x = bank.x, y = surface(bank, x);
    ctx.moveTo(x, y);
    for (let i = 1; i < a.length; i++) {
      const nx = bank.x + i * bank.step, ny = bank.y - a[i] * edgeFade(bank, nx);
      ctx.quadraticCurveTo(x, y, (x + nx) * 0.5, (y + ny) * 0.5);
      x = nx;
      y = ny;
    }
    ctx.lineTo(x, y);
  }

  function shading(ctx, palette, top, base) {
    const gradient = ctx.createLinearGradient(0, top, 0, base);
    gradient.addColorStop(0, palette.bank[0]);
    gradient.addColorStop(0.48, palette.bank[1]);
    gradient.addColorStop(1, palette.bank[2]);
    return gradient;
  }

  function paintBank(ctx, bank, palette, alpha) {
    if (bank.top < 0.25) return;
    const coverage = Math.min(1, bank.top / 3);
    ctx.globalAlpha = alpha * 0.98 * coverage;
    ctx.fillStyle = shading(ctx, palette, bank.y - bank.top, bank.y + (bank.isFloor ? 1 : 0.1));
    ctx.beginPath();
    crest(ctx, bank);
    const base = bank.y + (bank.isFloor ? 1 : 0);
    ctx.lineTo(bank.x + bank.width, base);
    ctx.lineTo(bank.x, base);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = palette.rim;
    ctx.lineWidth = 0.63;
    // Only stroke the occupied samples, not the bare ledge between mounds.
    ctx.beginPath();
    const a = bank.profile;
    for (let i = 1; i < a.length; i++) {
      const x = bank.x + (i - 1) * bank.step, nx = x + bank.step;
      const y = a[i - 1] * edgeFade(bank, x), ny = a[i] * edgeFade(bank, nx);
      if (y > 0.45 || ny > 0.45) {
        const last = i === 1 ? y : a[i - 2] * edgeFade(bank, x - bank.step);
        const next = i === a.length - 1 ? ny : a[i + 1] * edgeFade(bank, nx + bank.step);
        ctx.moveTo(x, bank.y - (last + 6 * y + ny) / 8);
        ctx.quadraticCurveTo(x + bank.step * 0.5, bank.y - (y + ny) * 0.5, nx, bank.y - (y + 6 * ny + next) / 8);
      }
    }
    ctx.globalAlpha = alpha * 0.58 * coverage;
    ctx.stroke();
  }

  function paintCap(ctx, palette, alpha) {
    if (!p.active || p.cap < 0.2) return;
    const x = p.x, y = p.y, end = arrowWidth;
    ctx.fillStyle = shading(ctx, palette, y - p.cap * 0.65, y + end + 0.7);
    ctx.globalAlpha = alpha * 0.99 * Math.min(1, p.cap / 2);
    ctx.beginPath();
    const lip = Math.min(1, p.cap * 0.32);
    ctx.moveTo(x, y + 0.65);
    ctx.quadraticCurveTo(x - 1.6 * lip, y - 0.15 * p.cap, x, y + arrowRoof(0));
    for (let i = 1; i <= 20; i++) {
      const u = end * i / 20;
      ctx.lineTo(x + u, y + arrowRoof(u));
    }
    ctx.quadraticCurveTo(x + end + 2 * lip, y + end + 0.45, x + end, y + end + 0.65);
    ctx.closePath();
    ctx.fill();
    if (palette === palettes.light) {
      ctx.globalAlpha *= 0.7; ctx.strokeStyle = palette.rim; ctx.lineWidth = 0.65; ctx.stroke();
    }
  }

  function draw(ctx, width, height, dt, env = {}) {
    if (!finite(width) || !finite(height) || width <= 0 || height <= 0) return;
    dt = finite(dt) ? clamp(dt, 0, 0.05) : 0;
    const strength = finite(env.strength) ? clamp(env.strength, 0.5, 1.3) : 1;
    const intensity = finite(env.intensity) ? clamp(env.intensity, 0.3, 1) : 0.65;
    const wind = finite(env.wind) ? clamp(env.wind, -40, 40) : 0;
    const dark = Boolean(env.dark), palette = dark ? palettes.dark : palettes.light;
    layout(width, height, Array.isArray(env.ledges) ? env.ledges : []);
    if (finite(env.floorLimit)) floor.limit = clamp(env.floorLimit, 1, floor.limit);
    if (dt > 0) update(dt, env.kind, intensity, wind);
    const alpha = ctx.globalAlpha * strength;
    ctx.save();
    try {
      ctx.globalCompositeOperation = 'source-over';
      ctx.shadowColor = 'transparent';
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.setLineDash([]);
      for (const a of rain) {
        if (a.y < 0 || a.x < -12 || a.x > w + 12) continue;
        const visibility = a.faded * Math.min(1, a.age * 9) * (a.aim ? Math.max(0.64, quiet(a.x, a.y)) : quiet(a.x, a.y));
        if (env.obscured?.(a.x, a.y, 3 + a.size * (1 + Math.abs(a.vx / a.fall)))) continue;
        streak(ctx, a, palette, Math.min(1, alpha * visibility * (0.37 + 0.53 * a.depth)), dark);
      }
      for (const a of snow) {
        if (a.y < -5 || a.x < -5 || a.x > w + 5) continue;
        const visibility = a.faded * Math.min(1, a.age * 5) * (a.aim ? Math.max(0.64, quiet(a.x, a.y)) : quiet(a.x, a.y));
        if (env.obscured?.(a.x, a.y, 8)) continue;
        flake(ctx, a, palette, Math.min(1, alpha * visibility), dark);
      }
      env.under?.();
      for (const bank of visible) paintBank(ctx, bank, palette, Math.min(1, alpha));
      paintCap(ctx, palette, Math.min(1, alpha));
      for (const a of ripples) {
        const t = a.age / a.life, r = 1.25 + a.span * (1 - (1 - t) * (1 - t));
        // The floor lies one pixel above the edge; lift the ring so it isn't clipped in half.
        const y = Math.min(a.y - 0.55, h - 1.2 - r * 0.24);
        ctx.globalAlpha = Math.min(1, alpha * (dark ? 0.57 : 0.52) * (1 - t) ** 1.7);
        ctx.strokeStyle = palette.ripple;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.ellipse(a.x, a.cursor ? a.y : y, r, r * 0.24, a.cursor ? Math.PI / 4 : 0, 0, TAU);
        ctx.stroke();
      }
      for (const a of spray) {
        const fade = Math.max(0, 1 - a.age / a.life);
        ctx.globalAlpha = Math.min(1, alpha * fade * (a.flake ? 0.67 : 0.71));
        ctx.fillStyle = dark ? palette.ice : palette.shadow;
        dot(ctx, a.x, a.y, a.size * (0.72 + 0.28 * fade));
      }
    } finally {
      ctx.restore();
    }
  }

  function stats() {
    function describe(bank) {
      const profile = Array.from(bank.profile);
      return {
        id: bank.id ?? null, x: bank.x, y: bank.y, width: bank.width, max: bank.top,
        mean: profile.reduce((a, b) => a + b, 0) / profile.length,
        profile, snowHits: bank.snowHits, rainHits: bank.rainHits
      };
    }
    return {
      rain: rain.length, snow: snow.length, spray: spray.length, ripples: ripples.length,
      cursorActive: p.active, cursorSnow: p.cap, cursorStillSeconds: p.still,
      hits: { rain: { ...hits.rain }, snow: { ...hits.snow } }, brushedSnow, shedSnow,
      floor: floor ? describe(floor) : null, ledges: Array.from(banks.values(), describe), limits: { ...limits }
    };
  }

  return { pointer, leave, reset, draw, stats };
}