"use client";

/**
 * The links of the school menu. Watches the blocks they point to and marks the
 * link for the first one on screen, keeping it in view in the scrolling row.
 */
import { useEffect, useRef, useState } from "react";

type Props = { items: { id: string; label: string }[] };

export default function SchoolNavLinks({ items }: Props) {
  // undefined until the first observation, as in v3: no aria-current before the script has run
  const [current, setCurrent] = useState<string | null | undefined>(undefined);
  const links = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    const ids = items.map((i) => i.id);
    const visible = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
      const first = ids.find((id) => visible.has(id));
      setCurrent(first ?? null);
      if (first) links.current.get(first)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { rootMargin: "-40% 0px -55% 0px" });
    for (const id of ids) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, [items]);

  return (
    <ul>
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            aria-current={current === undefined ? undefined : current === it.id ? "true" : "false"}
            ref={(el) => { if (el) links.current.set(it.id, el); else links.current.delete(it.id); }}
          >
            {it.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
