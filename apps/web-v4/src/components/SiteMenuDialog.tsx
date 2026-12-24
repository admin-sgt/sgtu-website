"use client";

/**
 * The interactive parts of <SiteMenu>: the dialog shell with its rail of tabs,
 * the story-card tabs and the A-Z filter. The content of each panel is
 * rendered on the server and passed in.
 */
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Icon from "./Icon";
import type { MenuLink } from "@/data/menu";
import s from "./SiteMenu.module.css";

const tabs = [
  { id: "main", label: "Main menu", short: "Menu", icon: "menu" },
  { id: "search", label: "Search", short: "Search", icon: "search" },
  { id: "tools", label: "Tools & resources", short: "Tools", icon: "tools" },
  { id: "az", label: "A-Z index", short: "A-Z", icon: "index" },
] as const;
export type MenuTab = (typeof tabs)[number]["id"];

/** Accessible tabs: arrow keys, Home and End move the selection and the focus. */
function useTabKeys<T extends string>(ids: readonly T[], select: (id: T) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: KeyboardEvent) => {
    const i = refs.current.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const next = ({ ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 } as Record<string, number>)[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = (next + ids.length) % ids.length;
    select(ids[to]);
    refs.current[to]?.focus();
  };
  return { refs, onKeyDown };
}

type Props = { stories: ReactNode; panels: Record<MenuTab, ReactNode> };

/** The modal dialog. Opened by any [data-menu-open="main|search|tools|az"] element in the document. */
export default function SiteMenuDialog({ stories, panels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<MenuTab>("main");
  const keys = useTabKeys(tabs.map((t) => t.id), setActive);

  useEffect(() => {
    const el = dialog.current!;
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element).closest<HTMLElement>("[data-menu-open]");
      if (!btn) return;
      const tab = (btn.dataset.menuOpen || "main") as MenuTab;
      // The panel must be on screen before it can take focus.
      flushSync(() => setActive(tab));
      if (!el.open) el.showModal();
      document.documentElement.classList.add("menu-open");
      // Search goes straight to the search box; other tabs focus their tab.
      const target = el.querySelector<HTMLElement>(tab === "search" ? "#menu-search-full" : `#menu-tab-${tab}`);
      target?.focus();
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.documentElement.classList.remove("menu-open");
    };
  }, []);

  return (
    <dialog
      id="site-menu"
      ref={dialog}
      className={s["site-menu"]}
      aria-label="Menu and search"
      data-active={active}
      onClose={() => document.documentElement.classList.remove("menu-open")}
      // A click on the backdrop area (outside the layout) closes the menu.
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      <div className={s.layout}>
        {/* 1. Story cards */}
        {stories}

        {/* 2. Tab rail */}
        <div className={s.rail} role="tablist" aria-label="Menu sections" aria-orientation="vertical" onKeyDown={keys.onKeyDown}>
          {tabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`menu-tab-${t.id}`}
              aria-controls={`menu-${t.id}`}
              aria-selected={t.id === active}
              tabIndex={t.id === active ? 0 : -1}
              ref={(el) => { keys.refs.current[i] = el; }}
              onClick={() => setActive(t.id)}
            >
              <span className={s["rail-label"]}><span className={s.long}>{t.label}</span><span className={s.short} aria-hidden="true">{t.short}</span></span>
              <Icon name={t.icon} size={28} />
            </button>
          ))}
        </div>

        {/* 3. Panels */}
        <div className={s.panels}>
          <button type="button" className={s.close} aria-label="Close menu" onClick={() => dialog.current?.close()}>
            <Icon name="close" size={32} />
          </button>
          {tabs.map((t) => (
            <div key={t.id} className={s.panel} id={`menu-${t.id}`} role="tabpanel" aria-labelledby={`menu-tab-${t.id}`} tabIndex={-1} hidden={t.id !== active}>
              {panels[t.id]}
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}

/** Story cards: one panel per story type, with the tabs (News / Events / Today / Stories) below. */
export function StoryTabs({ sections }: { sections: { id: string; label: string; content: ReactNode }[] }) {
  const [selected, setSelected] = useState(sections[0].id);
  const keys = useTabKeys(sections.map((x) => x.id), setSelected);
  return (
    <>
      {sections.map((x) => (
        <div key={x.id} className={s["story-panel"]} id={`story-${x.id}`} role="tabpanel" aria-labelledby={`story-tab-${x.id}`} hidden={x.id !== selected}>
          {x.content}
        </div>
      ))}
      <div className={s["story-tabs"]} role="tablist" aria-label="Story type" onKeyDown={keys.onKeyDown}>
        {sections.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`story-tab-${x.id}`}
            aria-controls={`story-${x.id}`}
            aria-selected={x.id === selected}
            tabIndex={x.id === selected ? 0 : -1}
            ref={(el) => { keys.refs.current[i] = el; }}
            onClick={() => setSelected(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
    </>
  );
}

/** A-Z index with a filter box: letters with no matching link hide. */
export function AzIndex({ groups }: { groups: { letter: string; links: MenuLink[] }[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const match = (l: MenuLink) => !q || l.label.toLowerCase().includes(q);
  const shown = groups.reduce((n, g) => n + g.links.filter(match).length, 0);
  return (
    <>
      <div className={s["az-filter"]}>
        <label className="visually-hidden" htmlFor="az-filter">Filter the A-Z index</label>
        <input id="az-filter" type="search" placeholder="Type to filter" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        <span className={s["az-filter-icon"]} aria-hidden="true"><Icon name="filter" size={22} /></span>
      </div>
      <p className={s["az-status"]} role="status">{shown === 1 ? "1 link" : shown ? `${shown} links` : "No links match. Try the Search tab."}</p>
      <div className={s["az-list"]}>
        {groups.map((g) => (
          <section key={g.letter} className={s["az-group"]} hidden={!g.links.some(match)}>
            <h3>{g.letter}</h3>
            <ul className={s["plain-links"]}>
              {g.links.map((l, i) => <li key={i} hidden={!match(l)}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
