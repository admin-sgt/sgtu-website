"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/**
 * ARIA tabs. Arrow keys (left/right, or up/down for a vertical list), Home and
 * End move between tabs. Until the page hydrates `ready` is false and every
 * panel stays visible, so the content works without JavaScript.
 *
 *   const t = useTabs(items.length);
 *   <div role="tablist" hidden={!t.ready}>
 *     {items.map((x, i) => <button key={x.id} {...t.tab(i, `panel-${x.id}`)}>{x.label}</button>)}
 *   </div>
 *   {items.map((x, i) => <div key={x.id} id={`panel-${x.id}`} role="tabpanel" {...t.panel(i)}>…</div>)}
 */
export function useTabs(count: number, opts: { initial?: number; vertical?: boolean; onSelect?: (i: number) => void } = {}) {
  const { initial = 0, vertical = false, onSelect } = opts;
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(initial);
  const tabs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => setReady(true), []);

  const select = (i: number, focus = false) => {
    setSelected(i);
    if (focus) tabs.current[i]?.focus();
    onSelect?.(i);
  };

  const tab = (i: number, panelId: string) => ({
    role: "tab" as const,
    type: "button" as const,
    "aria-controls": panelId,
    "aria-selected": i === selected,
    tabIndex: i === selected ? 0 : -1,
    ref: (el: HTMLElement | null) => { tabs.current[i] = el; },
    onClick: () => select(i),
    onKeyDown: (e: KeyboardEvent) => {
      const next = vertical ? "ArrowDown" : "ArrowRight";
      const prev = vertical ? "ArrowUp" : "ArrowLeft";
      const to = ({ [next]: (i + 1) % count, [prev]: (i - 1 + count) % count, Home: 0, End: count - 1 } as Record<string, number>)[e.key];
      if (to !== undefined) { e.preventDefault(); select(to, true); }
    },
  });
  const panel = (i: number) => ({ hidden: ready && i !== selected });

  return { ready, selected, select, tab, panel };
}
