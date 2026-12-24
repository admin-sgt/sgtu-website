#!/usr/bin/env python3
"""
Build the CMS seed bundle for one school from the scrape (run after extract.py,
download_media.py and download_docs.py).

    tools/scrape-official/.venv/bin/python tools/scrape-official/seed_school.py masscomm

Writes out/seed/<school>.json: the school (home, about, Dean, alumni pages) and
its programmes, people and articles, shaped like the Strapi content types in
cms/src/api. Rich text is Markdown. Every image or file is {"file": absolute
local path, "alt"/"name", "url": source URL}; anything not downloaded is left
out. cms/scripts/seed.js loads the bundle into Strapi.

Text is copied as published. Only the home page needs per-school parsing; the
section finders below match the masscomm layout and return nothing elsewhere.
"""
import json, os, re, sys, urllib.parse
from markdownify import markdownify
from bs4 import BeautifulSoup

import extract
from extract import text

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
BASE = "https://sgtuniversity.ac.in"

# Programme names and short titles, in the words of each programme page (overview
# sentence or Open Graph title): the tabs template shows no name of its own.
PROGRAMME_NAMES = {
    "ba-in-journalism-and-mass-communication-bjmc": ("Bachelor of Arts in Journalism and Mass Communication (Hons. with Research)", "BAJMC"),
    "mjmc-master-in-arts-journalism-and-mass-communication": ("Master of Arts in Journalism and Mass Communication", "MAJMC"),
    "phd-in-jmc-journalism-and-mass-communication": ("Doctor of Philosophy (PhD) in Journalism and Mass Communication", "PhD JMC"),
    "professional-certificate-acting-theatre-arts": ("Professional Certificate in Acting & Theatre Arts", "Acting & Theatre Arts"),
    "professional-certificate-digital-media-generative-ai": ("Professional Certificate in Digital Media & Generative AI", "Digital Media & Generative AI"),
    "professional-certificate-drone-media-production": ("Professional Certificate in Drone Media Production", "Drone Media Production"),
    "professional-certificate-film-production-techniques": ("Professional Certificate in Film Production", "Film Production"),
    "professional-certificate-graphics-animation": ("Professional Certificate in Graphics & Animation", "Graphics & Animation"),
    "ba-hons-in-english": ("Bachelor of Arts (Hons.) (English)", "BA (Hons.) English"),
}
# Accreditation logos have alt text "Accreditation 1…5"; the file names say what they are.
LOGO_NAMES = {"IIRF": "IIRF", "Gyan_Vigyan_Vimuktey": "Gyan Vigyan Vimuktey", "Govt_of_Haryana": "Government of Haryana",
              "AIU": "Association of Indian Universities", "ISO": "ISO", "Qs_I_Gauge": "QS I-GAUGE"}
GENERIC_IMAGES = re.compile(r"processflow|ctaBgImg|IIRF|Gyan_Vigyan|Govt_of_Haryana|AIU\.|ISO\.|Qs_I_Gauge|Textures", re.I)

files = {}
for name in ("media.json", "documents.json"):
    for r in json.load(open(os.path.join(OUT, name))):
        if r.get("status") == 200 and r.get("file"):
            files[r["url"]] = os.path.join(OUT, r["file"])


def media(src, alt=None):
    """Local file for a source URL, or None when it was not downloaded."""
    if not src:
        return None
    src = urllib.parse.urljoin(BASE + "/", src)
    path = files.get(src) or files.get(urllib.parse.unquote(src)) or files.get(urllib.parse.quote(src, safe=":/?&=%#"))
    return {"file": path, "alt": (alt or "").strip() or None, "url": src} if path else None


