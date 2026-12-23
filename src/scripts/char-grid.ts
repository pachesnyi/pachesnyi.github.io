import { canvasFont, cssColor, onResize, onVisibility, randomChar, sizeCanvas } from "./canvas";
import { isPaused, isReduced, onMotionChange, onReducedChange, onThemeChange } from "./motion";

interface Cell {
  col: number;
  row: number;
  /** Character and opacity at rest. An opacity of 0 leaves the cell empty. */
  char: string;
  alpha: number;
  /** Character shown while lit, and how lit it is (0 to 1). */
  litChar: string;
  heat: number;
}

interface Drop {
  col: number;
  y: number;
  speed: number;
}

interface Layout {
  cols: number;
  rows: number;
  fontSize: number;
}

const COLD = 0.03;

/**
 * A grid of characters that light up and then fade.
 * The cursor and the rain both only add heat to cells, and the loop sleeps once all are cold.
 */
abstract class CharGrid {
  protected width = 0;
  protected height = 0;
  protected cols = 0;
  protected rows = 0;
  protected cellW = 0;
  protected cellH = 0;
  protected drops: Drop[] = [];

  private cells: (Cell | null)[] = [];
  private ctx!: CanvasRenderingContext2D;
  private restCanvas = document.createElement("canvas");
  private rest!: CanvasRenderingContext2D;
  private frame = 0;
  private last = 0;
  private visible = true;
  private pointer: { x: number; y: number } | null = null;
  private ink = "";
  private lit = "";

  protected abstract readonly fade: number;
  protected abstract readonly radius: number;
  protected abstract layout(): Layout;
  protected abstract restCell(col: number, row: number): { char: string; alpha: number } | null;
  protected afterBuild() {}

  constructor(protected canvas: HTMLCanvasElement) {}

  start() {
    onResize(this.canvas, () => this.build());
    onVisibility(this.canvas, (visible) => {
      this.visible = visible;
      this.wake();
    });
    onMotionChange(() => this.wake());
    onReducedChange(() => this.build());
    onThemeChange(() => {
      this.paintRest();
      this.paint();
    });
    document.addEventListener("pointermove", (event) => this.onPointer(event), { passive: true });
    document.documentElement.addEventListener("pointerleave", () => (this.pointer = null));
  }

  protected warm(col: number, row: number, heat: number) {
    if (col < 0 || row < 0 || col >= this.cols || row >= this.rows) return;
    const cell = this.cells[row * this.cols + col];
    if (!cell) return;
    if (cell.heat < 0.15) cell.litChar = randomChar();
    cell.heat = Math.max(cell.heat, heat);
  }

  protected resetDrop(drop: Drop) {
    drop.col = Math.floor(Math.random() * this.cols);
    drop.y = -Math.random() * this.rows * 0.8;
    drop.speed = 5 + Math.random() * 5;
    return drop;
  }

  private build() {
    const box = this.canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    this.width = box.width;
    this.height = box.height;

    const { cols, rows, fontSize } = this.layout();
    this.cols = cols;
    this.rows = rows;
    this.cellW = this.width / cols;
    this.cellH = this.height / rows;

    this.ctx = sizeCanvas(this.canvas, this.width, this.height);
    this.ctx.font = canvasFont(600, fontSize);
    this.rest = sizeCanvas(this.restCanvas, this.width, this.height);
    this.rest.font = canvasFont(400, fontSize);

    this.drops = [];
    this.cells = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const rest = this.restCell(col, row);
        this.cells.push(rest && { col, row, ...rest, litChar: randomChar(), heat: 0 });
      }
    }

    this.afterBuild();
    this.paintRest();
    this.paint();
    this.wake();
  }

  /** Resting characters rarely change, so they are drawn once and copied in each frame. */
  private paintRest() {
    if (!this.rest) return;
    this.ink = cssColor("--text");
    this.lit = cssColor("--accent");
    this.rest.clearRect(0, 0, this.width, this.height);
    this.rest.fillStyle = this.ink;
    for (const cell of this.cells) {
      if (!cell?.alpha) continue;
      this.rest.globalAlpha = cell.alpha;
      this.rest.fillText(cell.char, (cell.col + 0.5) * this.cellW, (cell.row + 0.5) * this.cellH);
    }
  }

  private paint() {
    const { ctx, cellW, cellH } = this;
    if (!ctx) return;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.drawImage(this.restCanvas, 0, 0, this.width, this.height);

    for (const cell of this.cells) {
      if (!cell || cell.heat <= COLD) continue;
      const x = cell.col * cellW;
      const y = cell.row * cellH;
      if (cell.alpha) {
        ctx.clearRect(x, y, cellW, cellH);
        if (cell.heat < 0.35) {
          ctx.globalAlpha = cell.alpha * (1 - cell.heat / 0.35);
          ctx.fillStyle = this.ink;
          ctx.fillText(cell.char, x + cellW / 2, y + cellH / 2);
        }
      }
      ctx.globalAlpha = Math.min(1, cell.heat);
      ctx.fillStyle = this.lit;
      ctx.fillText(cell.litChar, x + cellW / 2, y + cellH / 2);
    }
  }

  private onPointer(event: PointerEvent) {
    if (!this.visible || !this.cells.length || isReduced()) return;
    const box = this.canvas.getBoundingClientRect();
    const inside =
      event.clientX >= box.left && event.clientX <= box.right &&
      event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) {
      this.pointer = null;
      return;
    }

    const x = (event.clientX - box.left) / this.cellW;
    const y = (event.clientY - box.top) / this.cellH;
    const from = this.pointer ?? { x, y };
    // Fill in the path between events so quick movements leave an unbroken trail.
    const steps = Math.min(40, Math.ceil(Math.hypot(x - from.x, y - from.y))) || 1;
    const reach = Math.floor(this.radius);
    for (let step = 1; step <= steps; step++) {
      const col = Math.floor(from.x + ((x - from.x) * step) / steps);
      const row = Math.floor(from.y + ((y - from.y) * step) / steps);
      for (let dy = -reach; dy <= reach; dy++) {
        for (let dx = -reach; dx <= reach; dx++) {
          const distance = Math.hypot(dx, dy) / this.radius;
          if (distance <= 1) this.warm(col + dx, row + dy, 1 - distance * 0.65);
        }
      }
    }
    this.pointer = { x, y };
    this.wake();
  }

  private wake() {
    if (this.frame || !this.visible || !this.cells.length || isReduced()) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame((time) => this.tick(time));
  }

  private tick(time: number) {
    this.frame = 0;
    if (isReduced()) return;
    const delta = Math.min(0.05, Math.max(0, (time - this.last) / 1000));
    this.last = time;

    const raining = this.drops.length > 0 && !isPaused();
    let busy = raining;
    const decay = Math.exp(-delta / this.fade);
    for (const cell of this.cells) {
      if (!cell?.heat) continue;
      cell.heat *= decay;
      if (cell.heat < COLD) cell.heat = 0;
      else busy = true;
    }

    if (raining) {
      for (const drop of this.drops) {
        const before = Math.floor(drop.y);
        drop.y += drop.speed * delta;
        for (let row = before + 1; row <= Math.floor(drop.y); row++) this.warm(drop.col, row, 0.8);
        if (drop.y > this.rows + 4) this.resetDrop(drop);
      }
    }

    this.paint();
    if (busy && this.visible) this.frame = requestAnimationFrame((next) => this.tick(next));
  }
}

