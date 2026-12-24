"use client";

/**
 * Erika, SGT's AI guide: a tab fixed to the bottom-right corner of every page
 * that opens a small chat box. Each question goes to the ai-search service
 * (apps/ai-search, NEXT_PUBLIC_AI_SEARCH_URL), which answers from the university's
 * own pages with sources. The service answers each question on its own; it
 * does not remember earlier ones. When the service is not configured or is
 * down, the box says so and offers a site search instead.
 *
 * Beside it, on every page, a button to call the admissions helpline. Both
 * live in one dock, in the same place on every page, so they hide and
 * appear together (tucked away while the hero's buttons are on screen).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "./Icon";
import { site } from "@/data/site";
import { cx } from "@/lib/cx";
import s from "./AiAssistant.module.css";

const aiUrl = process.env.NEXT_PUBLIC_AI_SEARCH_URL ?? "";
const starters = ["How do I apply?", "Are scholarships available?", "Is there a hostel?", "Which programmes are offered?"];

type Source = { title: string; url: string };
type Answer = { answer: string; sources?: Source[] };
type Msg = { id: number; who: "user" | "bot"; text?: string; sources?: Source[]; sourcesLabel?: string };

const siteSearch = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(`site:sgtuniversity.ac.in ${q}`)}`;

export default function AiAssistant() {
  const [open, setOpenState] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [startersHidden, setStartersHidden] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const tab = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLOListElement>(null);
  const isOpen = useRef(false);
  const busy = useRef(false);
  const seq = useRef(0);

  // Kept out of the way while content it would cover (marked data-aia-avoid,
  // such as the hero's Apply button) is on screen.
  useEffect(() => {
    const avoid = document.querySelector<HTMLElement>("[data-aia-avoid]");
    if (!avoid) return;
    // Start tucked so the dock doesn't flash up before the observer reports.
    setTucked(true);
    const io = new IntersectionObserver(([entry]) => setTucked(entry.isIntersecting && !isOpen.current));
    io.observe(avoid);
    return () => io.disconnect();
  }, []);

  const setOpen = useCallback((next: boolean) => {
    isOpen.current = next;
    // The box (or the tab) must be on screen before it can take focus.
    flushSync(() => setOpenState(next));
    if (next) input.current?.focus(); else tab.current?.focus();
  }, []);

  const ask = useCallback(async (q: string) => {
    if (busy.current || q.length < 2) return;
    busy.current = true;
    const id = (seq.current += 2);
    const answer = (reply: Omit<Msg, "id" | "who">) => setMsgs((m) => m.map((x) => (x.id === id ? { id, who: "bot", ...reply } : x)));
    setStartersHidden(true);
    setMsgs((m) => [...m, { id: id - 1, who: "user", text: q }, { id, who: "bot" }]);
    setThinking(true);
    try {
      if (!aiUrl) throw new Error("Erika AI isn't connected on this site yet.");
      const res = await fetch(aiUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q }) })
        .catch(() => { throw new Error("Erika is offline right now."); });
      const data = (await res.json().catch(() => ({}))) as Answer & { error?: string };
      if (!res.ok || typeof data.answer !== "string") throw new Error(data.error ?? "");
      answer({ text: data.answer, sources: (data.sources ?? []).filter((x) => /^https:\/\//.test(x.url)), sourcesLabel: "Sources" });
    } catch (err) {
      const reason = err instanceof Error && err.message ? ` ${err.message}` : "";
      answer({ text: `Sorry, I couldn't answer that just now.${reason}`, sources: [{ title: "Search the site instead", url: siteSearch(q) }] });
    } finally {
      setThinking(false);
      busy.current = false;
    }
  }, []);

  // Any button on the page with data-aia-ask opens the assistant with that question,
  // so a journey can offer "Ask Erika" about the programme in front of the visitor.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>("[data-aia-ask]");
      if (!t) return;
      if (!isOpen.current) setOpen(true);
      // An empty data-aia-ask just opens Erika, ready for the visitor's own question.
      if (t.dataset.aiaAsk) void ask(t.dataset.aiaAsk);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [ask, setOpen]);

  // Keep the newest message in view.
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [msgs]);

  return (
    <div className={s.aia} data-thinking={thinking ? "" : undefined}>
      <section
        className={s["aia-box"]}
        id="aia-box"
        role="dialog"
        aria-labelledby="aia-title"
        hidden={!open}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
      >
        <header className={s["aia-head"]}>
          <span className={s["aia-orb"]} aria-hidden="true"><span className={s["aia-orb-core"]} /></span>
          <div>
            <h2 id="aia-title">Erika AI</h2>
            <p>SGT&apos;s AI guide, answering from the university&apos;s own pages</p>
          </div>
          <button type="button" className={s["aia-close"]} onClick={() => setOpen(false)} aria-label="Close Erika AI"><Icon name="close" size={20} /></button>
        </header>

        <ol className={s["aia-log"]} aria-live="polite" ref={log}>
          <li className={cx(s["aia-msg"], s["aia-bot"])}>
            <p>Hi, I&apos;m Erika. Ask me about programmes, admissions, fees, scholarships, hostels or campus life.</p>
          </li>
          {/* As in v3, where the script added these rows: they carry the plain class names, so only
              the :global rules of the stylesheet reach them (not the .aia-msg / .aia-bot bubble styles). */}
          {msgs.map((m) => (
            <li key={m.id} className={`aia-msg aia-${m.who}`}>
              {m.text === undefined
                ? <span className="aia-dots" aria-label="Thinking"><span /><span /><span /></span>
                : <p>{m.text}</p>}
              {m.sources && m.sources.length > 0 && (
                <ul className="aia-sources" aria-label={m.sourcesLabel}>
                  {m.sources.map((x, i) => <li key={i}><a href={x.url}>{x.title}</a></li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <ul className={s["aia-starters"]} aria-label="Suggested questions" hidden={startersHidden}>
          {starters.map((q) => <li key={q}><button type="button" onClick={() => void ask(q)}>{q}</button></li>)}
        </ul>

        <form
          className={s["aia-form"]}
          onSubmit={(e) => {
            e.preventDefault();
            const field = input.current!;
            const q = field.value.trim();
            field.value = "";
            void ask(q);
          }}
        >
          <label htmlFor="aia-input" className="visually-hidden">Your question</label>
          <input id="aia-input" type="text" maxLength={300} autoComplete="off" placeholder="Ask a question…" ref={input} />
          <button type="submit" className={s["aia-send"]} aria-label="Send"><Icon name="send" size={20} /></button>
        </form>
        <p className={s["aia-foot"]}>AI answers can be wrong; check the linked pages.</p>
      </section>

      <div className={cx(s["aia-dock"], tucked && s["is-tucked"], open && s["is-open"])}>
        <a className={s["aia-call"]} href={site.tollFreeHref} aria-label={`Admission assistance: call ${site.tollFree}, toll-free`}>
          <span className={s["aia-call-icon"]} aria-hidden="true"><Icon name="phone" size={18} /></span>
          <span className="aia-call-label">Admission Assistance</span>
        </a>
        <button type="button" className={s["aia-tab"]} aria-expanded={open} aria-controls="aia-box" ref={tab} onClick={() => setOpen(true)}>
          <span className={s["aia-orb"]} aria-hidden="true"><span className={s["aia-orb-core"]} /></span>
          <span className={s["aia-tab-label"]}>Ask Erika AI</span>
        </button>
      </div>
    </div>
  );
}
