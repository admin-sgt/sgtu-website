#!/usr/bin/env python3
"""
Turn the raw mirror from crawl.py into structured content, one JSON file per
content type, ready to import into the CMS.

    tools/scrape-official/.venv/bin/python tools/scrape-official/extract.py

Reads out/pages.jsonl and out/raw/. Writes out/data/<type>.json:
  professors, programmes, news, blogs, departments, pages (everything else).

Every item keeps its source URL, school (first path segment), slug, title,
meta description, images, the main content as clean HTML (only p, h2-h4,
lists, links, emphasis, tables, images; no classes or inline styles) and as
plain text, plus the fields specific to its type. Text is copied as published.
"""
import collections, json, os, re, urllib.parse
from bs4 import BeautifulSoup, Comment, NavigableString

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
TYPES = ["professors", "programmes", "news-and-events", "blogs", "departments", "events", "our-officers"]
KEEP = {"p", "h2", "h3", "h4", "ul", "ol", "li", "a", "strong", "b", "em", "i", "table", "thead",
        "tbody", "tr", "th", "td", "img", "br", "blockquote"}
ATTRS = {"a": ["href"], "img": ["src", "alt"], "td": ["colspan", "rowspan"], "th": ["colspan", "rowspan"]}
MONTHS = {m: i for i, m in enumerate(["january", "february", "march", "april", "may", "june", "july",
                                      "august", "september", "october", "november", "december"], 1)}


def text(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True) if el else "").strip()


def cf_email(hexstr):
    """Decode a Cloudflare-protected address (data-cfemail): XOR with the first byte."""
    key = int(hexstr[:2], 16)
    return "".join(chr(int(hexstr[i:i + 2], 16) ^ key) for i in range(2, len(hexstr), 2))


def parse_date(s):
    m = re.search(r"([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})", s or "")
    if m and m.group(1).lower() in MONTHS:
        return f"{m.group(3)}-{MONTHS[m.group(1).lower()]:02d}-{int(m.group(2)):02d}"
    m = re.search(r"(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+),?\s+(\d{4})", s or "")
    if m and m.group(2).lower() in MONTHS:
        return f"{m.group(3)}-{MONTHS[m.group(2).lower()]:02d}-{int(m.group(1)):02d}"
    return None


def load(path, url):
    soup = BeautifulSoup(open(path, "rb").read(), "lxml")
    for el in soup.find_all(string=lambda s: isinstance(s, Comment)):
        el.extract()
    for el in soup.select("[data-cfemail]"):
        el.replace_with(cf_email(el["data-cfemail"]))
    for a in soup.select('a[href^="/cdn-cgi/l/email-protection"]'):
        a["href"] = "mailto:" + a.get_text(strip=True)
    # JSON-LD is read before the scripts are removed
    soup.jsonld = []
    for sc in soup.find_all("script", type="application/ld+json"):
        try:
            soup.jsonld.append(json.loads(sc.string or ""))
        except ValueError:
            soup.jsonld.append({"_invalid": (sc.string or "").strip()})
    # <button> stays: FAQ accordions put the question in one. Tab buttons go.
    for el in soup(["script", "style", "noscript", "svg", "form", "iframe"]):
        el.decompose()
    # site chrome: header, footer, breadcrumbs, enquiry pop-ups, the closing "contact us" band
    for el in soup.select("header, footer, nav, .hsList, #inquiryPopup, .lsq-popup-widget, .breadcrumb, .tab-btn"):
        el.decompose()
    for h in soup.find_all("h3", class_="sectionTitle"):
        if "here to help you" in text(h):
            # smallest block holding the band; on some pages it shares a <section> with the article
            band = h.parent
            while band.parent and band.parent.name != "main" and not band.find("a", class_="whiteBtn"):
                band = band.parent
            band.decompose()
    for img in soup.find_all("img"):
        src = img.get("data-src") or img.get("src")
        if src:
            img["src"] = urllib.parse.urljoin(url, src)
    for a in soup.find_all("a", href=True):
        if not a["href"].startswith(("mailto:", "tel:", "#")):
            a["href"] = urllib.parse.urljoin(url, a["href"])
    return soup


