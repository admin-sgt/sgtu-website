/**
 * Campaign landing chrome: a slim masthead (logo, helpline, Apply) and a
 * one-line footer instead of the site navigation, so a visitor from an ad
 * stays on the page. On phones a bar fixed to the bottom keeps "Enquire now"
 * and "Call" in reach. Pages in app/(landing) wrap their content in it.
 * Logo sizes respect the brand book's digital minimum (full 320 px, stacked 160 px).
 */
import type { ReactNode } from "react";
import logoFull from "@sgtu/design-system/assets/brand/logo-full.svg";
import logoStacked from "@sgtu/design-system/assets/brand/logo-stacked.svg";
import Icon from "@/components/Icon";
import { legal, site } from "@/data/site";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

type Props = {
  /** Fragment the Apply and Enquire buttons jump to (the enquiry form). */
  formId?: string;
  children: ReactNode;
};

const alt = "SGT University, Shree Guru Gobind Singh Tricentenary University, NAAC A+ accredited";

export default function Landing({ formId = "apply", children }: Props) {
  const year = new Date().getFullYear();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={s["lp-masthead"]}>
        <div className={cx("wrap-wide", s["lp-bar"])}>
          <a className={s["lp-logo"]} href="/" aria-label="SGT University home">
            <picture>
              <source media="(min-width: 64rem)" srcSet={logoFull.src} width="320" height="39" />
              <img src={logoStacked.src} alt={alt} width="160" height="48" />
            </picture>
          </a>
          <div className={s["lp-actions"]}>
            <a className={s["lp-phone"]} href={site.tollFreeHref}><Icon name="phone" size={18} /><span>{site.tollFree}</span></a>
            <a className={s["lp-apply"]} href={`#${formId}`}>Apply now</a>
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className={s["lp-footer"]}>
        <div className={cx("wrap-wide", s["lp-foot"])}>
          <p>© {year} {site.name}. {site.address.slice(0, 2).join(", ")}.</p>
          <ul>{legal.map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}</ul>
        </div>
      </footer>

      <nav className={s["lp-dock"]} aria-label="Quick contact">
        <a className={s["lp-dock-enquire"]} href={`#${formId}`}><Icon name="form" size={20} /> Enquire now: free counselling</a>
        <a className={s["lp-dock-call"]} href={site.tollFreeHref} aria-label={`Call ${site.tollFree}`}><Icon name="phone" size={20} /></a>
      </nav>
    </>
  );
}
