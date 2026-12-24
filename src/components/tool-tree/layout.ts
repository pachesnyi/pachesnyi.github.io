/**
 * Geometry for the tree, in viewBox units (VIEW_W × VIEW_H). Everything is
 * generated at build time from a fixed seed, so the slight irregularity is
 * stable between builds and costs nothing in the browser.
 */

export const VIEW_W = 600;
export const VIEW_H = 780;
const CX = VIEW_W / 2;

interface Point {
  x: number;
  y: number;
}

export interface Placement extends Point {
  /** Ornament box size. */
  size: number;
  /** Resting angle in degrees, so nothing hangs perfectly straight. */
  tilt: number;
}

/** One bough: its shape, and the fine veins engraved into it. */
interface Bough {
  shape: string;
  veins: string;
}

export interface BoughRow {
  /** Solid fill behind the boughs, so no background shows between them. */
  core: string;
  boughs: Bough[];
}

function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => n.toFixed(1);
const polygon = (points: Point[]) => `M${points.map((p) => `${f(p.x)} ${f(p.y)}`).join("L")}Z`;

const ROWS = 7;
const TREE_TOP = 78;
const ROW_STEP = 84;
const ROW_DROP = 128;
const TREE_BOTTOM = TREE_TOP + (ROWS - 1) * ROW_STEP + ROW_DROP;

const rowHalfWidth = (row: number) => 30 + row * 41;

/** Approximate half-width of the silhouette at height y. */
function halfWidthAt(y: number): number {
  const row = (y - TREE_TOP - ROW_DROP * 0.7) / ROW_STEP;
  return Math.max(30, rowHalfWidth(row));
}

/** One row of drooping, leaf-shaped boughs, ordered so the middle ones sit on top. */
function boughRow(row: number, rand: () => number): BoughRow {
  const count = row + 3;
  const half = rowHalfWidth(row);
  const top = TREE_TOP + row * ROW_STEP;
  const core = polygon([
    { x: CX - half * 0.4, y: top },
    { x: CX - half * 0.8, y: top + ROW_DROP * 0.62 },
    { x: CX, y: top + ROW_DROP * 0.82 },
    { x: CX + half * 0.8, y: top + ROW_DROP * 0.62 },
    { x: CX + half * 0.4, y: top },
  ]);
  const boughs: Array<Bough & { edge: number }> = [];

  for (let i = 0; i < count; i++) {
    const u = (i / (count - 1)) * 2 - 1; // -1 (left) … 1 (right)
    const root = { x: CX + u * half * 0.34, y: top - 18 + Math.abs(u) * 12 };
    const tip = {
      x: CX + u * (half + 16) + (rand() - 0.5) * 5,
      y: top + ROW_DROP - Math.abs(u) ** 2 * 20 + (rand() - 0.5) * 6,
    };
    const len = Math.hypot(tip.x - root.x, tip.y - root.y);
    const dir = { x: (tip.x - root.x) / len, y: (tip.y - root.y) / len };
    const width = ((half * 2) / count) * 0.6 + 10;
    /** A point `t` of the way along the bough, `off` to one side of its spine. */
    const at = (t: number, off: number) =>
      `${f(root.x + dir.x * len * t - dir.y * off)} ${f(root.y + dir.y * len * t + dir.x * off)}`;

    const shape = `M${at(0, 0)}C${at(0.12, width)} ${at(0.6, width * 0.95)} ${at(1, 0)}C${at(0.6, -width * 0.95)} ${at(0.12, -width)} ${at(0, 0)}Z`;

    const veins = [`M${at(0.4, 0)}L${at(0.93, 0)}`];
    for (const t of [0.46, 0.58, 0.7]) {
      const reach = width * (1.06 - t) * 0.86;
      for (const side of [1, -1]) {
        veins.push(`M${at(t, 0)}Q${at(t + 0.05, side * reach * 0.62)} ${at(t + 0.13, side * reach)}`);
      }
    }
    boughs.push({ shape, veins: veins.join(""), edge: Math.abs(u) });
  }

  return { core, boughs: boughs.sort((a, b) => b.edge - a.edge) };
}

/** Rows from the bottom up, so each row overlaps the one below it. */
export function treeRows(seed = 24): BoughRow[] {
  const rand = seededRandom(seed);
  return Array.from({ length: ROWS }, (_, row) => boughRow(row, rand)).reverse();
}

export const TRUNK = `M${CX - 25} ${TREE_BOTTOM - 60}L${CX + 23} ${TREE_BOTTOM - 60}L${CX + 30} ${VIEW_H + 40}L${CX - 32} ${VIEW_H + 40}Z`;

/** An eight-pointed star in a 100 × 100 box, with the four main points longest. */
export const STAR = polygon(
  Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 ? 9 : i % 4 ? 27 : 50;
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
  }),
);

export const TOPPER = { x: CX, y: 62 };

/** Splits `count` into rows that widen towards the bottom of the tree. */
function rowSizes(count: number): number[] {
  const rows = Math.min(6, Math.max(1, Math.round(Math.sqrt(count * 1.35))));
  const weights = Array.from({ length: rows }, (_, i) => i + 1.5);
  const sum = weights.reduce((a, b) => a + b, 0);
  const exact = weights.map((w) => (w / sum) * count);
  const sizes = exact.map((n) => Math.max(1, Math.floor(n)));
  let left = count - sizes.reduce((a, b) => a + b, 0);
  const byRemainder = exact.map((n, i) => ({ i, r: n - Math.floor(n) })).sort((a, b) => b.r - a.r || b.i - a.i);
  for (let k = 0; left > 0; k++, left--) sizes[byRemainder[k % rows].i]++;
  return sizes;
}

/** Hangs `count` ornaments in widening rows, sized to stay easy to tap. */
export function placeOrnaments(count: number, seed = 5): Placement[] {
  if (count <= 0) return [];
  const rand = seededRandom(seed);
  const sizes = rowSizes(count);
  const first = TREE_TOP + 142;
  const last = TREE_BOTTOM - 66;
  const rowGap = sizes.length > 1 ? (last - first) / (sizes.length - 1) : 0;

  return sizes.flatMap((n, row) => {
    const y = sizes.length > 1 ? first + row * rowGap : (first + last) / 2;
    const half = halfWidthAt(y) * 0.84;
    const gap = n > 1 ? (half * 2) / (n - 1) : Infinity;
    const size = Math.max(60, Math.min(108, gap * 0.84, (rowGap || 999) * 0.78));
    return Array.from({ length: n }, (_, i) => ({
      x: n > 1 ? CX - half + i * gap : CX + (row % 2 ? -1 : 1) * half * 0.3,
      y: y + (i % 2 ? 1 : -1) * Math.min(13, rowGap * 0.09) + (rand() - 0.5) * 8,
      size,
      tilt: Math.round((rand() - 0.5) * 8),
    }));
  });
}
