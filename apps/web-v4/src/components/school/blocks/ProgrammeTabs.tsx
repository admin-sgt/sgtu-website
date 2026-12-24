"use client";

/**
 * The level tabs of the Programmes block. The panels' content is rendered on
 * the server and passed in; every panel shows until the page hydrates.
 */
import type { ReactNode } from "react";
import { useTabs } from "@/hooks/useTabs";
import s from "./Programmes.module.css";

type Props = { id: string; tabs: { id: string; label: string; hue: string; count: number }[]; panels: ReactNode[] };

export default function ProgrammeTabs({ id, tabs, panels }: Props) {
  const t = useTabs(tabs.length);
  return (
    <div className={s.prog} data-js={t.ready ? "" : undefined}>
      <div className={s["prog-tabs"]} role="tablist" aria-label="Level of study" hidden={!t.ready}>
        {tabs.map((g, i) => (
          <button key={g.id} id={`${id}-tab-${g.id}`} data-hue={g.hue} {...t.tab(i, `${id}-${g.id}`)}>
            {g.label}<span className={s.count}>{g.count}</span>
          </button>
        ))}
      </div>
      {tabs.map((g, i) => (
        <section key={g.id} className={s["prog-panel"]} id={`${id}-${g.id}`} role="tabpanel" aria-labelledby={`${id}-tab-${g.id}`} data-hue={g.hue} {...t.panel(i)}>
          {panels[i]}
        </section>
      ))}
    </div>
  );
}
