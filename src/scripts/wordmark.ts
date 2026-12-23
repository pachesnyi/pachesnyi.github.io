import { randomChar } from "./canvas";
import { isPaused, isReduced } from "./motion";

const STEP_MS = 45;

/** Runs the letters of the name through code characters, then settles them left to right. */
export async function startWordmark(link: HTMLElement) {
  const name = link.querySelector<HTMLElement>("[data-wordmark]");
  if (!name) return;
  const text = [...(name.textContent ?? "")];
  const letters = text.map((char) => {
    const letter = document.createElement("span");
    letter.textContent = char;
    return letter;
  });
  name.replaceChildren(...letters);
  let running = false;

  function scramble() {
    if (running || isReduced() || isPaused()) return;
    running = true;
    // Lock the widths first so neighbouring letters don't shift.
    const widths = letters.map((letter) => letter.getBoundingClientRect().width);
    letters.forEach((letter, index) => (letter.style.width = `${widths[index]}px`));
    const start = performance.now();
    let lastSwap = 0;

    requestAnimationFrame(function step(now) {
      const progress = (now - start) / STEP_MS;
      const swap = now - lastSwap > STEP_MS;
      if (swap) lastSwap = now;
      letters.forEach((letter, index) => {
        if (text[index] === " ") return;
        const settled = progress > 5 + index;
        if (settled) letter.textContent = text[index];
        else if (swap && progress > index * 0.35) letter.textContent = randomChar();
        letter.classList.toggle("is-lit", !settled && progress > index * 0.35);
      });
      if (progress < 6 + text.length) {
        requestAnimationFrame(step);
        return;
      }
      letters.forEach((letter) => letter.removeAttribute("style"));
      running = false;
    });
  }

  link.addEventListener("pointerenter", scramble);
  link.addEventListener("focus", scramble);
  await document.fonts.ready;
  if (document.querySelector("[data-rain]")) scramble();
}
