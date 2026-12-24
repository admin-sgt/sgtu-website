"use client";

/** The search section's markup and behaviour: suggestions combobox and AI answer card (see SearchSection). */
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Icon from "./Icon";
import { cx } from "@/lib/cx";
import s from "./SearchSection.module.css";

type Page = { label: string; href: string };
type Answer = { answer: string; sources?: { title: string; url: string }[] };
type Option = { kind: "ask" } | { kind: "page"; page: Page };
type Props = { pages: Page[]; aiUrl: string; action: { url: string; site: string }; popular: Page[] };

const highlight = (label: string, q: string) => {
  const i = label.toLowerCase().indexOf(q);
  if (i < 0) return label;
  return <>{label.slice(0, i)}<mark>{label.slice(i, i + q.length)}</mark>{label.slice(i + q.length)}</>;
};

export default function SearchFind({ pages, aiUrl, action, popular }: Props) {
  const ai = Boolean(aiUrl);
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const pending = useRef<AbortController | null>(null);

  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  // The AI answer card.
  const [asked, setAsked] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [text, setText] = useState("");
  const [sources, setSources] = useState<{ title: string; url: string }[]>([]);

  useEffect(() => () => pending.current?.abort(), []);

  const raw = value.trim();
  const q = raw.toLowerCase();
  const options = useMemo<Option[]>(() => {
    if (q.length < 2) return [];
    const words = q.split(/\s+/);
    const matches = pages
      .filter((p) => words.every((w) => p.label.toLowerCase().includes(w)))
      .sort((a, b) => Number(!a.label.toLowerCase().startsWith(q)) - Number(!b.label.toLowerCase().startsWith(q)))
      .slice(0, 5);
    return [...(aiUrl ? [{ kind: "ask" } as const] : []), ...matches.map((page) => ({ kind: "page", page }) as const)];
  }, [q, pages, aiUrl]);
  const shown = open && options.length > 0;

  const close = () => { setOpen(false); setActive(-1); };
  const choose = (o: Option) => {
    if (o.kind === "page") location.href = o.page.href;
    else { close(); form.current!.requestSubmit(); }
  };
  const move = (to: number) => {
    if (!options.length) return;
    setActive((to + options.length) % options.length);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (shown) move(active + 1);
      else { setOpen(true); setActive(-1); }
    } else if (e.key === "ArrowUp") { e.preventDefault(); move(active - 1); }
    else if (e.key === "Escape") close();
    else if (e.key === "Enter" && active >= 0 && options[active]) { e.preventDefault(); choose(options[active]); }
  };

  const googleUrl = (query: string) => {
    const u = new URL(action.url);
    u.searchParams.set("q", query);
    u.searchParams.set("as_sitesearch", action.site);
    return u.href;
  };

  // Without the AI service the form submits to Google as it is.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    if (!ai) return;
    e.preventDefault();
    const query = input.current!.value.trim();
    if (query.length < 2) { input.current!.focus(); return; }
    close();

    pending.current?.abort();
    const ctrl = (pending.current = new AbortController());
    setAsked(query);
    setText("");
    setSources([]);
    setThinking(true);
    let reason = "";

    try {
      const res = await fetch(aiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: query }),
        signal: ctrl.signal,
      });
      const data = (await res.json().catch(() => ({}))) as Answer & { error?: string };
      if (!res.ok || typeof data.answer !== "string") { reason = data.error ?? ""; throw new Error(reason); }
      setText(data.answer);
      setSources((data.sources ?? []).filter((x) => /^https:\/\//.test(x.url)));
    } catch {
      if (ctrl.signal.aborted) return;
      // Service down or unconfigured: say so and offer the plain search below.
      setText(`Sorry, AI search couldn't answer that just now.${reason ? ` ${reason}` : ""} You can search the site instead.`);
    } finally {
      if (pending.current === ctrl) setThinking(false);
    }
  };

  return (
    <section className={s.find} data-surface="muted" aria-labelledby="find-title" data-ai={ai ? "on" : "off"} data-thinking={thinking ? "" : undefined}>
      <div className={cx("wrap", s["find-inner"])}>
        {ai && (
          <p className={s["find-badge"]}><Icon name="sparkles" size={16} /> Search with Erika AI</p>
        )}
        <h2 id="find-title" className={s["find-title"]}>Search for <em>anything</em></h2>

        <form className={s["find-form"]} role="search" action={action.url} method="get" ref={form} onSubmit={onSubmit}>
          <div className={s["find-box"]}>
            {ai ? (
              <span className={s.orb} aria-hidden="true"><span className={s["orb-core"]}></span></span>
            ) : (
              <Icon name="search" size={30} className="find-glass" />
            )}
            <label className="visually-hidden" htmlFor="find-q">{ai ? "Ask Erika AI or search the site" : "Search SGT University"}</label>
            <input
              id="find-q"
              type="search"
              name="q"
              placeholder={ai ? "Ask Erika anything about SGTU" : "What are you looking for?"}
              autoComplete="off"
              enterKeyHint={ai ? "send" : "search"}
              maxLength={300}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={shown}
              aria-controls="find-suggestions"
              aria-describedby="find-hint"
              aria-activedescendant={shown && active >= 0 ? `find-opt-${active}` : undefined}
              ref={input}
              value={value}
              onChange={(e) => { setValue(e.target.value); setOpen(true); setActive(-1); }}
              onBlur={close}
              onKeyDown={onKeyDown}
            />
            <input type="hidden" name="as_sitesearch" value={action.site} />
            <button type="submit" className={s["find-submit"]}>
              {ai ? <Icon name="sparkles" size={20} /> : null}
              <span>{ai ? "Ask Erika" : "Search"}</span>
              {ai ? null : <Icon name="arrow-right" size={20} />}
            </button>
          </div>
          <ul id="find-suggestions" className={s["find-suggestions"]} role="listbox" aria-label="Suggestions" hidden={!shown}>
            {options.map((o, i) => (
              <li
                key={o.kind === "ask" ? "ask" : o.page.href + o.page.label}
                id={`find-opt-${i}`}
                role="option"
                aria-selected={i === active}
                className={o.kind === "ask" ? "ask" : undefined}
                onMouseDown={(e) => { e.preventDefault(); choose(o); }}
              >
                {o.kind === "ask" ? (
                  <><Icon name="sparkles" size={20} /><span>Ask Erika AI: “{raw}”</span><span className="kind">Enter</span></>
                ) : (
                  <><span>{highlight(o.page.label, q)}</span><span className="kind">{o.page.href.endsWith(".pdf") ? "PDF" : "Page"}</span></>
                )}
              </li>
            ))}
          </ul>
        </form>

        <p className={s["find-hint"]} id="find-hint">
          {ai
            ? "Ask Erika, SGT's AI guide, in your own words, or pick a page as you type. AI answers can be wrong, so check the linked pages."
            : "Start typing to see matching pages."}
        </p>

        {ai && (
          <div className={s["find-answer"]} hidden={asked === null}>
            <div className={s["answer-head"]}>
              <span className={cx(s.orb, s["orb-sm"])} aria-hidden="true"><span className={s["orb-core"]}></span></span>
              <p className={s["answer-label"]}>Erika AI</p>
              <p className={s["answer-q"]}>{asked}</p>
            </div>
            <div aria-live="polite" aria-busy={thinking}>
              <div className={s["answer-loading"]} hidden={!thinking}>
                <span className="visually-hidden">Finding an answer…</span>
                <span className={s.shimmer}></span><span className={s.shimmer}></span><span className={cx(s.shimmer, s.short)}></span>
              </div>
              <p className={s["answer-text"]}>{text}</p>
              <div className={s["answer-sources"]} hidden={sources.length === 0}>
                <p className={s["answer-sources-label"]}>Sources</p>
                <ul>
                  {sources.map((x) => <li key={x.url}><a href={x.url}>{x.title}</a></li>)}
                </ul>
              </div>
            </div>
            <p className={s["answer-foot"]}>
              AI answers can be wrong. <a href={asked === null ? "#" : googleUrl(asked)}>Search the site instead</a>
            </p>
          </div>
        )}

        <div className={s["find-popular"]}>
          <p className={s["find-popular-label"]}>Most popular searches:</p>
          <ul>
            {popular.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
