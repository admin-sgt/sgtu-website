"use client";

/**
 * The programme finder's markup and filter state (see ProgrammeFinder.tsx).
 * Until the page hydrates the filter panel stays hidden and the full list
 * shows. The state is read from the URL once, then written back on every
 * change.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { clusters, faculties, site } from "@/data/site";
import { levels, type LevelId } from "@/data/programmes";
import { normalise } from "@/scripts/programme-search";
import { cx } from "@/lib/cx";
import s from "./ProgrammeFinder.module.css";

export type FinderRow = {
  id: string;
  href: string;
  name: string;
  degree: string;
  subject: string;
  duration: string;
  level: LevelId;
  specialisations?: string[];
  tags?: string[];
  /** Normalised search text, from searchText(). */
  search: string;
};
export type FinderGroup = {
  slug: string;
  name: string;
  /** Cluster id and label. */
  cluster: string;
  area: string;
  hue: string;
  siteHref: string;
  feesHref?: string;
  items: FinderRow[];
};

type Key = "level" | "area" | "school";
type State = { q: string; level: string; area: string; school: string };
type Row = { level: string; area: string; school: string; text: string };

const none: State = { q: "", level: "", area: "", school: "" };
const levelById = Object.fromEntries(levels.map((l) => [l.id, l])) as Record<LevelId, (typeof levels)[number]>;
const plural = (n: number) => `${n} programme${n === 1 ? "" : "s"}`;

// Degrees typed with dots split into lone letters: "b tech", "m sc", "ph d",
// "ll b". Join a lone letter to a short word before it, or else to the next.
function tokens(q: string) {
  const out: string[] = [];
  let carry = "";
  for (const w of normalise(q).split(" ").filter(Boolean)) {
    if (w.length === 1 && !carry && out.length && out[out.length - 1].length <= 2) out[out.length - 1] += w;
    else if (w.length === 1) carry += w;
    else { out.push(carry + w); carry = ""; }
  }
  if (carry) out.push(carry);
  return out;
}

const matches = (state: State, r: Row, t: string[], ...skip: Key[]) =>
  (skip.includes("level") || !state.level || r.level === state.level) &&
  (skip.includes("area") || !state.area || r.area === state.area) &&
  (skip.includes("school") || !state.school || r.school === state.school) &&
  t.every((w) => r.text.includes(` ${w}`));

