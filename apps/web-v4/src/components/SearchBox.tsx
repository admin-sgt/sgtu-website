/**
 * Site search box. Until v4 has its own search, the query goes to Google,
 * limited to the university's domain (searchAction in data/menu.ts).
 */
import Icon from "./Icon";
import { searchAction } from "@/data/menu";
import s from "./SearchBox.module.css";

type Props = { id: string; label: string; placeholder?: string; size?: "md" | "lg" };

export default function SearchBox({ id, label, placeholder = "Search", size = "md" }: Props) {
  return (
    <form className={s["search-box"]} data-size={size} role="search" action={searchAction.url} method="get">
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      <input id={id} type="search" name="q" placeholder={placeholder} autoComplete="off" enterKeyHint="search" />
      <input type="hidden" name="as_sitesearch" value={searchAction.site} />
      <button type="submit" aria-label="Search">
        <Icon name="search" size={size === "lg" ? 26 : 22} />
      </button>
    </form>
  );
}
