/**
 * The "Still confused? Ask Erika AI." band that closes every Info for
 * journey page. Erika's orb (the same as the floating tab), a line of copy,
 * a few ready-made questions and a button to ask in your own words.
 *
 * Each question is a [data-aia-ask] button, so it opens Erika AI
 * (components/AiAssistant.tsx) and asks it; the main button has an empty
 * data-aia-ask, which just opens her. A journey page passes new `prompts` as
 * the visitor moves through the journey. The band is marked data-aia-avoid,
 * so the floating tab steps aside while it's on screen.
 */
import ErikaOrb from "./ErikaOrb";
import { cx } from "@/lib/cx";
import s from "./ErikaPrompts.module.css";

type Props = { title?: string; text: string; prompts: string[] };

export default function ErikaPrompts({ title = "Still confused?", text, prompts }: Props) {
  return (
    <section className={s.erika} aria-labelledby="erika-title" data-aia-avoid="">
      <div className={cx("wrap", s["erika-inner"])}>
        <ErikaOrb size="lg" className="erika-big-orb" />
        <div className={s["erika-body"]}>
          <h2 id="erika-title">{title} <em>Ask Erika AI.</em></h2>
          <p className={s["erika-text"]} data-erika-text="">{text}</p>
          <p className={s["erika-try"]}>Try asking:</p>
          <ul className={s["erika-prompts"]} role="list" data-erika-prompts="">
            {prompts.map((p) => <li key={p}><button type="button" data-aia-ask={p}>{p}</button></li>)}
          </ul>
        </div>
        <button type="button" className={s["erika-open"]} data-aia-ask="">
          <ErikaOrb size="md" /> Ask Erika AI
        </button>
      </div>
    </section>
  );
}
