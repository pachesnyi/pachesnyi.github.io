import { ImageGrid, RainGrid } from "./char-grid";
import { isPaused, setPaused } from "./motion";
import { startScenes } from "./scenes";
import { startWordmark } from "./wordmark";

const root = document.documentElement;
const all = <T extends Element>(selector: string) => [...document.querySelectorAll<T>(selector)];

const themeButton = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const pauseButton = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");

function syncButtons() {
  themeButton?.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  pauseButton?.setAttribute("aria-pressed", String(isPaused()));
}

themeButton?.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim());
  document.dispatchEvent(new Event("themechange"));
  syncButtons();
});

pauseButton?.addEventListener("click", () => {
  setPaused(!isPaused());
  syncButtons();
});

syncButtons();

const brand = document.querySelector<HTMLElement>("[data-brand]");
if (brand) startWordmark(brand);

all<HTMLCanvasElement>("[data-rain]").forEach((canvas) => new RainGrid(canvas).start());
all<HTMLCanvasElement>("[data-brightness]").forEach((canvas) => new ImageGrid(canvas).start());

const scene = document.querySelector<HTMLCanvasElement>("[data-scenes]");
if (scene) startScenes(scene, all<HTMLElement>("[data-scene-item]"));
