/**
 * Closing banner above the footer: the admissions call to action, the
 * prospectus, and what every student's fee already includes.
 */
import Icon from "./Icon";
import { site } from "@/data/site";
import { included, prospectusUrl } from "@/data/home";
import { cx } from "@/lib/cx";
import s from "./FinalCallout.module.css";

export default function FinalCallout() {
  return (
    <section className={s.callout} data-surface="deep" aria-labelledby="callout-title">
      <div className={cx("wrap-wide", s["callout-inner"])}>
        <div className={s["callout-main"]}>
          <p className={s["callout-year"]}>Admissions 2027-28</p>
          <h2 id="callout-title">Your place at SGTU is <em>waiting</em>.</h2>
          <div className={s["callout-actions"]}>
            <a className={cx(s["callout-btn"], s["callout-primary"])} href={site.admissionsUrl}>Apply Now <Icon name="arrow-right" size={20} /></a>
            <a className={cx(s["callout-btn"], s["callout-secondary"])} href={prospectusUrl}><Icon name="download" size={20} /> Download prospectus</a>
          </div>
          <p className={s["callout-help"]}>Questions? Call the admissions helpline, <a href={site.tollFreeHref}>{site.tollFree}</a> (toll-free).</p>
        </div>
        <div className={s["callout-included"]}>
          <h3>Included for every student</h3>
          <p>One fee covers it all. You will never be asked to pay extra to take part in:</p>
          <ul>
            {included.map((i) => (
              <li key={i.title} data-tone={i.tone}><span className={s["inc-icon"]}><Icon name={i.icon} size={22} /></span>{i.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
