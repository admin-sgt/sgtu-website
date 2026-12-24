"use client";

/**
 * Horizontal scroller: a scroll-snapping row of cards with previous and next
 * buttons. Works with touch, trackpad and keyboard (the row is focusable).
 * Pass <li> items as children.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";
import s from "./Scroller.module.css";

type Props = { label: string; tone?: "light" | "dark"; size?: "card" | "tile"; nav?: "top" | "sides"; children: ReactNode };

export default function Scroller({ label, tone = "light", size = "card", nav = "top", children }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current!;
    const update = () => setEnds({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: number) => {
    const el = track.current!;
    const step = Math.max(el.clientWidth * 0.8, 240) * dir;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={s.scroller} data-tone={tone} data-size={size} data-nav={nav}>
      <div className={s["scroller-nav"]}>
        <button type="button" disabled={ends.start} onClick={() => move(-1)} aria-label={`Previous: ${label}`}><Icon name="arrow-left" size={20} /></button>
        <button type="button" disabled={ends.end} onClick={() => move(1)} aria-label={`Next: ${label}`}><Icon name="arrow-right" size={20} /></button>
      </div>
      <ul className={s["scroller-track"]} aria-label={label} tabIndex={0} ref={track}>
        {children}
      </ul>
    </div>
  );
}