/** Falling code behind a section. Leaves space around anything marked with `data-keep`. */
export class RainGrid extends CharGrid {
  protected readonly fade = 0.75;
  protected readonly radius = 2.6;
  private blocked: DOMRect[] = [];

  protected layout() {
    const small = this.width < 560;
    this.measureText();
    return {
      cols: Math.round(this.width / (small ? 15 : 18)),
      rows: Math.round(this.height / (small ? 17 : 20)),
      fontSize: small ? 12 : 13.5,
    };
  }

  protected restCell(col: number, row: number) {
    const x = col * this.cellW;
    const y = row * this.cellH;
    const covered = this.blocked.some(
      (box) => x + this.cellW > box.left && x < box.right && y + this.cellH > box.top && y < box.bottom,
    );
    if (covered) return null;

    const rowsToEdge = this.canvas.dataset.fade === "top" ? row + 1 : this.rows - row;
    const alpha = Math.random() < 0.5 ? 0.18 * Math.min(1, rowsToEdge / 6) : 0;
    return { char: randomChar(), alpha };
  }

  protected afterBuild() {
    if (isReduced()) return;
    const count = Math.max(4, Math.round(this.cols / 8));
    this.drops = Array.from({ length: count }, () => this.resetDrop({ col: 0, y: 0, speed: 0 }));
  }

  private measureText() {
    const origin = this.canvas.getBoundingClientRect();
    this.blocked = [];
    for (const element of document.querySelectorAll<HTMLElement>("[data-keep]")) {
      const range = document.createRange();
      range.selectNodeContents(element);
      for (const rect of range.getClientRects()) {
        // "left" also clears the page margin, so no stray characters sit beside the text.
        const left = element.dataset.keep === "left" ? 0 : rect.left - origin.left - 12;
        const top = rect.top - origin.top - 3;
        this.blocked.push(
          new DOMRect(left, top, rect.right - origin.left + 12 - left, rect.height + 6),
        );
      }
    }
  }
}

/** An image drawn in characters, from brightness digits (0 dark, 9 light) made at build time. */
export class ImageGrid extends CharGrid {
  protected readonly fade = 0.9;
  protected readonly radius = 4.2;
  private readonly ramp = "@#8X*=+-. ";
  private readonly lines = (this.canvas.dataset.brightness ?? "").split("|");
  private offset = 0;

  protected layout() {
    const fullCols = this.lines[0].length;
    // Narrow screens show a centred crop; the CSS aspect ratio changes at the same point.
    const cols = matchMedia("(max-width: 499px)").matches ? Math.round(fullCols * 0.68) : fullCols;
    this.offset = Math.floor((fullCols - cols) / 2);
    const rows = this.lines.length;
    return { cols, rows, fontSize: (this.height / rows) * 0.98 };
  }

  protected restCell(col: number, row: number) {
    const brightness = Number(this.lines[row][col + this.offset]);
    const char = this.ramp[brightness];
    const alpha = char === " " ? 0 : 0.1 + 0.9 * Math.pow(1 - brightness / 9, 1.5);
    return { char, alpha };
  }
}
