import { canvasFont, cssColor, onResize, onVisibility, randomChar, sizeCanvas } from "./canvas";
import { isPaused, isReduced, onMotionChange, onReducedChange, onThemeChange } from "./motion";

/**
 * Each scene maps a point to an opacity. `u` and `v` run from about -1 to 1 across the picture,
 * `noise` is a fixed random value per character, and `time` is in seconds.
 */
type Scene = (u: number, v: number, noise: number, time: number) => number;

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

function distanceToLine(u: number, v: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = clamp01(((u - x1) * dx + (v - y1) * dy) / (dx * dx + dy * dy));
  return Math.hypot(u - x1 - t * dx, v - y1 - t * dy);
}

const inBox = (u: number, v: number, x1: number, y1: number, x2: number, y2: number) =>
  u > x1 && u < x2 && v > y1 && v < y2;

/** A magnifying glass over the one clear spot in the noise. */
const findProblem: Scene = (u, v, noise) => {
  const distance = Math.hypot(u + 0.12, v + 0.14);
  if (distance < 0.15) return 1;
  if (Math.abs(distance - 0.47) < 0.05) return 0.85;
  if (distanceToLine(u, v, 0.24, 0.22, 0.68, 0.68) < 0.062) return 0.85;
  return distance > 0.42 && noise < 0.32 ? 0.13 + noise * 0.5 : 0;
};

/** An app window with a sidebar and content. */
const buildSoftware: Scene = (u, v) => {
  if (!inBox(u, v, -0.84, -0.7, 0.84, 0.7)) return 0;
  if (!inBox(u, v, -0.79, -0.64, 0.79, 0.64)) return 0.8;
  if (v < -0.46) return 0.5;
  if (inBox(u, v, -0.24, -0.32, 0.68, 0.08)) return 1;
  const secondary =
    inBox(u, v, -0.68, -0.32, -0.36, 0.52) ||
    inBox(u, v, -0.24, 0.2, 0.16, 0.52) ||
    inBox(u, v, 0.28, 0.2, 0.68, 0.52);
  return secondary ? 0.38 : 0;
};

const LOOP = Array.from({ length: 120 }, (_, index) => {
  const angle = (index / 120) * 2 * Math.PI;
  const scale = 1 + Math.sin(angle) ** 2;
  return [(0.86 * Math.cos(angle)) / scale, (0.98 * Math.sin(angle) * Math.cos(angle)) / scale];
});

/** A figure-eight with a pulse that keeps going round. */
const automateWork: Scene = (u, v, _noise, time) => {
  let nearest = Infinity;
  let index = 0;
  LOOP.forEach(([x, y], i) => {
    const distance = Math.hypot(u - x, v - y);
    if (distance < nearest) {
      nearest = distance;
      index = i;
    }
  });
  if (nearest > 0.075) return 0;
  const behindPulse = (((time * 0.16 - index / 120) % 1) + 1) % 1;
  return 0.28 + 0.72 * Math.exp(-behindPulse * 5);
};

/** Separate paths joining into one arrow. */
const leadTeam: Scene = (u, v) => {
  if (u > 0.12) {
    if (distanceToLine(u, v, 0.12, 0, 0.6, 0) < 0.085) return 1;
    return u > 0.56 && Math.abs(v) < (0.88 - u) * 0.95 ? 1 : 0;
  }
  if (u < -0.88) return 0;
  const progress = clamp01((u + 0.86) / 0.98);
  const eased = progress * progress * (3 - 2 * progress);
  const onPath = [-0.68, -0.34, 0, 0.34, 0.68].some((y) => Math.abs(v - y * (1 - eased)) < 0.045);
  return onPath ? 0.3 + 0.6 * progress : 0;
};

const SCENES: Scene[] = [findProblem, buildSoftware, automateWork, leadTeam];
const SECONDS_PER_SCENE = 4.5;

interface Cell {
  x: number;
  y: number;
  u: number;
  v: number;
  noise: number;
  char: string;
  alpha: number;
  glow: number;
}

