"use client";

/**
 * Documents checklist: tick-off progress, remembered on this device, and a
 * button that prints just the checklist. Without JavaScript it is a plain
 * list of checkboxes.
 */
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { cx } from "@/lib/cx";
import s from "./page.module.css";

const key = "sgtu-admissions-docs";

export default function Documents({ documents }: { documents: string[] }) {
  const ids = documents.map((_, i) => `doc-${i}`);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    let saved: unknown = [];
    try { saved = JSON.parse(localStorage.getItem(key) ?? "[]"); } catch { /* storage unavailable */ }
    setDone(Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string") : []);
    setReady(true);

    const afterPrint = () => document.documentElement.classList.remove("print-docs");
    window.addEventListener("afterprint", afterPrint);
    return () => window.removeEventListener("afterprint", afterPrint);
  }, []);

  const checked = ids.filter((id) => done.includes(id));
  const toggle = (id: string, on: boolean) => {
    const next = ids.filter((d) => (d === id ? on : done.includes(d)));
    setDone(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* storage unavailable */ }
  };

  return (
    <div className={cx("wrap-wide", s["docs-grid"])}>
      <div>
        <h2 id="docs-title">What to <em>bring</em>.</h2>
        <p className={s["docs-text"]}>Bring these to counselling or when you confirm your seat. Tick them off as you go, or print the list.</p>
        <div className={s["docs-progress"]} hidden={!ready} data-done={checked.length === ids.length ? "" : undefined}>
          <p><strong>{checked.length}</strong> of {documents.length} ready</p>
          <span className={s["docs-bar"]} aria-hidden="true"><span style={{ inlineSize: `${(checked.length / ids.length) * 100}%` }} /></span>
        </div>
        <button
          type="button"
          className={s["docs-print"]}
          hidden={!ready}
          onClick={() => {
            document.documentElement.classList.add("print-docs");
            window.print();
          }}
        >
          <Icon name="download" size={18} /> Print the checklist
        </button>
      </div>
      <ul className={s["docs-list"]}>
        {documents.map((d, i) => (
          <li key={ids[i]}>
            <input type="checkbox" id={ids[i]} checked={done.includes(ids[i])} onChange={(e) => toggle(ids[i], e.target.checked)} />
            <label htmlFor={ids[i]}>{d}</label>
          </li>
        ))}
      </ul>
    </div>
  );
}
