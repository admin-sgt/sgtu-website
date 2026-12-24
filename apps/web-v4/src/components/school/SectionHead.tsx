import { titleHtml } from "@/data/schools/format";
import { cx } from "@/lib/cx";
import s from "./SectionHead.module.css";

type Props = { id: string; kicker?: string; title: string; text?: string };

export default function SectionHead({ id, kicker, title, text }: Props) {
  return (
    <div className={cx("section-head", s["school-head"])}>
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h2 id={`${id}-title`} dangerouslySetInnerHTML={{ __html: titleHtml(title) }} />
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}
