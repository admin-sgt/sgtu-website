/**
 * "A word from our guests / industry experts / distinguished personalities":
 * one section for visiting guests, industry leaders and the university's
 * distinguished personalities. The last words of the heading roll through the
 * three groups; below, a row of photo and video cards scrolls itself (pausing
 * on hover, focus or the pause button, and standing still for reduced motion).
 * The first card is the message of the week, a video that opens in a dialog.
 * Content: guests and messageOfWeek in data/home.ts.
 *
 * This server component gathers the content; GuestsRow (client) renders the
 * cards and runs the pause button and the video dialog.
 */
import { getImageProps } from "next/image";
import GuestsRow from "./GuestsRow";
import { guests, guestsUrl, messageOfWeek as motw, type GuestKind } from "@/data/home";
import { cx } from "@/lib/cx";
import { mediaIn } from "@/lib/media";
import posterSrc from "@/media/campus-tower-sunrise.jpg";
import s from "./Guests.module.css";

const photos = mediaIn("people");
const photoFor = (slug?: string) => (slug ? photos[slug] : undefined);

const tone: Record<GuestKind, string> = { Guest: "magenta", "Industry expert": "gold", "Distinguished personality": "sky" };
const words = [
  { text: "Guests", tone: "magenta" },
  { text: "Industry Experts", tone: "gold" },
  { text: "Distinguished Personalities", tone: "sky" },
];

// The optimised stand-in poster: `src` is the 2x candidate, 750 px wide.
const poster = motw.youtubeId
  ? `https://i.ytimg.com/vi/${motw.youtubeId}/hqdefault.jpg`
  : getImageProps({ src: posterSrc, alt: "", width: 375 }).props.src;
// INTERIM: the campus reel stands in until a message of the week is recorded.
const placeholderVideo = "/media/film/hero-reel-1280.mp4";
const cards = guests.map((g) => ({ ...g, src: photoFor(g.photo), tone: tone[g.kind] }));

export default function Guests() {
  return (
    <section className={cx("band-sm", s.guests)} data-surface="deep" aria-labelledby="guests-title">
      <GuestsRow cards={cards} motw={motw} poster={poster} placeholderVideo={placeholderVideo} guestsUrl={guestsUrl}>
        <div className={s["guests-head"]}>
          <h2 id="guests-title">
            <span className="visually-hidden">A word from our guests, industry experts and distinguished personalities</span>
            <span aria-hidden="true">A word from our</span>
            <span className={s.roll} aria-hidden="true">
              <span className={s["roll-track"]}>
                {words.map((w) => <span data-tone={w.tone} key={w.text}>{w.text}</span>)}
                <span data-tone={words[0].tone}>{words[0].text}</span>
              </span>
            </span>
          </h2>
          <p>Leaders from industry, public life and research who visit our campus, and what they tell our students.</p>
        </div>
      </GuestsRow>
    </section>
  );
}
