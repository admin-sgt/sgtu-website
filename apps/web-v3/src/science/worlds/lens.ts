const root = document.querySelector<HTMLElement>("[data-departments]")!;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

for (const panel of root.querySelectorAll("article")) {
  const frame = panel.querySelector("figure")!;
  const photo = frame.querySelector("img")!;
  const sourceWidth = Number(photo.getAttribute("width"));
  const sourceHeight = Number(photo.getAttribute("height"));
  const lens = frame.querySelector<HTMLElement>(".lens")!;
  const zoom = lens.querySelector("img")!;
  const details = [...panel.querySelectorAll<HTMLElement>("[data-x]")];
  const counter = panel.querySelector("[data-counter]")!;
  let current = 0;
  let offsetX = 0, offsetY = 0, radius = 0;
  const power = 1.8;

  function inspect(x: number, y: number, maxY = frame.clientHeight) {
    const left = clamp(x - radius, 0, frame.clientWidth - radius * 2);
    const top = clamp(Math.min(y, maxY) - radius, 0, frame.clientHeight - radius * 2);
    lens.style.transform = `translate(${left}px,${top}px)`;
    // Keep the point under the pointer fixed, including near the photo edges.
    const dx = (offsetX - x) * power + x - left;
    const dy = (offsetY - y) * power + Math.min(y, maxY) - top;
    zoom.style.transform = `translate(${dx}px,${dy}px)`;
  }

  function focusDetail() {
    const w = frame.clientWidth, h = frame.clientHeight;
    if (!w || !h) return;
    const item = details[current]!;
    // Pan the cover crop to keep the selected object visible on any aspect ratio.
    const scale = Math.max(w / sourceWidth, h / sourceHeight);
    const width = sourceWidth * scale, height = sourceHeight * scale;
    const x = width * Number(item.dataset.x) / 100;
    const y = height * Number(item.dataset.y) / 100;
    offsetX = clamp(w / 2 - x, w - width, 0);
    offsetY = clamp(h / 2 - y, h - height, 0);
    radius = Math.min(155, Math.min(w, h) * .205);
    photo.style.width = width + "px";
    photo.style.height = height + "px";
    photo.style.transform = `translate(${offsetX}px,${offsetY}px)`;
    lens.style.width = lens.style.height = radius * 2 + "px";
    zoom.style.width = width * power + "px";
    zoom.style.height = height * power + "px";
    // Keep guided close-ups above the fixed help buttons on side-by-side layouts.
    const stacked = frame.clientWidth === panel.clientWidth;
    const maxY = stacked ? h : h - Math.min(84, h * .3) - radius;
    inspect(x + offsetX, y + offsetY, maxY);
    frame.classList.add("ready");
  }

  new ResizeObserver(focusDetail).observe(frame);
  for (const button of panel.querySelectorAll<HTMLButtonElement>("[data-step]")) {
    button.addEventListener("click", () => {
      current = (current + Number(button.dataset.step) + details.length) % details.length;
      details.forEach((item, i) => item.hidden = i !== current);
      counter.textContent = `${current + 1} / ${details.length}`;
      focusDetail();
    });
  }

  function move(event: PointerEvent) {
    if (!frame.hasPointerCapture(event.pointerId)) return;
    const rect = frame.getBoundingClientRect();
    inspect(clamp(event.clientX - rect.left, 0, rect.width), clamp(event.clientY - rect.top, 0, rect.height));
  }
  frame.addEventListener("pointerdown", event => {
    if (event.button || !event.isPrimary) return;
    frame.setPointerCapture(event.pointerId);
    frame.classList.add("drag");
    move(event);
  });
  frame.addEventListener("pointermove", move);
  frame.addEventListener("lostpointercapture", () => frame.classList.remove("drag"));
}

export {};
