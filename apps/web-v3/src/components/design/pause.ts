/** Shows a part's pause button (Pause.astro). Pressing it marks the part as held, or lets it go on, and the button says which comes next. */
export function pauseButton(part: HTMLElement, changed = (_held: boolean) => {}) {
  const button = part.querySelector<HTMLButtonElement>("[data-pause]")!;
  button.addEventListener("click", () => {
    const held = part.toggleAttribute("data-held");
    button.setAttribute("aria-label", `${held ? "Play" : "Pause"} ${button.dataset.pause}`);
    changed(held);
  });
  button.hidden = false;
}