def clean_html(el):
    """Main content as minimal semantic HTML."""
    if el is None:
        return ""
    el = BeautifulSoup(str(el), "lxml")
    for tag in el.find_all(True):
        if tag.name in ("html", "body"):
            continue
        if tag.name == "h1":
            tag.name = "h2"
        if tag.name not in KEEP:
            tag.unwrap()
            continue
        tag.attrs = {k: v for k, v in tag.attrs.items() if k in ATTRS.get(tag.name, [])}
    for tag in el.find_all(["p", "li", "h2", "h3", "h4", "strong", "em", "a"]):
        if not tag.get_text(strip=True) and not tag.find("img"):
            tag.decompose()
    body = el.body or el
    html = "".join(str(c) for c in body.contents)
    html = re.sub(r"[ \t\r\f\v]+", " ", html)
    return re.sub(r"\s*\n\s*", "\n", html).strip()


def images(el):
    out, seen = [], set()
    for img in (el.find_all("img") if el else []):
        src = img.get("src")
        if src and src not in seen and not re.search(r"logo|icon|whatsapp|arrow", src, re.I):
            seen.add(src)
            out.append({"src": src, "alt": img.get("alt") or None})
    return out


def title_of(soup):
    for sel in ["main h1", ".innerBanner h1", ".innerBanner h2", "main h2.sectionTitle"]:
        if (t := text(soup.select_one(sel))):
            return t
    og = soup.find("meta", property="og:title")
    t = og.get("content") if og else text(soup.title)
    return re.sub(r"\s*[-|–]\s*SGT University\s*$", "", t or "").strip() or None


def base(rec, soup, kind):
    path = urllib.parse.urlsplit(rec["final"]).path.strip("/")
    parts = path.split("/")
    desc = soup.find("meta", attrs={"name": "description"})
    return {
        "type": kind,
        "url": rec["final"].rstrip("/"),
        "school": parts[0] if len(parts) > 1 else None,
        "slug": re.sub(r"\.html$", "", parts[-1]) or "home",
        "title": title_of(soup),
        "metaTitle": text(soup.title) or None,
        "metaDescription": desc.get("content", "").strip() if desc else None,
        "seo": seo(soup, rec["final"]),
    }


META = {  # seo field -> <meta name/property>
    "description": "description", "keywords": "keywords", "robots": "robots", "author": "author",
    "ogTitle": "og:title", "ogDescription": "og:description", "ogImage": "og:image", "ogType": "og:type",
    "ogUrl": "og:url", "ogSiteName": "og:site_name", "ogLocale": "og:locale",
    "twitterCard": "twitter:card", "twitterTitle": "twitter:title",
    "twitterDescription": "twitter:description", "twitterImage": "twitter:image", "twitterSite": "twitter:site",
    "publishedTime": "article:published_time", "modifiedTime": "article:modified_time",
}


def seo(soup, url):
    """Every SEO tag on the page, as published, so the new site can keep or improve it."""
    tags = {}
    for m in soup.find_all("meta"):
        key = (m.get("name") or m.get("property") or "").lower()
        if key and m.get("content") is not None and key not in tags:
            tags[key] = m["content"].strip()
    out = {"title": text(soup.title) or None}
    for field, key in META.items():
        out[field] = tags.get(key) or None
    for field in ("ogImage", "twitterImage"):
        if out[field]:
            out[field] = urllib.parse.urljoin(url, out[field])
    canon = soup.find("link", rel="canonical")
    out["canonical"] = canon.get("href") if canon else None
    out["h1"] = [text(h) for h in soup.find_all("h1") if text(h)]
    out["jsonLd"] = soup.jsonld or None
    return out


def ld_date(item):
    """datePublished from JSON-LD or article:published_time, as YYYY-MM-DD."""
    seo_ = item["seo"]
    for d in seo_["jsonLd"] or []:
        for node in (d.get("@graph", [d]) if isinstance(d, dict) else d):
            if isinstance(node, dict) and node.get("datePublished"):
                return str(node["datePublished"])[:10]
    return (seo_["publishedTime"] or "")[:10] or None


def kind_of(url):
    parts = urllib.parse.urlsplit(url).path.strip("/").removesuffix(".html").split("/")
    if parts[-1] == "index":  # /x/blogs/index is the listing page, not an item
        return "page"
    for t in TYPES:
        if t in parts[:-1]:
            return t
    return "page"


def main_el(soup):
    return soup.select_one("main") or soup.body or soup


