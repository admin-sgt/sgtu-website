/**
 * Site footer on SGTU blue: logo, address and helpline, social links, four
 * short link columns (a concise cut of the live site's six) and the legal line.
 */
import logoNegative from "@sgtu/design-system/assets/brand/logo-stacked-negative.svg";
import Icon from "./Icon";
import { footer, legal, site } from "@/data/site";
import s from "./Footer.module.css";

const icons: Record<string, string> = { Instagram: "instagram", YouTube: "youtube", LinkedIn: "linkedin", Facebook: "facebook", X: "x" };
const social = [
  { label: "WhatsApp", href: site.whatsapp, icon: "whatsapp" },
  ...site.social.map((x) => ({ ...x, icon: icons[x.label] })),
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={s.footer} data-surface="brand">
      <div className="wrap-wide">
        <div className={s.top}>
          <div className={s.brand}>
            <a href="/" aria-label="SGT University home"><img src={logoNegative.src} alt="SGT University, NAAC A+ accredited" width="180" height="54" /></a>
            <address>
              <span>{site.address.slice(0, 2).join(", ")}</span>
              <a className={s.helpline} href={site.tollFreeHref}><Icon name="phone" size={18} /> {site.tollFree}</a>
            </address>
            <p className={s.where}>
              <a href={site.directionsUrl} rel="noopener">Get directions</a>
              <a href={site.mapUrl}>Campus map</a>
            </p>
            <ul className={s.social} aria-label="SGT University on social media">
              {social.map((x) => (
                <li key={x.label}><a href={x.href} rel="noopener"><Icon name={x.icon} size={18} label={x.label} /></a></li>
              ))}
            </ul>
          </div>
          {footer.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className={s.bottom}>
          <p>© {year} {site.fullName}</p>
          <ul>
            {legal.map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
