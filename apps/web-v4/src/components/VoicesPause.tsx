"use client";

/**
 * The voices section's wrapper: holds the paused state the pause button sets,
 * which stops the row's animation (see Voices.module.css). `heading` sits
 * beside the button; `children` is the row.
 */
import { useState, type ReactNode } from "react";
import Icon from "./Icon";
import { cx } from "@/lib/cx";
import s from "./Voices.module.css";

export default function VoicesPause({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cx("wrap-wide", s.voices)} data-paused={paused ? "" : undefined}>
      <div className={s["voices-head"]}>
        {heading}
        <button type="button" className={s["voices-toggle"]} onClick={() => setPaused((p) => !p)}>
          <span className={s["when-on"]}><Icon name="pause" size={16} /></span><span className={s["when-off"]}><Icon name="play" size={16} /></span><span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
      {children}
    </div>
  );
}
