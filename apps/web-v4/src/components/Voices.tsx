/**
 * Voices: alumni, parents, researchers and guests of honour on a row that
 * scrolls itself, each with a photograph (or initials when there is none yet).
 * It pauses on hover and keyboard focus, has a pause button, and stays still
 * (scrollable by hand) for visitors who prefer reduced motion.
 * Entries without a quote render as a "coming soon" card (see data/home.ts).
 */
import Image from "next/image";
import Icon from "./Icon";
import VoicesPause from "./VoicesPause";
import { voices } from "@/data/home";
import { cx } from "@/lib/cx";
import { mediaIn } from "@/lib/media";
import s from "./Voices.module.css";

const photos = mediaIn("people");
const photoFor = (slug?: string) => (slug ? photos[slug] : undefined);
/** Each kind of voice has its own colour, on the tag and the card's top edge. */
const tones: Record<string, string> = { Alumna: "sky", Alumnus: "sky", Alumni: "sky", Parent: "gold", Researcher: "mint", "Guest of honour": "magenta" };
const tone = (kind: string) => tones[kind] ?? "cyan";
const initials = (name: string) =>
  name.replace(/^(Dr\.|Prof\.|Sh\.|Ms\.|Mr\.)\s*/g, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("");

export default function Voices() {
  return (
    <section className="band-sm" data-surface="tint" aria-labelledby="voices-title">
      <VoicesPause
        heading={
          <div>
            <h2 id="voices-title">In their <em>own</em> words.</h2>
            <p>Alumni, parents, researchers and the guests who visit our campus.</p>
          </div>
        }
      >
        <div className={s["voices-row"]}>
          <div className={s["voices-viewport"]}>
            <ul className={s["voices-track"]} aria-label="Voices">
              {/* The second copy keeps the loop seamless; it is hidden from assistive technology. */}
              {[false, true].map((copy) => voices.map((v, i) => {
                const photo = photoFor(v.photo);
                const hidden = copy ? { "aria-hidden": true, inert: true } : {};
                const key = `${i}${copy ? "-copy" : ""}`;
                return v.quote ? (
                  <li data-tone={tone(v.kind)} className={s.voice} key={key} {...hidden}>
                    <blockquote>
                      <Icon name="quote" size={28} className="voice-mark" />
                      <p>{v.quote}</p>
                      <footer>
                        {photo ? (
                          <Image src={photo} alt="" width={64} height={64} className="voice-photo" />
                        ) : (
                          <span className={cx("voice-photo", s["voice-initials"])} aria-hidden="true">{initials(v.name!)}</span>
                        )}
                        <span className={s["voice-who"]}><strong>{v.name}</strong><span>{v.role}</span></span>
                      </footer>
                    </blockquote>
                    <span className={s["voice-kind"]}>{v.kind}</span>
                  </li>
                ) : (
                  <li data-tone={tone(v.kind)} className={cx(s.voice, s["voice-soon"])} key={key} {...hidden}>
                    <span className={cx("voice-photo", s["voice-initials"])} aria-hidden="true"><Icon name="user" size={28} /></span>
                    <p>A {v.kind.toLowerCase()}&apos;s story is coming soon.</p>
                    <span className={s["voice-kind"]}>{v.kind}</span>
                  </li>
                );
              }))}
            </ul>
          </div>
        </div>
      </VoicesPause>
    </section>
  );
}
