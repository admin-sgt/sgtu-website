/** Opens a photograph at full size (Viewer.astro). Without JavaScript the link opens the image itself. */
export function photoViewer() {
  const viewer = document.querySelector<HTMLDialogElement>("[data-viewer]");
  if (!viewer) return;
  const items = [...document.querySelectorAll<HTMLAnchorElement>("[data-view]")];
  const img = viewer.querySelector("img")!, title = viewer.querySelector("[data-title]")!, text = viewer.querySelector("[data-text]")!, place = viewer.querySelector("[data-place]")!;
  let at = 0;
  const open = (i: number) => {
    at = (i + items.length) % items.length;
    const a = items[at];
    img.src = a.href; img.alt = a.dataset.alt ?? "";
    title.textContent = a.dataset.title ?? ""; text.textContent = a.dataset.text ?? ""; place.textContent = `${at + 1} of ${items.length}`;
    if (!viewer.open) viewer.showModal();
  };
  items.forEach((a, i) => a.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); }));
  viewer.querySelector("[data-prev]")!.addEventListener("click", () => open(at - 1));
  viewer.querySelector("[data-next]")!.addEventListener("click", () => open(at + 1));
  viewer.querySelector("[data-close]")!.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") open(at - 1); if (e.key === "ArrowRight") open(at + 1); });
  viewer.addEventListener("close", () => { items[at].focus(); img.removeAttribute("src"); });
}