def md(html):
    """HTML to Markdown; images are dropped (they are separate media fields)."""
    if not html:
        return None
    soup = BeautifulSoup(html, "lxml")
    for img in soup.find_all("img"):
        img.decompose()
    out = markdownify(str(soup), heading_style="ATX", bullets="-", strip=["span"])
    # source HTML wraps lines mid-sentence; join them unless the next line starts a block
    out = re.sub(r"(?<!\n)\n(?!\n|\s*(?:[-*#>|]|\d+\.\s))", " ", out)
    out = re.sub(r"[ \t]{2,}", " ", out)
    out = re.sub(r"(?m)^[ \t\u00a0]+$", "", out)  # paragraphs holding only &nbsp;
    out = re.sub(r"\n{3,}", "\n\n", out).strip()
    return out or None


def slugify(slug):
    """URL-safe ASCII slug; the old URL stays in legacyUrl for the redirect map."""
    return re.sub(r"[^a-z0-9.]+", "-", urllib.parse.unquote(slug).lower()).strip("-.")


def items(texts):
    return [{"text": t} for t in texts if t]


def seo(item):
    s = item.get("seo") or {}
    return {
        "metaTitle": s.get("title"), "metaDescription": s.get("description"), "keywords": s.get("keywords"),
        "canonicalUrl": s.get("canonical"), "robots": s.get("robots"),
        "ogTitle": s.get("ogTitle"), "ogDescription": s.get("ogDescription"),
        "ogImage": media(s.get("ogImage"), s.get("ogTitle")), "structuredData": s.get("jsonLd"),
    }


def load_raw(url):
    rec = url.split("ac.in/")[1] if "ac.in/" in url else "index"
    return extract.load(os.path.join(OUT, "raw", rec + ".html"), url)


def section_after(soup, heading_re):
    """The top-level <section> (or parent block) whose heading matches."""
    h = soup.find(lambda t: t.name in ("h1", "h2", "h3") and re.search(heading_re, text(t)))
    if not h:
        return None, None
    return h, (h.find_parent("section") or h.parent.parent)


