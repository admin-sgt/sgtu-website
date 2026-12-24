/** Partners, approvals and memberships, in short named groups. */
import Image from "next/image";
import SectionHead from "../SectionHead";
import type { PartnersBlock } from "@/data/schools/types";
import s from "./Partners.module.css";

type Props = { block: PartnersBlock };

export default function Partners({ block: b }: Props) {
  return (
    <div className="wrap-wide">
      <SectionHead id={b.id} kicker={b.kicker} title={b.title} text={b.text} />
      <div className={s["p-groups"]}>
        {b.groups.map((g) => (
          <div key={g.title} className={s["p-group"]}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((it) => (
                <li key={it.name}>
                  {/* A bundled logo and a CMS logo both carry their size: next/image scales either to the 40 px height logos are drawn at. */}
                  {it.logo && (typeof it.logo === "string"
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={it.logo} alt="" className="p-logo" loading="lazy" />
                    : <Image src={it.logo} alt="" height={40} className="p-logo" />)}
                  <span><strong>{it.name}</strong>{it.note && <small>{it.note}</small>}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {b.links && <ul className="block-links">{b.links.map((l) => <li key={l.href + l.label}><a className="more" href={l.href}>{l.label} <span aria-hidden="true">→</span></a></li>)}</ul>}
    </div>
  );
}
