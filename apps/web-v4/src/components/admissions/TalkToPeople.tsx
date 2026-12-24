"use client";

/**
 * "Talk to someone who's been there": profiles of student, parent and alumni
 * ambassadors and admissions counsellors, filtered by who you want to talk
 * to, subject area and home state. INTERIM: a placeholder for an embedded
 * peer-chat tool. The profiles are samples and the section says so; the chat
 * buttons explain that chat is coming and point to admissions on WhatsApp
 * and phone in the meantime (data/admissions-explore.ts).
 */
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { areas, people, personKinds, states } from "@/data/admissions-explore";
import { site } from "@/data/site";
import { cx } from "@/lib/cx";
import s from "./TalkToPeople.module.css";

const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
const first = (name: string) => name.split(" ")[0];

export default function TalkToPeople() {
  const [ready, setReady] = useState(false);
  const [kind, setKind] = useState<string>(personKinds[0].id);
  const [area, setArea] = useState("");
  const [state, setState] = useState("");
  const [chatWith, setChatWith] = useState("our ambassadors");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => setReady(true), []);

  const ok = (p: (typeof people)[number]) => p.kind === kind && (!area || p.area === area) && (!state || p.state === state);
  const shown = people.filter(ok).length;

  return (
    <section className={cx("band-sm", s.ttp)} aria-labelledby="ttp-title">
      <div className="wrap-wide">
        <div className="section-head">
          <div>
            <p className="preview-tag"><Icon name="info" size={14} /> Preview with sample profiles</p>
            <h2 id="ttp-title">Talk to someone who&apos;s <em>been there</em>.</h2>
          </div>
          <p>Ask a current student what a normal week is like, ask a parent what mattered to them, or put your questions to a counsellor.</p>
        </div>

        <div className={s["ttp-kinds"]} role="group" aria-label="Who you want to talk to" hidden={!ready}>
          {personKinds.map((k) => (
            <button key={k.id} type="button" aria-pressed={k.id === kind} onClick={() => setKind(k.id)}>
              <Icon name={k.icon} size={26} /><span>{k.label}</span>
            </button>
          ))}
        </div>

        <div className={s["ttp-filters"]} hidden={!ready}>
          <label>
            <span>Subject area</span>
            <select value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="">Any subject</option>
              {areas.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </label>
          <label>
            <span>Home state</span>
            <select value={state} onChange={(e) => setState(e.target.value)}>
              <option value="">Anywhere</option>
              {states.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
          </label>
          <p className={s["ttp-count"]} aria-live="polite">{ready ? `Showing ${shown} ${shown === 1 ? "person" : "people"}` : ""}</p>
        </div>

        <ul className={s["ttp-grid"]}>
          {people.map((p) => (
            <li key={p.name} className={s.person} data-hue={p.tone} hidden={ready && !ok(p)}>
              <div className={s["person-top"]}>
                <span className={s["person-avatar"]} aria-hidden="true">{initials(p.name)}</span>
                <div className={s["person-id"]}>
                  <h3>{p.name}</h3>
                  <p className={s["person-role"]}>{p.role}</p>
                  <p className={s["person-from"]}><Icon name="map-pin" size={14} />{p.from}</p>
                </div>
                <button type="button" className={s["person-chat"]} onClick={() => { setChatWith(first(p.name)); dialog.current?.showModal(); }}><Icon name="message" size={18} /> Chat with {first(p.name)}</button>
              </div>
              <dl className={s["person-body"]}>
                <div><dt>{p.kind === "counsellor" ? "Can help with" : "Ask me about"}</dt><dd className={s["person-tags"]}>{p.interests.map((t) => <span key={t}>#{t}</span>)}</dd></div>
                <div><dt>About me</dt><dd>{p.about}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        <p className={s["ttp-empty"]} hidden={!ready || shown > 0}>No one matches those filters yet. Try another subject or state, or <a href={site.whatsapp} rel="noopener">message admissions on WhatsApp</a>.</p>
      </div>

      {/* Closes on its button, on Escape, or on a click on the backdrop. */}
      <dialog className={s["ttp-dialog"]} aria-labelledby="ttp-dialog-title" ref={dialog} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <button type="button" className={s["ttp-close"]} aria-label="Close" onClick={() => dialog.current?.close()}><Icon name="close" size={20} /></button>
        <span className={s["ttp-dialog-icon"]} aria-hidden="true"><Icon name="message" size={28} /></span>
        <h3 id="ttp-dialog-title">Chat with <span>{chatWith}</span> is coming soon</h3>
        <p>Live chat with our students, parents and graduates opens here shortly. Until then, our admissions team can answer your questions or put you in touch.</p>
        <div className={s["ttp-dialog-actions"]}>
          <a className={s["ttp-wa"]} href={site.whatsapp} rel="noopener"><Icon name="whatsapp" size={20} /> WhatsApp admissions</a>
          <a className={s["ttp-call"]} href={site.tollFreeHref}><Icon name="phone" size={20} /> {site.tollFree}</a>
        </div>
      </dialog>
    </section>
  );
}