def professor(rec, soup):
    item = base(rec, soup, "professor")
    head = soup.select_one(".profileHeading")
    item["name"] = text(head.find("h1")) if head else item["title"]
    item["designation"] = text(head.find("h2")) if head else None
    photo = soup.select_one(".profilePhoto img")
    item["photo"] = {"src": photo["src"], "alt": photo.get("alt")} if photo and photo.get("src") else None
    info = {}
    for box in soup.select(".profileBrief .boxInfo"):
        label = box.find("strong")
        if label:
            key = text(label)
            label.extract()
            info[key] = text(box)
    item["info"] = info
    item["sections"] = {}
    for ex in soup.select(".profileExtras"):
        h = ex.find(["h3", "h4"])
        if h:
            items = [text(li) for li in ex.find_all("li")]
            h.extract()
            item["sections"][text(h)] = items or [text(ex)]
    content = soup.select_one(".profileContent")
    item["html"], item["text"] = clean_html(content), text(content)
    return item


def programme(rec, soup):
    """Two templates: the current one (tabs + "Key Information" table) and an older
    long-form page (h1 title, h2/h3 sections, a "Course Highlights" table)."""
    item = base(rec, soup, "programme")
    main = main_el(soup)
    h1 = main.find("h1")
    item["name"] = text(h1) or None
    item["nameNeedsReview"] = not item["name"]
    if not item["name"]:
        # the tabs template shows no name. SEO titles read "Top/Best Colleges for <name> in
        # Gurgaon, …" or "<name> Course, Syllabus, Fees…"; otherwise fall back to the slug.
        t = item["metaTitle"] or ""
        m = (re.search(r"Colleges? for (.+?) (?:Course )?in (?:Gurgaon|Gurugram|Haryana|Delhi)", t)
             or re.search(r"^(.+?) Course,", t))
        item["name"] = m.group(1).strip() if m else item["slug"].replace("-", " ").capitalize()
    item["tabs"], item["keyInfo"], item["faqs"] = {}, {}, []
    tabs = soup.select(".tab-content")
    if tabs:
        item["template"] = "tabs"
        for tab in tabs:
            h = tab.find("h2")
            name = text(h) if h else f"Tab {len(item['tabs']) + 1}"
            if h:
                h.extract()
            if name.lower() == "faqs":
                item["faqs"] = faqs(tab)
            item["tabs"][name] = clean_html(tab)
        info = next((h.parent for h in soup.find_all("h2") if text(h) == "Key Information"), None)
        body = soup.select_one(".tab-container")
    else:
        item["template"] = "long-form"
        info = next((t for t in main.find_all("table") if re.search(r"highlight", text(t.find_previous(["h2", "h3"])), re.I)), None)
        faq_h = next((h for h in main.find_all(["h2", "h3"]) if re.search(r"\bFAQs?\b|frequently asked", text(h), re.I)), None)
        if faq_h:
            item["faqs"] = faqs(faq_h.find_parent(["section"]) or faq_h.parent.parent)
        body = main
    for tr in (info.find_all("tr") if info else []):
        td = tr.find_all(["td", "th"])
        if len(td) == 2 and text(td[0]):
            item["keyInfo"][text(td[0])] = text(td[1])
    item["images"] = images(main)
    item["html"], item["text"] = clean_html(body), text(body)
    return item


def faqs(el):
    """Question/answer pairs: a question is a heading or bold line ending in '?'."""
    out, q, a = [], None, []
    for node in el.find_all(["h3", "h4", "strong", "b", "button", "p", "li", "div"], recursive=True):
        if node.find(["p", "div", "li"]):
            continue
        t = text(node)
        if t.endswith("?") and len(t) < 300 and node.name in ("h3", "h4", "strong", "b", "button", "p", "div"):
            if q:
                out.append({"q": q, "a": " ".join(a)})
            q, a = t, []
        elif q and t and t != q:
            a.append(t)
    if q:
        out.append({"q": q, "a": " ".join(a)})
    return out


