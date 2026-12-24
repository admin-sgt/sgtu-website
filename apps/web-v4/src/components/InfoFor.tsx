"use client";

/** "Info for" dropdown in the masthead: toggles, and closes on Escape, an outside click or focus leaving. */
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { infoFor, infoForOther } from "@/data/menu";
import s from "./Header.module.css";

type Item = { href: string; icon: string; label: string; hint: string };

const Row = ({ l, className }: { l: Item; className?: string }) => (
  <a className={className} href={l.href}>
    <span className={s["info-ico"]} aria-hidden="true"><Icon name={l.icon} size={18} /></span>
    <span className={s["info-text"]}><strong>{l.label}</strong><span>{l.hint}</span></span>
    <Icon name="arrow-right" size={16} className="info-arrow" />
  </a>
);

export default function InfoFor() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  return (
    <div
      className={s["info-for"]}
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) { setOpen(false); btn.current?.focus(); }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button type="button" ref={btn} className={s["info-btn"]} aria-expanded={open} aria-controls="info-for-list" onClick={() => setOpen(!open)}>
        <Icon name="compass" size={18} className="info-icon" />
        <span>Info for</span>
        <Icon name="chevron-down" size={18} className="chev" />
      </button>
      <div id="info-for-list" className={s["info-list"]} hidden={!open}>
        <p className={s["info-head"]}><strong>Quick links</strong> Choose who you are and go straight to what you need.</p>
        <ul>
          {infoFor.map((l) => <li key={l.href}><Row l={l} /></li>)}
        </ul>
        <Row l={infoForOther} className={s["info-other"]} />
      </div>
    </div>
  );
}
