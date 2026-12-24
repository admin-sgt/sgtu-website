"use client";

/**
 * The guests section's cards: the pinned message of the week, the row that
 * scrolls itself with its pause button, and the dialog the videos open in.
 * `children` is the section heading (see Guests).
 */
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";
import type { Guest } from "@/data/home";
import { cx } from "@/lib/cx";
import type { ImageMetadata } from "@/lib/image";
import s from "./Guests.module.css";

type Card = Guest & { src?: ImageMetadata; tone: string };
type Playing = { youtube: string; video: string; title: string };
type Props = {
  cards: Card[];
  motw: { youtubeId?: string; name?: string; role?: string; quote?: string };
  poster: string;
  placeholderVideo: string;
  guestsUrl: string;
  children: ReactNode;
};

const initials = (name: string) =>
  name.replace(/^(Prof\.|Dr\.|Sh\.|Ms\.|Mr\.|\(Dr\.\))\s*/g, "").replace(/^(Prof\.|Dr\.|\(Dr\.\))\s*/g, "")
    .split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

export default function GuestsRow({ cards, motw, poster, placeholderVideo, guestsUrl, children }: Props) {
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState<Playing | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = (from: HTMLElement, p: Playing) => {
    const youtube = /^[\w-]{11}$/.test(p.youtube) ? p.youtube : "";
    if (!youtube && !p.video) return;
    opener.current = from;
    setPlaying({ ...p, youtube });
    dialog.current!.showModal();
  };

  return (
    <>
      <div className="wrap-wide">
        {children}

        <div className={s["guests-row"]} data-paused={paused ? "" : undefined}>
          {/* Pinned: the message of the week stays put while the rest scroll. */}
          <article className={cx(s.guest, s["guest-video"], s["guest-pinned"])} data-tone="magenta">
            <button
              type="button"
              className={s["guest-media"]}
              onClick={(e) => open(e.currentTarget, { youtube: motw.youtubeId ?? "", video: motw.youtubeId ? "" : placeholderVideo, title: "Message of the week" })}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={poster} alt="" loading="lazy" decoding="async" />
              <span className={s["guest-play"]}><Icon name="play" size={28} /></span>
              <span className="visually-hidden">Play the message of the week</span>
            </button>
            <span className={s["guest-kind"]}>Message of the week</span>
            <div className={s["guest-body"]}>
              {motw.name ? (
                <>
                  <h3>{motw.name}</h3>
                  {motw.role && <p className={s["guest-role"]}>{motw.role}</p>}
                  {motw.quote && <p className={s["guest-caption"]}>“{motw.quote}”</p>}
                </>
              ) : (
                <>
                  <h3>This week&apos;s guest</h3>
                  <p className={s["guest-role"]}>Placeholder video</p>
                  <p className={s["guest-caption"]}>Each week a visiting leader records a short message for our students.</p>
                </>
              )}
            </div>
          </article>

          <div className={s["guests-scroll"]}>
            <div className={s["guests-tools"]}>
              <a className={s["guests-all"]} href={guestsUrl}>All expert voices <span aria-hidden="true">→</span></a>
              <button type="button" className={s["guests-toggle"]} onClick={() => setPaused((p) => !p)}>
                <span className={s["when-on"]}><Icon name="pause" size={16} /></span><span className={s["when-off"]}><Icon name="play" size={16} /></span><span>{paused ? "Play" : "Pause"}</span>
              </button>
            </div>
            <div className={s["guests-viewport"]}>
              <ul className={s["guests-track"]} aria-label="Guests, industry experts and distinguished personalities">
                {[false, true].map((copy) => cards.map((g) => (
                  <li className={s.guest} data-tone={g.tone} aria-hidden={copy ? "true" : undefined} key={`${g.name}${copy ? "-copy" : ""}`}>
                    {g.video || g.youtubeId ? (
                      <button
                        type="button"
                        className={cx(s["guest-media"], s["guest-media-video"])}
                        tabIndex={copy ? -1 : undefined}
                        onClick={(e) => open(e.currentTarget, { video: g.video ?? "", youtube: g.youtubeId ?? "", title: `${g.name}, ${g.role}` })}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {g.poster ? <img src={g.poster} alt="" loading="lazy" decoding="async" /> : <span className={s["guest-initials"]} aria-hidden="true">{initials(g.name)}</span>}
                        <span className={cx(s["guest-play"], s["guest-play-sm"])}><Icon name="play" size={22} /></span>
                        <span className="visually-hidden">Play the video from {g.name}</span>
                      </button>
                    ) : (
                      <div className={s["guest-media"]}>
                        {g.src ? (
                          <Image src={g.src} alt={copy ? "" : g.name} width={360} height={Math.round((g.src.height * 360) / g.src.width)} className="guest-photo" />
                        ) : (
                          <span className={s["guest-initials"]} aria-hidden="true">{initials(g.name)}</span>
                        )}
                      </div>
                    )}
                    <span className={s["guest-kind"]}>{g.video || g.youtubeId ? <><Icon name="play" size={12} /> {g.kind}</> : g.kind}</span>
                    <div className={s["guest-body"]}>
                      <h3>{g.name}</h3>
                      <p className={s["guest-role"]}>{g.role}</p>
                      <p className={s["guest-field"]}>{g.field}</p>
                      {g.caption && <p className={s["guest-caption"]}>{g.caption}</p>}
                    </div>
                  </li>
                )))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <dialog
        className={s["guest-dialog"]}
        aria-labelledby="guest-dialog-title"
        ref={dialog}
        onClose={() => { setPlaying(null); opener.current?.focus(); }}
      >
        <p className={s["guest-dialog-title"]} id="guest-dialog-title">{playing?.title}</p>
        <div className={s["guest-dialog-frame"]}>
          {playing?.youtube ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${playing.youtube}?autoplay=1&rel=0`}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : playing?.video ? (
            <video controls autoPlay playsInline src={playing.video} aria-label={playing.title} />
          ) : null}
        </div>
        <button type="button" className={s["guest-dialog-close"]} onClick={() => dialog.current!.close()}><Icon name="close" size={20} /> Close</button>
      </dialog>
    </>
  );
}
