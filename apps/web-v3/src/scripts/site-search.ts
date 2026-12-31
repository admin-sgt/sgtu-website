/**
 * The site's own search, for any form with
 *   input[name="q"] (role="combobox"), [data-drop] holding a ul[role="listbox"]
 *   and [data-none], [data-say] (aria-live), and optionally select[name="level"].
 *
 * As the visitor types it lists matching programmes, schools and pages from
 * /search-index.json (fetched on first use, once a page). Submitting opens the
 * programme finder (/study) with the same words when a programme matches,
 * otherwise the best matching school or page. Matching: smart-search.ts.
 */
import { normalise, searchText } from "./programme-search";
import { createSearch } from "./smart-search";

type Kind = "programme" | "school" | "page";
type Item = { kind: Kind; label: string; note: string; href: string; level: string; text: string; title: string };
type Index = {
  schools: { name: string; url: string }[];
  programmes: { name: string; degree: string; subject: string; level: string; faculty: string; specialisations?: string[]; url: string }[];
  pages: { title: string; url: string }[];
};

const item = (kind: Kind, label: string, href: string, note: string, level = "", text = normalise(label)): Item =>
  ({ kind, label, note, href, level, title: ` ${normalise(label)} `, text: ` ${text} ` });

function prepare(d: Index) {
  const names = new Set(d.schools.map((s) => s.name));
  // One entry for each address, found by any of the titles the menus give it.
  const pages = new Map<string, string[]>();
  for (const p of d.pages) if (!names.has(p.title)) pages.set(p.url, [...(pages.get(p.url) ?? []), p.title]);
  const items = [
    ...d.schools.map((s) => item("school", s.name, s.url, "School")),
    ...d.programmes.map((p) => item("programme", `${p.degree} ${p.subject}`, p.url, p.level, p.level,
      searchText({ degree: p.degree, subject: p.subject, name: p.name, extra: [p.faculty, p.level, ...(p.specialisations ?? [])] }))),
    ...[...pages].map(([url, titles]) => item("page", titles[0], url, "Page", "", normalise(titles.join(" ")))),
  ];
  return { items, ask: createSearch(items.map((i) => i.text)) };
}

let index: Promise<ReturnType<typeof prepare>> | undefined;
const load = () => (index ??= fetch("/search-index.json")
  .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
  .then(prepare)
  .catch((e) => { index = undefined; throw e; }));

/** Everything that has all the words; if nothing does, whatever has the most of them. Best first. */
async function search(typed: string, level: string) {
  const { items, ask } = await load();
  const query = ask(typed);
  const scored = items
    .filter((i) => !level || i.kind !== "programme" || i.level === level)
    .map((i) => { const { hits, weight } = query.score(i.text, i.title); return { i, hits, rank: weight + (i.kind === "school" ? 0.3 : 0) }; })
    .filter((x) => x.hits);
  const best = Math.max(0, ...scored.map((x) => x.hits));
  const found = scored.filter((x) => x.hits === best).sort((a, b) => b.rank - a.rank).map((x) => x.i);
  return { found, all: best === query.words, generic: query.generic };
}

/** Opens an address, also when it is the one already open (the menu would otherwise just stay in front of it). */
function go(href: string) {
  const to = new URL(href, location.href);
  const same = to.origin === location.origin && to.pathname === location.pathname && to.search === location.search;
  location.href = to.href;
  if (same) location.reload();
}

export function attachSearch(form: HTMLFormElement) {
  const input = form.querySelector<HTMLInputElement>('input[name="q"]')!;
  const level = form.querySelector<HTMLSelectElement>('select[name="level"]');
  const drop = form.querySelector<HTMLElement>("[data-drop]")!;
  const list = drop.querySelector<HTMLUListElement>("ul")!;
  const none = drop.querySelector<HTMLElement>("[data-none]")!;
  const say = form.querySelector<HTMLElement>("[data-say]")!;
  const levelName = () => (level?.value ? level.selectedOptions[0].text : "");

  let shown: Item[] = [];
  let active = -1;
  let turn = 0;
  const close = () => { turn++; drop.hidden = true; active = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };

  const render = async () => {
    const mine = ++turn;
    if (normalise(input.value).replace(/ /g, "").length < 2) { close(); say.textContent = ""; return; }
    let found: Item[];
    try { found = (await search(input.value, levelName())).found; } catch { return; } // the form still opens /study
    if (mine !== turn) return;
    shown = found.slice(0, 7);
    active = -1;
    input.removeAttribute("aria-activedescendant");
    list.replaceChildren(...shown.map((o, n) => {
      const li = document.createElement("li"), name = document.createElement("b"), note = document.createElement("small");
      li.id = `${list.id}-${n}`;
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      name.textContent = o.label;
      note.textContent = o.note;
      li.append(name, note);
      li.addEventListener("mousedown", (e) => e.preventDefault());
      li.addEventListener("click", () => go(o.href));
      return li;
    }));
    none.hidden = shown.length > 0;
    drop.hidden = false;
    input.setAttribute("aria-expanded", String(shown.length > 0));
    say.textContent = shown.length ? `${shown.length} suggestions` : none.textContent;
  };

  const move = (to: number) => {
    const items = [...list.children] as HTMLElement[];
    if (!items.length) return;
    active = (to + items.length) % items.length;
    items.forEach((li, n) => li.setAttribute("aria-selected", String(n === active)));
    input.setAttribute("aria-activedescendant", items[active].id);
  };

  input.addEventListener("focus", () => { load().catch(() => {}); });
  input.addEventListener("input", render);
  input.addEventListener("blur", close);
  level?.addEventListener("change", () => input.focus());
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (drop.hidden) render(); else move(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(active < 0 ? -1 : active - 1); }
    else if (e.key === "Escape" && !drop.hidden) { e.preventDefault(); e.stopPropagation(); close(); } // the suggestions first, then the menu around them
    else if (e.key === "Enter" && active >= 0 && !drop.hidden) { e.preventDefault(); go(shown[active].href); }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    const study = (words: string) => {
      const p = new URLSearchParams();
      if (words) p.set("q", words);
      if (level?.value) p.set("level", level.value);
      return `/study${p.size ? `?${p}` : ""}#programmes`;
    };
    if (!q) { if (level) go(study("")); else input.focus(); return; }
    let result: Awaited<ReturnType<typeof search>>;
    try { result = await search(q, levelName()); } catch { go(study(q)); return; }
    const { found, all, generic } = result;
    if (generic) { go(study("")); return; }
    if (!found.length) { render(); return; }
    // The finder when a programme answers best; otherwise the page or school that does.
    const programmesFirst = all && found.some((x) => x.kind === "programme") && found[0].kind !== "page";
    go(programmesFirst ? study(q) : found[0].href);
  });
}
