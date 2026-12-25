/**
 * Client-side behaviour for the tool tree: opening ornaments, moving between
 * cards (buttons, arrow keys, swipe), share links via the URL hash, and
 * remembering which tools a visitor has already opened.
 */

const STORAGE_KEY = "ai-tools:opened";
const SWIPE_MIN_PX = 50;
/** Shared element name: the ornament on the tree becomes the ornament on the card. */
const TRANSITION_NAME = "tool-ornament";

function loadOpened(validIds: string[]): Set<string> {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return new Set(Array.isArray(stored) ? stored.filter((id) => validIds.includes(id)) : []);
  } catch {
    return new Set();
  }
}

function saveOpened(opened: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). Progress just won't persist.
  }
}

export function initToolTree() {
  const scene = document.querySelector<HTMLElement>("[data-tool-scene]");
  const tree = document.querySelector<HTMLElement>("[data-tool-tree]");
  const dialogEl = document.querySelector<HTMLDialogElement>("[data-tool-dialog]");
  if (!scene || !tree || !dialogEl) return;
  const dialog = dialogEl;

  const ornaments = [...tree.querySelectorAll<HTMLButtonElement>("[data-tool-id]")];
  const ids = ornaments.map((ornament) => ornament.dataset.toolId ?? "");
  if (ids.length === 0) return;

  /** The gift is a bonus: it opens like the rest but isn’t part of "x of 12". */
  const counted = ids.filter((_, i) => !("uncounted" in ornaments[i].dataset));

  const cards = ids.map((id) => dialog.querySelector<HTMLElement>(`[data-tool-card="${CSS.escape(id)}"]`));
  const progressCount = scene.querySelector<HTMLElement>("[data-progress-count]");
  const viewport = dialog.querySelector<HTMLElement>("[data-dialog-viewport]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const opened = loadOpened(ids);
  let current = -1;
  let transitioning = false;

  function render() {
    ornaments.forEach((ornament, i) => ornament.classList.toggle("is-open", opened.has(ids[i])));
    const done = counted.filter((id) => opened.has(id)).length;
    if (progressCount) progressCount.textContent = String(done);
    // Until the first card is opened, an arrow shows that ornaments can be clicked.
    scene!.classList.toggle("is-untouched", opened.size === 0);
    scene!.classList.toggle("is-complete", done === counted.length);
  }

  function show(index: number, direction: 1 | -1 | 0 = 0) {
    current = (index + ids.length) % ids.length;
    const card = cards[current];

    cards.forEach((c, i) => {
      if (c) c.hidden = i !== current;
    });

    if (card) {
      card.classList.remove("enter-open", "enter-next", "enter-prev");
      void card.offsetWidth; // restart the entry animation
      card.classList.add(direction === 0 ? "enter-open" : direction > 0 ? "enter-next" : "enter-prev");
      const title = card.querySelector("h2");
      if (title) dialog.setAttribute("aria-labelledby", title.id);
    }

    if (viewport) viewport.scrollTop = 0;
    history.replaceState(null, "", `#${ids[current]}`);

    opened.add(ids[current]);
    saveOpened(opened);
    render();

    // Move focus to the new card's name, unless the visitor is using the dialog's own buttons.
    // Otherwise focus stays on the hidden card and the arrow keys stop working.
    const usingButtons = dialog.open && document.activeElement?.closest("[data-tool-dialog] button");
    if (!dialog.open) dialog.showModal();
    if (!usingButtons) card?.querySelector("h2")?.focus({ preventScroll: true });
  }

  /**
   * Runs `update` while the ornament travels between the tree and the card.
   * Browsers without view transitions (or with reduced motion) just update.
   */
  function travel(index: number, opening: boolean, update: () => void) {
    const onTree = ornaments[index]?.querySelector<HTMLElement>(".ornament-art");
    const onCard = cards[index]?.querySelector<HTMLElement>("[data-card-art]");
    if (!document.startViewTransition || reduceMotion.matches || !onTree || !onCard) {
      update();
      return;
    }

    const [from, to] = opening ? [onTree, onCard] : [onCard, onTree];
    transitioning = true;
    from.style.setProperty("view-transition-name", TRANSITION_NAME);
    const transition = document.startViewTransition(() => {
      from.style.removeProperty("view-transition-name");
      update();
      to.style.setProperty("view-transition-name", TRANSITION_NAME);
    });
    transition.finished.finally(() => {
      from.style.removeProperty("view-transition-name");
      to.style.removeProperty("view-transition-name");
      transitioning = false;
    });
  }

  function open(index: number) {
    if (!transitioning) travel(index, true, () => show(index));
  }

  function close() {
    if (!transitioning && dialog.open) travel(current, false, () => dialog.close());
  }

  function step(direction: 1 | -1) {
    if (!transitioning && ids.length > 1) show(current + direction, direction);
  }

  function openFromHash() {
    const index = ids.indexOf(decodeURIComponent(location.hash.slice(1)));
    if (index !== -1 && index !== current) show(index);
  }

  // Closing a card puts focus back on its ornament. Browsers draw a focus ring there after
  // Escape even if the visitor is using a mouse, so only show it to people tabbing around.
  document.addEventListener("pointerdown", () => tree.setAttribute("data-pointer", ""), true);
  document.addEventListener("keydown", (event) => event.key === "Tab" && tree.removeAttribute("data-pointer"), true);

  ornaments.forEach((ornament, i) => ornament.addEventListener("click", () => open(i)));

  document.querySelectorAll<HTMLAnchorElement>("[data-open-tool]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const index = ids.indexOf(link.dataset.openTool ?? "");
      if (index === -1) return;
      event.preventDefault();
      show(index);
    });
  });

  dialog.querySelector("[data-dialog-close]")?.addEventListener("click", close);
  dialog.querySelector("[data-dialog-prev]")?.addEventListener("click", () => step(-1));
  dialog.querySelector("[data-dialog-next]")?.addEventListener("click", () => step(1));

  // Escape: same exit as the close button.
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  });

  dialog.addEventListener("close", () => {
    current = -1;
    history.replaceState(null, "", location.pathname + location.search);
  });

  // Horizontal swipe between cards on touch screens. Vertical scrolling is left to the browser.
  let swipeStart: { x: number; y: number } | null = null;
  viewport?.addEventListener("pointerdown", (event) => {
    swipeStart = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
  });
  viewport?.addEventListener("pointerup", (event) => {
    if (!swipeStart) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) > SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });
  viewport?.addEventListener("pointercancel", () => {
    swipeStart = null;
  });

  window.addEventListener("hashchange", openFromHash);

  render();
  openFromHash();
}