def school_bundle(slug, data):
    site = next(s for s in json.load(open(os.path.join(ROOT, "apps/web-v2/src/content/sites.json"))) if s["id"] == slug)
    url = f"{BASE}/{slug}"
    page = next(p for p in data["pages"] if p["url"].rstrip("/") == url)
    soup = load_raw(url)
    main = extract.main_el(soup)

    # blurb: the one the new site already shows (src/data/legacy/schools.ts), else the registry description
    ts = open(os.path.join(ROOT, "apps/web-v2/src/data/legacy/schools.ts")).read()
    m = re.search(rf'slug: "{re.escape(slug)}",.*?blurb:\s*"((?:[^"\\]|\\.)*)"', ts, re.S)
    out = {"slug": slug, "name": site["name"], "shortName": site.get("shortName"), "cluster": site.get("cluster"),
           "blurb": m.group(1) if m else site.get("description"), "legacyUrl": url, "seo": seo(page)}
    if (m := re.search(r"\(([A-Z]{3,6})\)", page["text"])):
        out["acronym"] = m.group(1)

    # hero: headline, highlight bullets, brochure
    tag = main.find("h1")
    if tag:
        out["tagline"] = text(tag)
        box = tag.parent
        while box and not box.find("li"):
            box = box.parent
        out["highlights"] = items([text(li) for li in box.find_all("li")][:8]) if box else []
    for a in main.find_all("a", href=True):
        if text(a).lower() == "brochure":
            out["brochure"] = media(a["href"], "Brochure")
            break

    # introduction: the second h1 and its paragraphs, with the image beside it
    h1s = main.find_all("h1")
    if len(h1s) > 1:
        intro = h1s[1].find_parent("section")
        out["introTitle"] = text(h1s[1])
        out["intro"] = "\n\n".join(text(p) for p in intro.find_all("p") if text(p))
        img = intro.find("img")
        out["introImage"] = media(img["src"], img.get("alt")) if img else None
        if slug == "masscomm":  # main.webp is the same photograph as the hero below
            out["introImage"] = None

    h, sec = section_after(main, r"By Graduation")
    if sec:
        out["outcomes"] = items([text(li) for li in sec.find_all("li")])
    h, _ = section_after(main, r"^\s*Career Pathways\s*$")
    if h:
        names = [text(e) for e in h.parent.find_all(["a", "span"]) if text(e) and len(text(e)) < 60]
        out["careerPathways"] = items(list(dict.fromkeys(names)))

    h, sec = section_after(main, r"Our Accreditations")
    if sec:
        out["accreditations"] = []
        for img in sec.find_all("img"):
            stem = os.path.splitext(os.path.basename(urllib.parse.unquote(img["src"])))[0]
            name = LOGO_NAMES.get(stem, stem.replace("_", " "))
            if (ref := media(img["src"], name)):
                out["accreditations"].append({"name": name, "image": ref})
    h, sec = section_after(main, r"Our Recruiters")
    if sec:
        out["recruiters"] = [{"name": img.get("alt") or "", "image": ref} for img in sec.find_all("img")
                             if (ref := media(img["src"], img.get("alt")))]

    for key in ("Vision", "Mission"):
        h = main.find("h2", string=re.compile(rf"^\s*{key}\s*$"))
        nxt = h.find_next("p") if h else None
        out[key.lower()] = text(nxt) if nxt else None

    h, sec = section_after(main, r"^\s*Why Choose")
    if sec:
        out["whyChoose"] = []
        for h3 in sec.find_all("h3"):
            p = h3.find_next("p")
            out["whyChoose"].append({"title": text(h3), "text": text(p) if p else None})

    h, sec = section_after(main, r"Industry Advisory Board")
    if h:
        out["advisoryBoard"] = []
        for a in h.find_all_next("a", class_="professor"):
            img = a.find("img")
            out["advisoryBoard"].append({"name": text(a.find("h3")), "role": text(a.find("p")) or None,
                                         "photo": media(img["src"], text(a.find("h3"))) if img else None})

    out["labs"] = []
    for lab in main.select(".labslideContent"):
        img, h3 = lab.find("img"), lab.find("h3")
        if h3:
            out["labs"].append({"title": text(h3), "image": media(img["src"], text(h3)) if img else None})

    h, sec = section_after(main, r"Alumni Testimonials")
    if sec:
        out["testimonials"] = []
        for h4 in sec.find_all("h4"):
            card = h4.parent
            while card and not card.find("p", class_=re.compile("mb-6")):
                card = card.parent
            quote = card.find("p", class_=re.compile("mb-6")) if card else None
            role = h4.find_next("p")
            img = h4.find_previous("img")
            out["testimonials"].append({"name": text(h4), "role": text(role) if role else None,
                                        "quote": text(quote) if quote else None,
                                        "photo": media(img["src"], text(h4)) if img else None})

    # Dean: message from the home page, profile from meet-the-dean
    h, sec = section_after(main, r"Message From Our Dean")
    dean = {}
    if sec:
        dean["message"] = "\n\n".join(text(p) for p in sec.find_all("p") if len(text(p)) > 40)
        img = sec.find("img")
        dean["photo"] = media(img["src"], None) if img else None
    md_page = next((p for p in data["pages"] if p["url"].rstrip("/") == f"{url}/meet-the-dean"), None)
    if md_page:
        ds = extract.main_el(load_raw(md_page["url"]))
        heads = ds.find_all(["h1", "h2"])
        dean["name"] = text(heads[0]) if heads else None
        dean["role"] = text(heads[1]).replace(" - ", ", ") if len(heads) > 1 else None
        if (m := re.search(r"[\w.+-]+@[\w-]+\.[\w.]+", md_page["text"])):
            dean["email"] = m.group(0)
        dean["bio"] = "\n\n".join(text(p) for p in ds.find_all("p") if len(text(p)) > 80)
        if dean.get("photo"):
            dean["photo"]["alt"] = dean["name"]
    if dean:
        out["dean"] = dean

    about = next((p for p in data["pages"] if p["url"].rstrip("/") == f"{url}/about"), None)
    if about:
        am = extract.main_el(load_raw(about["url"]))
        # the h1 sits in the banner; the text is every paragraph before "Our Students' Stories"
        stop = am.find(lambda t: t.name in ("h2", "h3") and "Stories" in text(t))
        paras = [text(p) for p in am.find_all("p") if text(p) and (not stop or p.find_next(lambda t: t is stop))]
        out["about"] = "\n\n".join(paras) or None

    alumni = next((p for p in data["pages"] if p["url"].rstrip("/") == f"{url}/star-alumni"), None)
    if alumni:
        am = extract.main_el(load_raw(alumni["url"]))
        out["alumni"] = []
        for card in am.select(".news"):
            h, blob, img = card.find(["h2", "h3", "h4"]), text(card), card.find("img")
            role = re.search(r"Profile & Company:\s*(.+?)(?:\s*Batch:|$)", blob)
            batch = re.search(r"Batch:\s*([\d\s–-]+)", blob)
            if h and role:
                out["alumni"].append({"name": text(h), "role": role.group(1).strip(), "batch": batch.group(1).strip() if batch else None,
                                      "photo": media(img["src"], text(h)) if img else None})

    out["feesPdf"] = media(f"{BASE}/assets/docs/fees/mass-communication.pdf" if slug == "masscomm" else None, "Fee structure")
    hero = os.path.join(ROOT, "apps/web-v2/src/media/photos/media-control-room.jpg")
    if slug == "masscomm" and os.path.exists(hero):  # the hero the new site already uses
        out["hero"] = {"file": hero, "alt": "Students in the broadcast control room", "url": None}
    return out


