"use client";

/** Degree finder: stream buttons and search. Every faculty shows until this hydrates. */
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import s from "./page.module.css";

export type FinderCard = {
  slug: string;
  name: string;
  href: string;
  icon: string;
  hue: string;
  stream: string;
  /** Lower-case words the search matches on. */
  keywords: string;
  total: number;
  levels: { label: string; n: number }[];
};
type Props = { streams: { id: string; label: string; count: number }[]; cards: FinderCard[] };

export default function Finder({ streams, cards }: Props) {
  const [ready, setReady] = useState(false);
  const [stream, setStream] = useState(streams[0]?.id ?? "");
  const [query, setQuery] = useState("");
  useEffect(() => setReady(true), []);

  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  // A search looks across both streams, so a medical subject is found from the non-medical tab too.
  const matches = (c: FinderCard) => !ready || (words.length ? words.every((w) => c.keywords.includes(w)) : c.stream === stream);
  const shown = cards.filter(matches).length;

  return (
    <>
      <form className={s["finder-controls"]} role="search" aria-label="Find a faculty" hidden={!ready} onSubmit={(e) => e.preventDefault()}>
        <div className={s.streams} role="group" aria-label="Stream">
          {streams.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === stream} onClick={() => { setStream(x.id); setQuery(""); }}>
              <span>{x.label}</span><span className={s["stream-n"]}>{x.count}</span>
            </button>
          ))}
        </div>
        <label className={s["finder-search"]}>
          <span className="visually-hidden">Search faculties or programmes</span>
          <Icon name="search" size={20} />
          <input type="search" placeholder="Search faculties or programmes, e.g. B.Tech, nursing, MBA" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </form>
      <p className="visually-hidden" aria-live="polite">{ready ? `${shown} ${shown === 1 ? "faculty" : "faculties"} shown` : ""}</p>

      <ul className={s["faculty-cards"]}>
        {cards.map((c) => (
          <li key={c.slug} data-hue={c.hue} hidden={!matches(c)}>
            <a href={c.href}>
              <span className={s["fc-icon"]} aria-hidden="true"><Icon name={c.icon} size={22} /></span>
              <span className={s["fc-name"]}>{c.name}</span>
              {c.total > 0 && (
                <span className={s["fc-meta"]}>
                  {c.total} programmes
                  {c.levels.map((l) => <span key={l.label} className={s["fc-chip"]}>{l.label} {l.n}</span>)}
                </span>
              )}
              <Icon name="arrow-right" size={18} className="fc-arrow" />
            </a>
          </li>
        ))}
      </ul>
      <div className={s["finder-empty"]} hidden={shown > 0}>
        <h3>No matching faculties or programmes</h3>
        <p>Try another word, or switch stream. <a href="/study">Browse every programme</a>.</p>
      </div>
    </>
  );
}
