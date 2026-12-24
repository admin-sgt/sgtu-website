/**
 * Masthead: logo · Study · Apply · Stories · Info for ▾ · [Menu & Search].
 * On small screens Study, Apply and Stories hide; Info for and the menu
 * button stay. The menu button opens <SiteMenu>, a full-screen dialog.
 * Logo sizes respect the brand book's digital minimum (full 320 px, stacked 160 px).
 */
import logoFull from "@sgtu/design-system/assets/brand/logo-full.svg";
import logoStacked from "@sgtu/design-system/assets/brand/logo-stacked.svg";
import Icon from "./Icon";
import InfoFor from "./InfoFor";
import SiteMenu from "./SiteMenu";
import { primaryLinks } from "@/data/menu";
import { cx } from "@/lib/cx";
import s from "./Header.module.css";

const alt = "SGT University, Shree Guru Gobind Singh Tricentenary University, NAAC A+ accredited";

export default function Header() {
  return (
    <>
      <header className={s.masthead}>
        <div className={cx("wrap-wide", s.bar)}>
          <a className={s.logo} href="/" aria-label="SGT University home">
            <picture>
              <source media="(min-width: 64rem)" srcSet={logoFull.src} width="320" height="39" />
              <img src={logoStacked.src} alt={alt} width="160" height="48" />
            </picture>
          </a>

          <nav className={s.primary} aria-label="Main">
            <ul className={s["primary-links"]}>
              {primaryLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={cx(l.label === "Apply" && s["pl-apply"])}>
                    <Icon name={l.icon} size={18} className="pl-icon" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <InfoFor />
          </nav>

          <button type="button" className={s["menu-btn"]} data-menu-open="main" aria-haspopup="dialog" aria-controls="site-menu">
            <span className={s["menu-label"]}>Menu <span className={s.amp}>&amp; Search</span></span>
            <span className={s["menu-icons"]} aria-hidden="true">
              <Icon name="menu" size={26} />
              <Icon name="search" size={22} />
            </span>
          </button>
        </div>
      </header>

      <SiteMenu />
    </>
  );
}
