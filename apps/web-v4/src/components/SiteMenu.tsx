/**
 * "Menu & Search": a full-screen modal <dialog> with three columns.
 *   1. Story cards (News / Events / Today / Stories), hidden on small screens
 *   2. A rail of four tabs: Main menu, Search, Tools & resources, A-Z index
 *   3. The open tab's panel
 * Opened by any [data-menu-open="main|search|tools|az"] button.
 * The content is rendered here, on the server; SiteMenuDialog holds the state.
 */
import Image from "next/image";
import lion from "@sgtu/design-system/assets/brand/mascot-lion.png";
import Icon from "./Icon";
import SearchBox from "./SearchBox";
import SiteMenuDialog, { AzIndex, StoryTabs } from "./SiteMenuDialog";
import {
  athletics, azIndex, importantLinks, mainMenu, popularSearches, storySections, toneOf, tools,
} from "@/data/menu";
import { cx } from "@/lib/cx";
import s from "./SiteMenu.module.css";

export default function SiteMenu() {
  const stories = (
    <section className={s.stories} data-surface="deep" aria-label="News, events and stories">
      <div className={s["stories-inner"]}>
        <StoryTabs
          sections={storySections.map((x) => ({
            id: x.id,
            label: x.label,
            content: (
              <>
                <ul className={s.cards}>
                  {x.cards.map((c) => (
                    <li key={c.href + c.title} className={s.card}>
                      <a href={c.href}>
                        <Image src={c.image} alt={c.alt} sizes="(min-width: 90rem) 18vw, 24vw" className="card-img" />
                        <span className={s["card-text"]}>
                          <span className={s["card-tag"]} data-tone={toneOf(c.tag)}>{c.tag}</span>
                          <span className={s["card-title"]}>{c.title}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className={s["story-more"]}><a href={x.more.href}>{x.more.label} <span aria-hidden="true">→</span></a></p>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );

  const main = (
    <>
      <h2 className={s["panel-title"]}>Main menu</h2>
      <SearchBox id="menu-search-main" label="Search the university website" />
      <ul className={s.sections}>
        {mainMenu.map((sec) => (
          <li key={sec.label}>
            {sec.links || sec.groups ? (
              <details>
                <summary>
                  <span>{sec.label}</span>
                  <span className={s["chev-box"]}><Icon name="chevron-down" size={20} /></span>
                </summary>
                {sec.links && (
                  <ul className={s.sub}>
                    {sec.links.map((l, i) => <li key={i} data-hue={l.hue}><a href={l.href} className={cx(l.hue && s["has-hue"])}>{l.label}</a></li>)}
                  </ul>
                )}
                {sec.groups?.map((g) => (
                  <div key={g.label} className={s["sub-group"]} data-hue={g.hue}>
                    <p className={s["sub-group-title"]}>{g.label}</p>
                    <ul className={s.sub}>
                      {g.links.map((l, i) => <li key={i}><a href={l.href} className={cx(l.hue && s["has-hue"])}>{l.label}</a></li>)}
                    </ul>
                  </div>
                ))}
              </details>
            ) : (
              <a className={s["section-link"]} href={sec.href}>
                <span>{sec.label}</span>
                <span className={s["chev-box"]}><Icon name="arrow-up-right" size={20} /></span>
              </a>
            )}
          </li>
        ))}
      </ul>
      <a className={s.athletics} href={athletics.href}>
        <Image src={lion} alt="" width={64} height={64} className="lion" />
        <span>SGTU <em>Athletics</em></span>
      </a>
      <ul className={s["plain-links"]}>
        {importantLinks.map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}
      </ul>
    </>
  );

  const search = (
    <>
      <h2 className={s["panel-title"]}>Search</h2>
      <h3 className={cx("t-h3", s["search-heading"])}>Search for <em>anything</em></h3>
      <SearchBox id="menu-search-full" label="What are you looking for?" placeholder="What are you looking for?" size="lg" />
      <h3 className={s["sub-heading"]}>Popular search terms</h3>
      <ul className={s["plain-links"]}>
        {popularSearches.map((l, i) => <li key={i}><a href={l.href}>{l.label}</a></li>)}
      </ul>
    </>
  );

  const toolsPanel = (
    <>
      <h2 className={s["panel-title"]}>Tools &amp; resources</h2>
      <ul className={s.tools}>
        {tools.map((t, i) => (
          <li key={i}>
            <a href={t.href}>
              <Icon name={t.icon} size={40} />
              <span>{t.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );

  const az = (
    <>
      <h2 className={s["panel-title"]}>A-Z index</h2>
      <AzIndex groups={azIndex()} />
    </>
  );

  return <SiteMenuDialog stories={stories} panels={{ main, search, tools: toolsPanel, az }} />;
}
