"use client";

/** Routes in, by level: tabs once the page hydrates; every panel shows without JavaScript. */
import Icon from "@/components/Icon";
import { useTabs } from "@/hooks/useTabs";
import type { Route } from "@/data/admissions";
import s from "./page.module.css";

const routeHues: Record<string, string> = { ug: "cyan", pg: "magenta", medical: "mint", phd: "gold" };

export default function Routes({ routes }: { routes: Route[] }) {
  const t = useTabs(routes.length);
  return (
    <div className={s.routes}>
      <div className={s["route-tabs"]} role="tablist" aria-label="Level of study" hidden={!t.ready}>
        {routes.map((r, i) => (
          <button key={r.id} id={`route-tab-${r.id}`} data-hue={routeHues[r.id]} {...t.tab(i, `route-${r.id}`)}>{r.label}</button>
        ))}
      </div>
      {routes.map((r, i) => (
        <article key={r.id} className={s.route} id={`route-${r.id}`} data-hue={routeHues[r.id]} role="tabpanel" aria-labelledby={`route-tab-${r.id}`} tabIndex={0} {...t.panel(i)}>
          <div>
            <p className={s["route-label"]}>{r.label}</p>
            <h3>{r.title}</h3>
            <p className={s["route-text"]}>{r.text}</p>
          </div>
          <ul className={s["route-points"]}>{r.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
          <ul className={s["route-links"]}>{r.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>
        </article>
      ))}
    </div>
  );
}
