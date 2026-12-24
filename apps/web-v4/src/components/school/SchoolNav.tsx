/**
 * The school's own menu: sticks under the masthead and lists the blocks that
 * have a `nav` label, in page order, so it updates itself when a coordinator
 * adds, hides or reorders a block. The link for the block on screen is marked
 * (SchoolNavLinks, the client part).
 */
import SchoolNavLinks from "./SchoolNavLinks";
import { site } from "@/data/site";
import type { School } from "@/data/schools/types";
import { cx } from "@/lib/cx";
import s from "./SchoolNav.module.css";

type Props = { school: School };

export default function SchoolNav({ school }: Props) {
  const items = school.sections.filter((b) => b.nav && !b.hidden).map((b) => ({ id: b.id, label: b.nav! }));
  return (
    <nav className={s["s-nav"]} aria-label={`${school.shortName} sections`}>
      <div className={cx("wrap-wide", s["s-nav-bar"])}>
        <a className={s["s-nav-name"]} href="#top">{school.shortName}</a>
        <SchoolNavLinks items={items} />
        <a className={s["s-nav-apply"]} href={site.applyUrl}>Apply</a>
      </div>
    </nav>
  );
}
