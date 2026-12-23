const CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789{}[]()<>=+-*/;:#$&|!?";

export const randomChar = () => CODE[Math.floor(Math.random() * CODE.length)];

export const cssColor = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Astro hashes font family names, so read the resolved one instead of hardcoding it. */
export const canvasFont = (weight: number, size: number) =>
  `${weight} ${size}px ${getComputedStyle(document.body).fontFamily}`;

/** Sizes a canvas for the device pixel ratio and returns a context that draws in CSS pixels. */
export function sizeCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  return ctx;
}

/** Calls back once fonts are ready, then again whenever the element's width changes. */
export async function onResize(element: HTMLElement, callback: () => void) {
  await document.fonts.ready;
  let width = 0;
  new ResizeObserver(() => {
    if (element.offsetWidth === width) return;
    width = element.offsetWidth;
    callback();
  }).observe(element);
}

export function onVisibility(element: HTMLElement, callback: (visible: boolean) => void) {
  new IntersectionObserver(([entry]) => callback(entry.isIntersecting)).observe(element);
}
