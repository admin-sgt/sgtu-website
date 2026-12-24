import Icon from "@/components/Icon";
import { titleHtml } from "@/data/schools/format";
import type { FaqBlock } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./Faq.module.css";

type Props = { block: FaqBlock };

export default function Faq({ block: b }: Props) {
  return (
    <div className={cx("wrap-wide", s["faq-grid"])}>
      <div>
        {b.kicker && <p className="kicker">{b.kicker}</p>}
        <h2 id={`${b.id}-title`} dangerouslySetInnerHTML={{ __html: titleHtml(b.title) }} />
        {b.text && <p className={s["faq-text"]}>{b.text}</p>}
      </div>
      <div className={s.faqs}>
        {b.items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}<Icon name="chevron-down" size={20} className="faq-chevron" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