export default function ProgrammeFinderView({ groups, total }: { groups: FinderGroup[]; total: number }) {
  const root = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef(0);
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<State>(none);
  /** What the search box shows; `state.q` follows it after a short pause. */
  const [text, setText] = useState("");

  const rows = useMemo(
    () => groups.map((g) => g.items.map((p): Row => ({ level: p.level, area: g.cluster, school: g.slug, text: ` ${p.search} ` }))),
    [groups],
  );
  const areaOfSchool = useMemo(() => Object.fromEntries(groups.filter((g) => g.items.length).map((g) => [g.slug, g.cluster])), [groups]);

  const set = (next: Partial<State>) => {
    if (next.q !== undefined) { clearTimeout(timer.current); setText(next.q); }
    setState((prev) => {
      const st = { ...prev, ...next };
      if ("school" in next && st.school) st.area = areaOfSchool[st.school] ?? st.area;
      if ("area" in next && st.school && areaOfSchool[st.school] !== st.area) st.school = "";
      return st;
    });
  };
  // The page-level listeners below are added once; they call the latest `set`.
  const setRef = useRef(set);
  useEffect(() => { setRef.current = set; });

  // Start from the URL.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const fromUrl = (key: Key, valid: string[]) => { const v = params.get(key) ?? ""; return valid.includes(v) ? v : ""; };
    const st: State = {
      q: (params.get("q") ?? "").slice(0, 80),
      level: fromUrl("level", levels.map((l) => l.id)),
      area: fromUrl("area", clusters.map((c) => c.id)),
      school: fromUrl("school", groups.map((g) => g.slug)),
    };
    if (st.school) st.area = areaOfSchool[st.school] ?? "";
    setState(st);
    setText(st.q);
    setReady(true);
    return () => clearTimeout(timer.current);
  }, [groups, areaOfSchool]);

  // Keep the URL in step, so a filtered view can be shared.
  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams();
    for (const k of ["q", "level", "area", "school"] as const) if (state[k]) p.set(k, state[k]);
    const qs = p.toString();
    history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
  }, [ready, state]);

  useEffect(() => {
    const scrollHere = () => root.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

    // Links elsewhere on the page that open the finder with a filter set.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-pf-level], a[data-pf-area], a[data-pf-school]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      setRef.current({ q: "", level: a.dataset.pfLevel ?? "", area: a.dataset.pfArea ?? "", school: a.dataset.pfSchool ?? "" });
      scrollHere();
    };
    // A search form elsewhere on the page (the hero) searches here instead.
    const onSubmit = (e: SubmitEvent) => {
      const form = (e.target as Element).closest<HTMLFormElement>("form[data-pf-search]");
      if (!form) return;
      e.preventDefault();
      const q = new FormData(form).get("q");
      setRef.current({ q: typeof q === "string" ? q.slice(0, 80) : "", level: "", area: "", school: "" });
      scrollHere();
      input.current?.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  const view = useMemo(() => {
    const t = tokens(state.q);
    const all = rows.flat();
    const visible = rows.map((g) => g.map((r) => matches(state, r, t)));
    const shown = visible.reduce((n, g) => n + g.filter(Boolean).length, 0);
    // Faceted counts: what each choice would leave, given the other filters.
    // Area and faculty ignore each other, since choosing one resets the other.
    const byLevel = all.filter((r) => matches(state, r, t, "level"));
    const byArea = all.filter((r) => matches(state, r, t, "area", "school"));
    return {
      visible,
      shown,
      level: (v: string) => byLevel.filter((r) => !v || r.level === v).length,
      area: (v: string) => byArea.filter((r) => !v || r.area === v).length,
      school: (v: string) => byArea.filter((r) => r.school === v).length,
    };
  }, [rows, state]);

  const filtered = !!(state.q || state.level || state.area || state.school);

  const chips = (key: "level" | "area", allLabel: string, options: { value: string; label: string; hue: string }[]) => (
    <div className={s["pf-chips"]}>
      {[{ value: "", label: allLabel, hue: undefined as string | undefined }, ...options].map((o) => {
        const n = view[key](o.value);
        const pressed = state[key] === o.value;
        return (
          <button key={o.value} type="button" aria-pressed={pressed} disabled={n === 0 && !pressed} data-hue={o.hue} onClick={() => set({ [key]: o.value })}>
            {o.label} <span>{n}</span>
          </button>
        );
      })}
    </div>
  );

  const list = useMemo(
    () => groups.map((g, gi) => {
      const n = view.visible[gi].filter(Boolean).length;
      return (
        <section key={g.slug} className={s["pf-group"]} id={`school-${g.slug}`} data-hue={g.hue} data-school={g.slug} aria-labelledby={`school-${g.slug}-title`} hidden={n === 0}>
          <header className={s["pf-group-head"]}>
            <div>
              <p className={s["pf-group-area"]}>{g.area}</p>
              <h3 id={`school-${g.slug}-title`}>{g.name}</h3>
            </div>
            <p className={s["pf-group-meta"]}>
              <span data-pf-group-count>{n === g.items.length ? plural(n) : `${n} of ${plural(g.items.length)}`}</span>
              <a href={g.siteHref}>Faculty site <Icon name="arrow-up-right" size={16} /></a>
              {g.feesHref && <a href={g.feesHref}>Fees <span className={s["pf-pdf"]}>PDF</span></a>}
            </p>
          </header>
          <ul className={s["pf-list"]}>
            {g.items.map((p, i) => {
              const level = levelById[p.level];
              return (
                <li key={p.id} className={s["pf-row"]} hidden={!view.visible[gi][i]}>
                  <a href={p.href} title={p.name}>
                    <span className={s["pf-degree"]} data-hue={level.hue}>{p.degree}</span>
                    <span className={s["pf-main"]}>
                      <span className={s["pf-subject"]}>{p.subject}</span>
                      {p.specialisations && <span className={s["pf-specs"]}>Specialisations: {p.specialisations.join(" · ")}</span>}
                      {p.tags && <span className={s["pf-tags"]}>{p.tags.map((t) => <span key={t}>{t}</span>)}</span>}
                    </span>
                    <span className={s["pf-meta"]}>
                      {p.level !== "short" && <span className={s["pf-level"]} data-hue={level.hue}>{level.label}</span>}
                      <span className={s["pf-duration"]}><Icon name="clock" size={16} /> {p.duration}</span>
                    </span>
                    <Icon name="arrow-right" size={20} className="pf-arrow" />
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      );
    }),
    [groups, view],
  );

  return (
    <section id="programmes" className={cx("band-sm", s.pf)} aria-labelledby="pf-title" data-pf ref={root}>
      <div className="wrap-wide">
        <div className="section-head">
          <h2 id="pf-title">All <em>programmes</em>.</h2>
          <p>Every course we teach, faculty by faculty. Search for one, or narrow the list by level, subject area or faculty.</p>
        </div>

        <div className={s["pf-layout"]}>
          <form className={s["pf-controls"]} role="search" aria-label="Filter programmes" hidden={!ready} onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}>
            <div className={s["pf-field"]}>
              <label htmlFor="pf-q">Search</label>
              <div className={s["pf-search"]}>
                <Icon name="search" size={20} />
                <input
                  id="pf-q"
                  type="search"
                  name="q"
                  placeholder="B.Tech, nursing, MBA…"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  ref={input}
                  value={text}
                  onChange={(e) => {
                    const v = e.target.value;
                    setText(v);
                    clearTimeout(timer.current);
                    timer.current = window.setTimeout(() => set({ q: v.slice(0, 80) }), 120);
                  }}
                />
              </div>
            </div>

            <fieldset className={s["pf-field"]}>
              <legend>Level</legend>
              {chips("level", "All levels", levels.map((l) => ({ value: l.id, label: l.label, hue: l.hue })))}
            </fieldset>

            <fieldset className={s["pf-field"]}>
              <legend>Subject area</legend>
              {chips("area", "All areas", clusters.map((c) => ({ value: c.id, label: c.label, hue: c.accent })))}
            </fieldset>

            <div className={s["pf-field"]}>
              <label htmlFor="pf-school">Faculty</label>
              <select id="pf-school" name="school" value={state.school} onChange={(e) => set({ school: e.target.value })}>
                <option value="">All faculties</option>
                {clusters.map((c) => (
                  <optgroup key={c.id} label={c.label}>
                    {faculties.filter((f) => f.cluster === c.id).map((f) => {
                      const n = view.school(f.slug);
                      return <option key={f.slug} value={f.slug} disabled={n === 0 && state.school !== f.slug}>{`${f.name} (${n})`}</option>;
                    })}
                  </optgroup>
                ))}
              </select>
            </div>
          </form>

          <div className="pf-results">
            <div className={s["pf-status"]}>
              <p aria-live="polite">{filtered ? (view.shown ? `Showing ${plural(view.shown)} of ${total}` : "No programmes match") : `${plural(total)} in ${groups.length} faculties`}</p>
              <button type="button" className={s["pf-clear"]} hidden={!filtered} onClick={() => { set(none); input.current?.focus(); }}><Icon name="close" size={16} /> Clear filters</button>
            </div>

            <div className={s["pf-empty"]} hidden={view.shown > 0}>
              <h3>No programmes match.</h3>
              <p>Try fewer or shorter words, or clear the filters. Can&apos;t find what you want? Ask admissions on <a href={site.tollFreeHref}>{site.tollFree}</a> (toll-free) or <a href={site.whatsapp} rel="noopener">WhatsApp</a>.</p>
            </div>

            {list}

            <p className={s["pf-source"]}>Programme names and durations as published by each faculty. Durations for Ph.D. programmes follow UGC or ICAR norms. Check eligibility, intake and fees on the programme page before you apply.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
