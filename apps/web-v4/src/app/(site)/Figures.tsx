"use client";

/** "A university at scale": the figures roll up from zero when they come into view. */
import { useEffect, useRef, useState } from "react";
import s from "./page.module.css";

type Figure = { label: string; value: string };

const fmt = new Intl.NumberFormat("en-IN");
const DURATION = 1200;

export default function Figures({ figures }: { figures: Figure[] }) {
  const list = useRef<HTMLDListElement>(null);
  /** Progress of the roll, 0 to 1; null until it starts (and for reduced motion). */
  const [t, setT] = useState<number | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let frame = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / DURATION);
        setT(p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(list.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const text = (value: string) => {
    const m = value.trim().match(/^([^\d]*)([\d,]+)(.*)$/);
    if (t === null || t >= 1 || !m) return value;
    const eased = 1 - Math.pow(1 - t, 3);
    return `${m[1]}${fmt.format(Math.round(Number(m[2].replace(/,/g, "")) * eased))}${m[3]}`;
  };

  return (
    <dl className={s.figures} ref={list}>
      {figures.map((f) => (
        <div key={f.label}><dt>{f.label}</dt><dd aria-label={t === null ? undefined : f.value}>{text(f.value)}</dd></div>
      ))}
    </dl>
  );
}