LEVEL = [(r"phd|doctor", "PhD"), (r"certificate", "Certificate"), (r"diploma", "Diploma"),
         (r"post\s*grad|master|^m", "PG"), (r".", "UG")]


def list_texts(html):
    """List items of a tab, or its paragraphs when it has no list."""
    if not html:
        return []
    soup = BeautifulSoup(html, "lxml")
    rows = [[text(td) for td in tr.find_all("td")] for tr in soup.find_all("tr")]
    rows = [r for r in rows if len(r) == 2 and r[0] and r[1]]
    if rows:  # two-column tables: "1. Title:" | "text"
        return [f"{re.sub(r'^\d+\.\s*', '', a).rstrip(':').strip()}: {b}" for a, b in rows]
    lis = [text(li) for li in soup.find_all("li")]
    return [t for t in (lis or [text(p) for p in soup.find_all("p")]) if t]


def programme(g):
    soup = load_raw(g["url"])
    name, short = PROGRAMME_NAMES.get(g["slug"], (g["name"], None))
    key = {k: v for k, v in g["keyInfo"].items() if v and v.lower() != "click here"}
    level_src = (key.get("Program Level") or "") + " " + name
    level = next(lv for rx, lv in LEVEL if re.search(rx, level_src.strip(), re.I))
    tab = lambda *names: next((g["tabs"][n] for n in names if n in g["tabs"]), None)
    fees_html = tab("Fees & Scholarships", "Fees")
    fees_lines = list_texts(fees_html)
    documents = []
    for tr in soup.find_all("tr"):
        a = tr.find("a", href=True)
        if a and re.search(r"brochure", text(tr), re.I) and (ref := media(a["href"], "Programme brochure")):
            documents.append(ref)
    image = next((i for i in g["images"] if not GENERIC_IMAGES.search(i["src"])), None)
    p = {
        "slug": slugify(g["slug"]), "title": name, "shortTitle": short, "level": level,
        "duration": key.get("Duration"), "mode": key.get("Study Mode") or key.get("Delivery Mode"),
        "overview": md(tab("Overview")) if g["tabs"] else None,
        "specialisations": items([s.strip() for s in (key.get("Specializations") or "").split(",")]),
        "eligibility": items(list_texts(tab("Eligibility"))),
        "fees": [{"label": "Programme fee", "amount": key["Fees"]}] if key.get("Fees") else [],
        "scholarships": items([t for t in fees_lines if re.search(r"scholar", t, re.I)]),
        "learningOutcomes": items(list_texts(tab("Learning Outcomes", "Learning outcomes"))),
        "careerPathways": items(list_texts(tab("Career Pathway"))),
        "keyInfo": [{"label": k, "value": v} for k, v in key.items()],
        "faqs": [{"question": f["q"], "answer": f["a"]} for f in g["faqs"]],
        "body": None if g["tabs"] else md(g["html"]),
        "image": media(image["src"], image.get("alt") or name) if image else None,
        "documents": documents, "legacyUrl": g["url"], "seo": seo(g),
    }
    return p


