/** Shared motion state: the pause button, the OS reduced-motion setting, and theme changes. */
const KEY = "motion";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const listeners = new Set<() => void>();

let paused = localStorage.getItem(KEY) === "paused";

export const isReduced = () => reduced.matches;
export const isPaused = () => paused;

export function setPaused(value: boolean) {
  paused = value;
  localStorage.setItem(KEY, value ? "paused" : "playing");
  listeners.forEach((notify) => notify());
}

export function onMotionChange(notify: () => void) {
  listeners.add(notify);
}

export function onReducedChange(notify: () => void) {
  reduced.addEventListener("change", notify);
}

export function onThemeChange(notify: () => void) {
  document.addEventListener("themechange", notify);
}
