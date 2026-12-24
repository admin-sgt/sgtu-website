#!/usr/bin/env python3
"""
Mirror sgtuniversity.ac.in as raw HTML, the first step of moving its content
into the CMS. Extraction into structured content is a separate step.

    tools/scrape-official/.venv/bin/python tools/scrape-official/crawl.py [--limit N]

Seeds: every sitemap listed in robots.txt. New internal links found on pages
are followed too, so pages missing from the sitemaps are not lost.
Obeys robots.txt (Disallow rules, so no /docs/ folders and no PDFs); 4
requests at a time. Resumable: URLs already in out/pages.jsonl are skipped,
except network failures (status 0), which are retried; links found on pages
already saved are queued again.

Output (out/ is git-ignored):
  out/raw/<path>.html   page HTML as served
  out/pages.jsonl       one line per URL: url, final URL, status, type, title, sha256
  out/assets.jsonl      images and documents referenced by each page (not downloaded)
"""
import argparse, hashlib, json, os, re, sys, threading, time
import urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup

BASE = "https://sgtuniversity.ac.in"
HOST = "sgtuniversity.ac.in"
UA = "SGTU-website-migration/1.0"
WORKERS = 4
DELAY = 0.25  # seconds each worker waits between requests
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
DOC_EXT = (".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".zip")
SKIP_EXT = DOC_EXT + (".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".mp4", ".css", ".js", ".ico", ".xml")

# Disallow rules for "User-agent: *", as regexes. urllib.robotparser is not
# used: it does not understand the * and $ wildcards this robots.txt relies on.
DISALLOW = []


def load_robots(text):
    group = False
    for line in text.splitlines():
        line = line.split("#", 1)[0].strip()
        key, _, value = line.partition(":")
        key, value = key.strip().lower(), value.strip()
        if key == "user-agent":
            group = value == "*"
        elif key == "disallow" and group and value:
            rx = re.escape(value).replace(r"\*", ".*")
            rx = rx[:-2] + "$" if rx.endswith(r"\$") else rx
            DISALLOW.append(re.compile(rx))


def allowed(url):
    u = urllib.parse.urlsplit(url)
    path = u.path + ("?" + u.query if u.query else "")
    return not any(rx.match(path) for rx in DISALLOW)


def fetch(url, timeout=30, tries=4):
    """(status, final URL, content type, body). Network errors are retried with
    backoff (5, 15, 45 s), so a short network drop does not lose pages."""
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,*/*"})
    for attempt in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.status, r.geturl(), r.headers.get_content_type(), r.read()
        except urllib.error.HTTPError as e:
            return e.code, url, e.headers.get_content_type() if e.headers else "", b""
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            if attempt == tries - 1:
                raise
            time.sleep(5 * 3 ** attempt)


def page_links(soup, page_url):
    """Crawlable page links and referenced assets (images, documents) of one page."""
    found, assets = [], []
    for a in soup.find_all("a", href=True):
        href = urllib.parse.urljoin(page_url, a["href"])
        if urllib.parse.urlsplit(href).path.lower().endswith(DOC_EXT):
            assets.append({"kind": "doc", "src": href, "text": a.get_text(" ", strip=True)[:200]})
        elif (n := normalise(a["href"], page_url)) and not n.lower().endswith(SKIP_EXT):
            found.append(n)
    for img in soup.find_all("img"):
        src = img.get("data-src") or img.get("src")
        if src and not src.startswith("data:"):
            assets.append({"kind": "img", "src": urllib.parse.urljoin(page_url, src), "alt": img.get("alt")})
    return found, assets


def normalise(href, page_url):
    """Absolute same-host page URL without query, fragment or trailing slash; None if not crawlable."""
    if not href or href.startswith(("mailto:", "tel:", "javascript:", "#", "data:")):
        return None
    u = urllib.parse.urlsplit(urllib.parse.urljoin(page_url, href.strip()))
    if u.scheme not in ("http", "https") or u.netloc.lower().removeprefix("www.") != HOST:
        return None
    path = re.sub(r"/{2,}", "/", u.path) or "/"
    if path != "/":
        path = path.rstrip("/")
    # The site serves /x and /x.html as the same page; many links use .html.
    path = path.removesuffix(".html")
    # Percent-encode non-ASCII (e.g. an en dash in a slug); urllib cannot send it raw.
    path = urllib.parse.quote(urllib.parse.unquote(path), safe="/-._~!$&'()*+,;=:@")
    return f"{BASE}{path}"


def sitemap_urls(robots_txt):
    # robots.txt lists /sitemap.xml, which is a 404; the main sitemap is sitemap_index.xml.
    maps = [BASE + "/sitemap_index.xml"] + re.findall(r"(?im)^sitemap:\s*(\S+)", robots_txt)
    seen, urls = set(), []
    while maps:
        sm = maps.pop()
        if sm in seen:
            continue
        seen.add(sm)
        status, _, _, body = fetch(sm)
        if status != 200:
            print(f"  sitemap {status}: {sm}", file=sys.stderr)
            continue
        # Several school sitemaps are not well-formed XML, so read <loc> with a regex.
        text = body.decode("utf-8", "replace")
        for loc in re.findall(r"<loc>\s*(.*?)\s*</loc>", text, re.S):
            if "<sitemapindex" in text:
                maps.append(loc)
            elif (n := normalise(loc, BASE + "/")):
                urls.append(n)
    print(f"{len(seen)} sitemaps, {len(set(urls))} URLs")
    return urls


def raw_path(url):
    path = urllib.parse.urlsplit(url).path.strip("/") or "index"
    path = urllib.parse.unquote(path)
    return os.path.join(OUT, "raw", re.sub(r"[^\w\-./]", "_", path) + ".html")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int, default=0, help="stop after this many new pages (testing)")
    args = ap.parse_args()

    os.makedirs(os.path.join(OUT, "raw"), exist_ok=True)
    robots_txt = fetch(BASE + "/robots.txt")[3].decode("utf-8", "replace")
    load_robots(robots_txt)
    pages_file = os.path.join(OUT, "pages.jsonl")
    latest = {}
    if os.path.exists(pages_file):
        with open(pages_file) as f:
            for line in f:
                rec = json.loads(line)
                # keyed by today's normal form: records from older runs may hold .html URLs
                key = normalise(rec["url"], BASE + "/") or rec["url"]
                if rec["status"] != 0 or key not in latest:
                    latest[key] = rec
    done = {u for u, r in latest.items() if r["status"] != 0}

    queue = sitemap_urls(robots_txt)
    if latest:  # resuming: links found on saved pages may not have been fetched yet
        for rec in latest.values():
            if rec.get("file"):
                with open(os.path.join(OUT, rec["file"]), "rb") as f:
                    queue += page_links(BeautifulSoup(f.read(), "lxml"), rec["final"])[0]
        print(f"resuming: {len(done)} done, {len(latest) - len(done)} to retry")
    queue = [u for u in dict.fromkeys(queue) if u not in done]
    queued = set(queue) | done
    lock = threading.Lock()
    pages_out = open(pages_file, "a")
    assets_out = open(os.path.join(OUT, "assets.jsonl"), "a")
    count = {"new": 0, "blocked": 0}

    def crawl(url):
        if not allowed(url):
            with lock:
                count["blocked"] += 1
            return []
        time.sleep(DELAY)
        try:
            status, final, ctype, body = fetch(url)
        except Exception as e:  # network error: record, move on
            status, final, ctype, body = 0, url, "", b""
            print(f"  error {url}: {e}", file=sys.stderr)
        rec = {"url": url, "final": final, "status": status, "type": ctype,
               "bytes": len(body), "fetched": time.strftime("%Y-%m-%dT%H:%M:%S")}
        found, assets = [], []
        if status == 200 and ctype == "text/html":
            path = raw_path(final)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "wb") as f:
                f.write(body)
            rec["file"] = os.path.relpath(path, OUT)
            rec["sha256"] = hashlib.sha256(body).hexdigest()
            soup = BeautifulSoup(body, "lxml")
            rec["title"] = soup.title.get_text(" ", strip=True) if soup.title else None
            found, assets = page_links(soup, final)
        with lock:
            pages_out.write(json.dumps(rec, ensure_ascii=False) + "\n")
            for a in assets:
                assets_out.write(json.dumps({"page": final, **a}, ensure_ascii=False) + "\n")
            count["new"] += 1
            if count["new"] % 100 == 0:
                pages_out.flush(); assets_out.flush()
                print(f"  {count['new']} fetched, {len(queue)} queued")
        return found

    with ThreadPoolExecutor(WORKERS) as pool:
        while queue and not (args.limit and count["new"] >= args.limit):
            batch = [u for u in queue[:WORKERS * 4] if u not in done]
            del queue[:WORKERS * 4]
            if args.limit:
                batch = batch[: max(0, args.limit - count["new"])]
            for found in pool.map(crawl, batch):
                for n in found:
                    if n not in queued:
                        queued.add(n)
                        queue.append(n)

    pages_out.close(); assets_out.close()
    print(f"done: {count['new']} fetched, {count['blocked']} blocked by robots.txt, {len(queue)} left in queue")


if __name__ == "__main__":
    main()