def person(x, order):
    info = dict(x["info"])
    take = lambda k: info.pop(k, None)
    return {
        "slug": slugify(x["slug"]), "name": x["name"], "designation": x["designation"],
        "department": take("Department"), "qualification": take("Qualification"),
        "experience": take("Total Years of Work Experience"), "email": take("Email"),
        "details": [{"label": k, "value": v} for k, v in info.items() if v and v != "-"],
        "sections": [{"title": t, "items": items(v)} for t, v in x["sections"].items()],
        "photo": media(x["photo"]["src"], x["name"]) if x.get("photo") else None,
        "order": order, "legacyUrl": x["url"], "seo": seo(x),
    }


def article(a, kind):
    imgs = [i for i in a["images"] if not GENERIC_IMAGES.search(i["src"])]
    refs = [r for i in imgs if (r := media(i["src"], i.get("alt") or a["title"]))]
    if not refs and (og := media((a.get("seo") or {}).get("ogImage"), a["title"])):
        refs = [og]  # blog posts often show their picture only as the share image
    body = md(a["html"])
    summary = (a.get("seo") or {}).get("description") or next((t for t in (body or "").split("\n\n") if len(t) > 60), None)
    return {
        "kind": kind, "slug": slugify(a["slug"]), "title": a["title"], "date": a["date"],
        "summary": summary, "body": body, "image": refs[0] if refs else None, "gallery": refs[1:],
        "legacyUrl": a["url"], "seo": seo(a),
    }


def main():
    slug = sys.argv[1] if len(sys.argv) > 1 else "masscomm"
    data = {n: json.load(open(os.path.join(OUT, "data", f"{n}.json"))) for n in ("pages", "programmes", "professors", "news", "blogs")}
    mine = lambda n: [i for i in data[n] if i["school"] == slug]

    # people in the order the school's about page lists them
    about = next((p for p in data["pages"] if p["url"].rstrip("/") == f"{BASE}/{slug}/about"), None)
    rank = {h: i for i, h in enumerate(about["headings"])} if about else {}
    people = sorted(mine("professors"), key=lambda x: rank.get(x["name"], 999))

    bundle = {
        "school": school_bundle(slug, data),
        "programmes": [programme(g) for g in mine("programmes")],
        "people": [person(x, i + 1) for i, x in enumerate(people)],
        "articles": [article(a, "event" if "/events/" in a["url"] else "news") for a in mine("news")]
                    + [article(a, "blog") for a in mine("blogs")],
    }
    os.makedirs(os.path.join(OUT, "seed"), exist_ok=True)
    path = os.path.join(OUT, "seed", f"{slug}.json")
    json.dump(bundle, open(path, "w"), ensure_ascii=False, indent=1)
    s = bundle["school"]
    print(f"{path}\n  school: " + ", ".join(f"{k} {len(v)}" for k, v in s.items() if isinstance(v, list)))
    print(f"  programmes {len(bundle['programmes'])}, people {len(bundle['people'])}, articles {len(bundle['articles'])}")
    refs = json.dumps(bundle).count('"file":')
    print(f"  {refs} media references")


if __name__ == "__main__":
    main()