/** Characters that rearrange themselves into a picture for each item in a list. */
export function startScenes(canvas: HTMLCanvasElement, items: HTMLElement[]) {
  let ctx: CanvasRenderingContext2D;
  let cells: Cell[] = [];
  let width = 0;
  let height = 0;
  let ink = "";
  let accent = "";
  let current = 0;
  let cycling = true;
  let visible = true;
  let frame = 0;
  let last = 0;
  let time = 0;
  let sinceChange = 0;

  function readColors() {
    ink = cssColor("--text");
    accent = cssColor("--accent");
  }

  function build() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    ({ width, height } = box);
    const cols = Math.max(44, Math.round(width / 9.5));
    const cellW = width / cols;
    const rows = Math.round(height / (cellW * 1.12));
    const cellH = height / rows;
    ctx = sizeCanvas(canvas, width, height);
    ctx.font = canvasFont(600, cellH);
    readColors();

    const unit = Math.min(width, height * 1.08) / 2;
    cells = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col + 0.5) * cellW;
        const y = (row + 0.5) * cellH;
        cells.push({
          x, y,
          u: (x - width / 2) / unit,
          v: (y - height / 2) / unit,
          noise: Math.random(),
          char: randomChar(),
          alpha: 0,
          glow: 0,
        });
      }
    }
    sinceChange = 0;
    if (isReduced()) paintStill();
    else wake();
  }

  function paint() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    for (const cell of cells) {
      if (cell.alpha < 0.02) continue;
      const highlighted = cell.glow > 0.4 || (current === 0 && cell.alpha > 0.97);
      ctx.globalAlpha = Math.min(1, cell.alpha);
      ctx.fillStyle = highlighted ? accent : ink;
      ctx.fillText(cell.char, cell.x, cell.y);
    }
  }

  function paintStill() {
    for (const cell of cells) {
      cell.alpha = SCENES[current](cell.u, cell.v, cell.noise, 0);
      cell.glow = 0;
    }
    paint();
  }

  /** Moves every character towards the current scene. Returns whether anything is still moving. */
  function advance(delta: number) {
    const ease = 1 - Math.exp(-delta * 7);
    let busy = current === 2 && !isPaused();
    if (!isPaused()) time += delta;
    sinceChange += delta;

    for (const cell of cells) {
      const target = SCENES[current](cell.u, cell.v, cell.noise, time);
      // Sweep left to right, slightly uneven, instead of changing everything at once.
      if (sinceChange < (cell.u + 1) * 0.28 + cell.noise * 0.22) {
        busy = true;
        continue;
      }
      const change = target - cell.alpha;
      cell.alpha += change * ease;
      if (Math.abs(change) > 0.15) {
        cell.glow = 1;
        if (Math.random() < 0.3) cell.char = randomChar();
      }
      if (cell.glow > 0.02) cell.glow *= Math.exp(-delta * 3);
      if (Math.abs(change) > 0.01 || cell.glow > 0.02) busy = true;
    }
    return busy;
  }

  function tick(now: number) {
    frame = 0;
    if (isReduced()) return;
    const delta = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;

    let busy = advance(delta);
    paint();
    if (cycling && !isPaused()) {
      busy = true;
      if (sinceChange > SECONDS_PER_SCENE) show((current + 1) % SCENES.length);
    }
    if (busy && visible && !frame) frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (frame || !visible || !cells.length || isReduced()) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function show(index: number) {
    items.forEach((item, i) => item.classList.toggle("is-active", i === index));
    if (index === current) return;
    current = index;
    sinceChange = 0;
    if (isReduced()) paintStill();
    else wake();
  }

  items.forEach((item, index) => {
    const select = () => {
      cycling = false;
      show(index);
    };
    item.addEventListener("pointerenter", select);
    item.addEventListener("click", select);
  });

  show(0);
  onResize(canvas, build);
  onVisibility(canvas, (value) => {
    visible = value;
    wake();
  });
  onMotionChange(wake);
  onReducedChange(build);
  onThemeChange(() => {
    readColors();
    paint();
  });
}