def article(rec, soup, kind):
    """News items, events and blog posts share one layout: a title, a date line
    ("Updated on: …", or the date alone), a lead image and the text blocks."""
    item = base(rec, soup, kind)
    h = soup.select_one("main h1.sectionTitle, main h2.sectionTitle")
    body = soup.select_one(".entry-content")
    if body is None:
        body = (h.find_parent("section") if h else None) or main_el(soup)
    # date: the "Updated on" line, else the first short paragraph that is a date
    item["date"], date_el = None, None
    for p in body.find_all("p", limit=6):
        if len(text(p)) < 60 and (d := parse_date(text(p))):
            item["date"], date_el = d, p
            break
    if item["date"] is None and (u := soup.find(string=re.compile(r"Updated on", re.I))):
        item["date"] = parse_date(u.parent.get_text(" "))
    if item["date"] is None:
        item["date"] = ld_date(item)
    if date_el:
        date_el.extract()
    if h and body.find(lambda t: t is h):
        h.extract()
    item["images"] = images(body)
    item["html"], item["text"] = clean_html(body), text(body)
    return item


def department(rec, soup):
    item = base(rec, soup, "department")
    item["name"] = text(soup.select_one(".innerBanner h1")) or item["title"]
    for key in ("Vision", "Mission"):
        h = soup.find("h2", string=re.compile(rf"^\s*{key}\s*$"))
        # text sits in the next block, not always a sibling; a list (mission) is kept whole
        nxt = h.find_next(lambda t: t.name in ("p", "ul", "ol") and text(t)) if h else None
        item[key.lower()] = text(nxt) if nxt else None
    msg = soup.select_one(".dean-wrapper-content")
    if msg:
        who = msg.select_one(".dean-content-left")
        item["head"] = {"name": text(who.find("h4")) if who else None,
                        "role": text(who).replace(text(who.find("h4")) if who and who.find("h4") else "", "").strip() if who else None}
        if who:
            who.extract()
        for a in msg.select(".dean-content-right"):
            a.extract()
        item["head"]["message"] = text(msg)
    board = soup.find("h2", string=re.compile("Advisory Board"))
    item["advisoryBoard"] = []
    if board and (sec := board.find_parent("section")):
        for h3 in sec.find_all("h3"):
            role = h3.find_next_sibling()
            item["advisoryBoard"].append({"name": text(h3), "role": text(role) if role else None})
    item["labs"] = [text(t) for t in soup.select(".labslideText h3")]
    alumni = soup.find(["h1", "h2"], string=re.compile("Star Alumni"))
    item["alumni"] = [text(h) for h in alumni.find_all_next("h2", class_="text-lg")] if alumni else []
    item["images"] = images(main_el(soup))
    item["html"], item["text"] = clean_html(main_el(soup)), text(main_el(soup))
    return item


def page(rec, soup):
    item = base(rec, soup, "page")
    main = main_el(soup)
    item["headings"] = [text(h) for h in main.find_all(["h1", "h2", "h3"]) if text(h)]
    item["images"] = images(main)
    item["html"], item["text"] = clean_html(main), text(main)
    return item


def main():
    latest = {}
    with open(os.path.join(OUT, "pages.jsonl")) as f:
        for line in f:
            rec = json.loads(line)
            latest[rec["url"]] = rec
    # one item per final URL (several sitemap URLs redirect to the same page)
    pages = {}
    for rec in latest.values():
        if rec["status"] == 200 and rec.get("file"):
            pages.setdefault(rec["final"].rstrip("/").removesuffix(".html"), rec)

    out = collections.defaultdict(list)
    failed = []
    for key, rec in sorted(pages.items()):
        soup = load(os.path.join(OUT, rec["file"]), rec["final"])
        kind = kind_of(rec["final"])
        try:
            if kind == "professors" or kind == "our-officers":
                out["professors"].append(professor(rec, soup))
            elif kind == "programmes":
                out["programmes"].append(programme(rec, soup))
            elif kind in ("news-and-events", "events"):
                out["news"].append(article(rec, soup, "news"))
            elif kind == "blogs":
                out["blogs"].append(article(rec, soup, "blog"))
            elif kind == "departments":
                out["departments"].append(department(rec, soup))
            else:
                out["pages"].append(page(rec, soup))
        except Exception as e:  # keep going; report at the end
            failed.append((rec["final"], repr(e)))

    os.makedirs(os.path.join(OUT, "data"), exist_ok=True)
    for name, items in sorted(out.items()):
        with open(os.path.join(OUT, "data", f"{name}.json"), "w") as f:
            json.dump(items, f, ensure_ascii=False, indent=1)
        print(f"{name:12} {len(items):5}")
    for url, err in failed:
        print("  failed", url, err)


if __name__ == "__main__":
    main()
