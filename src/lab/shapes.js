// Point clouds for the lab's sculptures. Every generator returns
// { pos: Float32Array, mode: Float32Array } in local space, with the
// sculpture standing on y = 0 and roughly 3.4 units tall.
//
// mode tells the shader how a point behaves:
//   0  still
//   1  "ghost" point that drifts up and fades (deleted data that lingers)
//   2  LiDAR ring point, lit by a rotating sweep
//   3  highlight (a pin, the bus, the current price)
//   4  dim (falling candles)

const TAU = Math.PI * 2;

function make(n) {
  return { pos: new Float32Array(n * 3), mode: new Float32Array(n), i: 0 };
}
function push(b, x, y, z, m = 0) {
  if (b.i >= b.mode.length) return;
  b.pos[b.i * 3] = x;
  b.pos[b.i * 3 + 1] = y;
  b.pos[b.i * 3 + 2] = z;
  b.mode[b.i] = m;
  b.i++;
}
function done(b) {
  // Fill any slack with copies so the buffers are always full.
  const n = b.mode.length;
  for (let k = b.i; k < n; k++) {
    const s = Math.floor(Math.random() * Math.max(1, b.i));
    b.pos[k * 3] = b.pos[s * 3];
    b.pos[k * 3 + 1] = b.pos[s * 3 + 1];
    b.pos[k * 3 + 2] = b.pos[s * 3 + 2];
    b.mode[k] = b.mode[s];
  }
  return { pos: b.pos, mode: b.mode };
}
const rnd = (a, b) => a + Math.random() * (b - a);

// A ring of points, optionally with some thickness.
function ring(b, count, r, y, jitter = 0.02, m = 0) {
  for (let k = 0; k < count; k++) {
    const a = Math.random() * TAU;
    const rr = r + rnd(-jitter, jitter);
    push(b, Math.cos(a) * rr, y + rnd(-jitter, jitter), Math.sin(a) * rr, m);
  }
}
// Points on a cylinder's side.
function tube(b, count, r, y0, y1, m = 0) {
  for (let k = 0; k < count; k++) {
    const a = Math.random() * TAU;
    push(b, Math.cos(a) * r, rnd(y0, y1), Math.sin(a) * r, m);
  }
}
// Points on a filled disc.
function disc(b, count, r, y, m = 0) {
  for (let k = 0; k < count; k++) {
    const a = Math.random() * TAU;
    const rr = Math.sqrt(Math.random()) * r;
    push(b, Math.cos(a) * rr, y, Math.sin(a) * rr, m);
  }
}
function line(b, count, ax, ay, az, bx, by, bz, jitter = 0.015, m = 0) {
  for (let k = 0; k < count; k++) {
    const t = Math.random();
    push(
      b,
      ax + (bx - ax) * t + rnd(-jitter, jitter),
      ay + (by - ay) * t + rnd(-jitter, jitter),
      az + (bz - az) * t + rnd(-jitter, jitter),
      m
    );
  }
}

