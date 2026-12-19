// Animated grid boxes drawn on a <canvas> behind the hero and contact sections.
// Cycles through four patterns: horizontal rows, vertical columns, a snake and random boxes.
const CELL = 56; // must match background-size of .grid-bg in index.css

class BoxGrid {
  constructor(canvas, startMode) {
    this.el = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = startMode;
    this.acc = 0;
    this.resize();
  }

  resize() {
    const r = this.el.getBoundingClientRect();
    if (!r.width) return;
    const d = Math.min(2, window.devicePixelRatio || 1);
    this.el.width = Math.round(r.width * d);
    this.el.height = Math.round(r.height * d);
    this.ctx.setTransform(d, 0, 0, d, 0, 0);
    this.w = r.width;
    this.h = r.height;
    this.cols = Math.ceil(r.width / CELL);
    this.rows = Math.ceil(r.height / CELL);
    this.lv = new Float32Array(this.cols * this.rows);
    this.tg = new Float32Array(this.cols * this.rows);
    this.setMode(this.mode);
  }

  setMode(m) {
    const C = this.cols,
      R = this.rows,
      n = C * R;
    this.mode = m % 4;
    this.k = 0;
    this.tg.fill(0);
    const groups = [];
    if (this.mode === 0) {
      // horizontal: fill row by row, then empty
      for (let r = 0; r < R; r++) {
        const g = [];
        for (let c = 0; c < C; c++) g.push(r * C + c);
        groups.push(g);
      }
      this.tick = 120;
      this.amax = 0.075;
    }
    if (this.mode === 1) {
      // vertical: column by column
      for (let c = 0; c < C; c++) {
        const g = [];
        for (let r = 0; r < R; r++) g.push(r * C + c);
        groups.push(g);
      }
      this.tick = 70;
      this.amax = 0.075;
    }
    if (this.mode === 2) {
      // snake: a 14-box trail zig-zagging across the rows
      for (let r = 0; r < R; r++) for (let i = 0; i < C; i++) groups.push([r * C + (r % 2 ? C - 1 - i : i)]);
      this.tick = 38;
      this.amax = 0.2;
    }
    if (this.mode === 3) {
      // random boxes switching on and off
      this.tick = 80;
      this.amax = 0.17;
      this.steps = 90;
    }
    this.groups = groups;
    if (this.mode < 2) this.steps = groups.length * 2 + 10;
    if (this.mode === 2) this.steps = n + 14;
  }

  step() {
    const g = this.groups,
      k = this.k;
    if (this.mode < 2) {
      const L = g.length;
      if (k < L)
        g[k].forEach((i) => {
          this.tg[i] = 1;
        });
      else if (k >= L + 5 && k < 2 * L + 5)
        g[k - L - 5].forEach((i) => {
          this.tg[i] = 0;
        });
    } else if (this.mode === 2) {
      if (k < g.length) this.tg[g[k][0]] = 1;
      if (k - 14 >= 0 && k - 14 < g.length) this.tg[g[k - 14][0]] = 0;
    } else {
      const n = this.tg.length;
      for (let j = 0; j < 2; j++) this.tg[Math.floor(Math.random() * n)] = k < this.steps - 12 ? 1 : 0;
      for (let j = 0; j < 3; j++) this.tg[Math.floor(Math.random() * n)] = 0;
      if (k >= this.steps - 12) this.tg.fill(0);
    }
    this.k++;
    if (this.k > this.steps) this.setMode(this.mode + 1);
  }

  draw() {
    const ctx = this.ctx,
      C = this.cols;
    ctx.clearRect(0, 0, this.w, this.h);
    for (let i = 0; i < this.lv.length; i++) {
      this.lv[i] += (this.tg[i] - this.lv[i]) * 0.14;
      const v = this.lv[i];
      if (v < 0.01) continue;
      const x = (i % C) * CELL,
        y = Math.floor(i / C) * CELL;
      ctx.fillStyle = 'rgba(198,244,50,' + (v * this.amax).toFixed(3) + ')';
      ctx.fillRect(x + 1, y + 1, CELL - 1, CELL - 1);
      if (this.mode >= 2 && v > 0.4) {
        ctx.strokeStyle = 'rgba(198,244,50,' + (v * 0.28).toFixed(3) + ')';
        ctx.strokeRect(x + 1.5, y + 1.5, CELL - 2, CELL - 2);
      }
    }
  }

  advance(dt) {
    if (!this.lv) return;
    this.acc += dt;
    while (this.acc >= this.tick) {
      this.acc -= this.tick;
      this.step();
    }
    this.draw();
  }
}

/**
 * Starts the box animation on the given canvases.
 * @param {Array<[HTMLCanvasElement|null, number]>} targets canvas and starting pattern (0–3)
 * @returns {() => void} cleanup function
 */
export function startBoxFx(targets) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const grids = targets.filter(([el]) => el && el.getContext).map(([el, mode]) => new BoxGrid(el, mode));
  const observers =
    typeof ResizeObserver === 'undefined'
      ? []
      : grids.map((g) => {
          const ro = new ResizeObserver(() => g.resize());
          ro.observe(g.el);
          return ro;
        });
  let raf = 0;
  let last = performance.now();
  const loop = (t) => {
    const dt = Math.min(100, t - last);
    last = t;
    grids.forEach((g) => g.advance(dt));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    observers.forEach((ro) => ro.disconnect());
  };
}
