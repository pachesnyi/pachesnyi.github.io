/**
 * Light snow behind the tree, and behind the ornament on an open card. Each canvas
 * only runs while it can be seen, and never for visitors who prefer reduced motion.
 */

/** One flake per this many square pixels, within the limits below. */
const AREA_PER_FLAKE = 17000;
const MIN_FLAKES = 18;
const MAX_FLAKES = 70;
/** Snow fades out this many pixels before the small text, where a flake looks like a stray full stop. */
const TEXT_FADE = 36;

interface Flake {
  x: number;
  y: number;
  r: number;
  /** Pixels per second. Bigger flakes are nearer, so they fall faster. */
  speed: number;
  alpha: number;
  phase: number;
}

export function initSnowfall() {
  document.querySelectorAll<HTMLCanvasElement>("[data-snowfall]").forEach(snow);
}

function snow(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  /** Set for the scene, which an open card covers. */
  const dialog =
    "behindDialog" in canvas.dataset ? document.querySelector<HTMLDialogElement>("[data-tool-dialog]") : null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let flakes: Flake[] = [];
  let text: { left: number; right: number; top: number; bottom: number } | null = null;
  let onScreen = false;
  let frame = 0;
  let last = 0;

  const makeFlake = (): Flake => {
    const near = Math.random();
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + near * 1.9,
      speed: 16 + near * 24,
      alpha: 0.3 + near * 0.4,
      phase: Math.random() * Math.PI * 2,
    };
  };

  function resize() {
    // Hidden cards have no size. Keep their flakes for next time.
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const oldWidth = width || canvas.clientWidth;
    const oldHeight = height || canvas.clientHeight;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = "#fff6e4";

    const box = canvas.getBoundingClientRect();
    const areas = [...(canvas.parentElement?.querySelectorAll(".scene__intro, .scene__progress") ?? [])].map((el) => el.getBoundingClientRect());
    text = areas.length === 0 ? null : {
      left: Math.min(...areas.map((a) => a.left)) - box.left,
      right: Math.max(...areas.map((a) => a.right)) - box.left,
      top: Math.min(...areas.map((a) => a.top)) - box.top,
      bottom: Math.max(...areas.map((a) => a.bottom)) - box.top,
    };

    for (const flake of flakes) {
      flake.x *= width / oldWidth;
      flake.y *= height / oldHeight;
    }
    const count = Math.max(MIN_FLAKES, Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE)));
    flakes.length = Math.min(flakes.length, count);
    while (flakes.length < count) flakes.push(makeFlake());
  }

  /** 0 on the text, rising to 1 at TEXT_FADE pixels away from it. */
  function clearOfText({ x, y }: Flake) {
    if (!text) return 1;
    const dx = Math.max(text.left - x, 0, x - text.right);
    const dy = Math.max(text.top - y, 0, y - text.bottom);
    return Math.min(1, Math.max(0, Math.hypot(dx, dy) - 6) / TEXT_FADE);
  }

  function draw(now: number) {
    // After a pause, carry on from where the snow was instead of jumping ahead.
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      flake.y += flake.speed * dt;
      flake.x += (Math.sin(now / 1800 + flake.phase) * 7 + 5) * dt;
      if (flake.y > height + 4) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + 4) flake.x = -4;
      ctx.globalAlpha = flake.alpha * clearOfText(flake);
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  }

  function update() {
    const run = onScreen && !reduceMotion.matches && !dialog?.open;
    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    if (reduceMotion.matches) ctx.clearRect(0, 0, width, height);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);
  if (dialog) new MutationObserver(update).observe(dialog, { attributeFilter: ["open"] });
  reduceMotion.addEventListener("change", update);
}