// track NES: a map pin above a winding bus route with stops.
export function pinAndRoute(n = 7000) {
  const b = make(n);
  const cy = 2.45;
  const R = 0.78;
  // Round head of the pin (upper part of a sphere).
  for (let k = 0; k < n * 0.36; k++) {
    const u = Math.random() * 2 - 1;
    const a = Math.random() * TAU;
    const s = Math.sqrt(1 - u * u);
    const y = cy + u * R;
    if (u < -0.55) continue; // leave the bottom open for the cone
    push(b, Math.cos(a) * s * R, y, Math.sin(a) * s * R);
  }
  // Cone down to the tip.
  const coneTop = cy - 0.55 * R;
  const coneR = Math.sqrt(1 - 0.55 * 0.55) * R;
  for (let k = 0; k < n * 0.2; k++) {
    const t = Math.pow(Math.random(), 0.8);
    const a = Math.random() * TAU;
    const r = coneR * (1 - t);
    push(b, Math.cos(a) * r, coneTop - t * (coneTop - 0.95), Math.sin(a) * r);
  }
  // The hole in the pin.
  ring(b, n * 0.05, 0.3, cy + 0.05, 0.015, 3);
  // A winding loop route with six stops.
  const route = (t) => {
    const a = t * TAU;
    const r = 1.75 + Math.sin(a * 3) * 0.28;
    return [Math.cos(a) * r, 0.32 + Math.sin(a * 2) * 0.06, Math.sin(a) * r];
  };
  for (let k = 0; k < n * 0.25; k++) {
    const [x, y, z] = route(Math.random());
    push(b, x + rnd(-0.03, 0.03), y, z + rnd(-0.03, 0.03));
  }
  for (let s = 0; s < 6; s++) {
    const [x, y, z] = route(s / 6);
    for (let k = 0; k < 70; k++) {
      const a = Math.random() * TAU;
      const r = 0.12 * Math.sqrt(Math.random());
      push(b, x + Math.cos(a) * r, y + 0.02, z + Math.sin(a) * r, 3);
    }
  }
  // The bus, a small bright block on the route.
  const [bx, by, bz] = route(0.6);
  for (let k = 0; k < 160; k++) push(b, bx + rnd(-0.16, 0.16), by + rnd(0, 0.16), bz + rnd(-0.09, 0.09), 3);
  // A faint drop line from the pin to the route.
  line(b, 120, 0, 0.95, 0, 0, 0.35, 0, 0.01);
  return done(b);
}

// Ghost Data Audit Agent: a database stack with records drifting away.
export function database(n = 7000) {
  const b = make(n);
  const r = 1.15;
  const tiers = [
    [0.55, 1.35],
    [1.5, 2.3],
    [2.45, 3.25],
  ];
  for (const [y0, y1] of tiers) {
    tube(b, n * 0.16, r, y0, y1);
    ring(b, n * 0.02, r, y0, 0.012, 3);
    ring(b, n * 0.02, r, y1, 0.012, 3);
  }
  disc(b, n * 0.06, r, 3.25);
  // Rows of records on the front of each tier.
  for (const [y0, y1] of tiers) {
    for (let row = 0; row < 3; row++) {
      const y = y0 + ((row + 1) * (y1 - y0)) / 4;
      for (let k = 0; k < 40; k++) {
        const a = -0.5 + Math.random() * 1.0 + Math.PI / 2;
        push(b, Math.cos(a) * (r + 0.04), y, Math.sin(a) * (r + 0.04), 3);
      }
    }
  }
  // Ghost records: leftovers that float up off the stack.
  for (let k = 0; k < n * 0.12; k++) {
    const a = Math.random() * TAU;
    const rr = r * Math.sqrt(Math.random()) * 1.1;
    push(b, Math.cos(a) * rr, rnd(0.6, 3.2), Math.sin(a) * rr, 1);
  }
  return done(b);
}

// Autonomous Trading Bot: candlesticks with a rising price line.
export function candles(n = 7000) {
  const b = make(n);
  const count = 13;
  const w = 3.6;
  let price = 1.0;
  const closes = [];
  for (let c = 0; c < count; c++) {
    const x = -w / 2 + (c / (count - 1)) * w;
    const open = price;
    const drift = 0.17 + Math.sin(c * 1.7) * 0.22;
    const close = Math.max(0.7, open + drift);
    const hi = Math.max(open, close) + rnd(0.08, 0.25);
    const lo = Math.min(open, close) - rnd(0.08, 0.2);
    const y0 = Math.min(open, close);
    const y1 = Math.max(open, close);
    const up = close >= open;
    // Body: a thin box.
    const bw = 0.11;
    for (let k = 0; k < n * 0.045; k++) {
      const face = Math.floor(Math.random() * 4);
      const s = rnd(-bw, bw);
      const y = rnd(y0, y1 + 0.03);
      const px = face < 2 ? x + (face === 0 ? -bw : bw) : x + s;
      const pz = face < 2 ? s : face === 2 ? -bw : bw;
      push(b, px, y, pz, up ? 0 : 4);
    }
    // Wick.
    line(b, 60, x, lo, 0, x, hi, 0, 0.008);
    closes.push([x, close + 0.45]);
    price = close;
  }
  // Price line floating above the candles, brightest at the end.
  for (let k = 0; k < n * 0.12; k++) {
    const t = Math.random() * (count - 1);
    const i = Math.floor(t);
    const f = t - i;
    const [ax, ay] = closes[i];
    const [bx, by] = closes[Math.min(i + 1, count - 1)];
    push(b, ax + (bx - ax) * f, ay + (by - ay) * f, rnd(-0.02, 0.02), t > count - 3 ? 3 : 0);
  }
  // Axis on the floor.
  line(b, 260, -w / 2 - 0.2, 0.35, 0, w / 2 + 0.2, 0.35, 0, 0.01);
  // Fit the chart to the same height as the other sculptures.
  let top = 0;
  for (let k = 0; k < b.i; k++) top = Math.max(top, b.pos[k * 3 + 1]);
  const f = 3.3 / top;
  for (let k = 0; k < b.i; k++) b.pos[k * 3 + 1] *= f;
  return done(b);
}

// V-M.I.T.R.A: a small three-deck robot with a LiDAR sweep around it.
export function robot(n = 7000) {
  const b = make(n);
  const decks = [0.75, 1.45, 2.15];
  const R = 1.0;
  for (const y of decks) {
    disc(b, n * 0.075, R, y);
    ring(b, n * 0.03, R, y, 0.01, 3);
  }
  // Standoffs between the decks.
  for (let s = 0; s < 6; s++) {
    const a = (s / 6) * TAU + 0.3;
    const x = Math.cos(a) * R * 0.82;
    const z = Math.sin(a) * R * 0.82;
    line(b, 90, x, decks[0], z, x, decks[2], z, 0.012);
  }
  // Wheels on each side.
  for (const side of [-1, 1]) {
    for (let k = 0; k < n * 0.05; k++) {
      const a = Math.random() * TAU;
      const r = 0.36 + rnd(-0.02, 0.02);
      push(b, side * (R + 0.05) + rnd(-0.08, 0.08), 0.4 + Math.sin(a) * r, Math.cos(a) * r);
    }
  }
  // Caster.
  for (let k = 0; k < 120; k++) push(b, rnd(-0.08, 0.08), rnd(0.05, 0.25), -0.75 + rnd(-0.08, 0.08));
  // LiDAR puck on top.
  tube(b, n * 0.05, 0.28, 2.2, 2.55);
  disc(b, n * 0.02, 0.28, 2.55);
  // The scan ring: a wide disc of points lit by a rotating sweep.
  for (let k = 0; k < n * 0.2; k++) {
    const a = Math.random() * TAU;
    const r = 1.4 + Math.random() * 0.9;
    push(b, Math.cos(a) * r, 2.38 + rnd(-0.01, 0.01), Math.sin(a) * r, 2);
  }
  return done(b);
}

// About: a dotted globe with a pin on Shivamogga and an orbit ring.
export function globe(n = 7000) {
  const b = make(n);
  const R = 1.35;
  const cy = 2.05;
  const dots = Math.floor(n * 0.62);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let k = 0; k < dots; k++) {
    const y = 1 - (k / (dots - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = g * k;
    push(b, Math.cos(a) * r * R, cy + y * R, Math.sin(a) * r * R);
  }
  // Shivamogga, roughly 13.9° N, 75.6° E, turned to face the viewer.
  const lat = (13.9 * Math.PI) / 180;
  const lon = Math.PI / 2;
  const px = Math.cos(lat) * Math.cos(lon) * R;
  const py = Math.sin(lat) * R;
  const pz = Math.cos(lat) * Math.sin(lon) * R;
  for (let k = 0; k < 220; k++) {
    const t = Math.random();
    const s = 1 + t * 0.35;
    push(b, px * s + rnd(-0.02, 0.02), cy + py * s + rnd(-0.02, 0.02), pz * s + rnd(-0.02, 0.02), 3);
  }
  // Tilted orbit ring.
  const tilt = 0.35;
  for (let k = 0; k < n * 0.14; k++) {
    const a = Math.random() * TAU;
    const r = 2.0 + rnd(-0.03, 0.03);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    push(b, x, cy + z * Math.sin(tilt), z * Math.cos(tilt));
  }
  return done(b);
}
