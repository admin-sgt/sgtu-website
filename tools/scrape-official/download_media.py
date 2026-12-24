#!/usr/bin/env python3
"""
Download the images that the extracted content uses (run after extract.py).

    tools/scrape-official/.venv/bin/python tools/scrape-official/download_media.py

Collects every image URL in out/data/*.json (photo, images, share images in seo,
and <img> in html),
keeps only those on sgtuniversity.ac.in, and saves each once under
out/media/<path as on the site>. Resumable: files already on disk are skipped.
Writes out/media.json: url, local file, bytes, content type, sha256 (to spot
the same image uploaded under several names).

Documents (PDFs and the /docs/ folders) are not downloaded: robots.txt
disallows them. out/documents.json lists every document link found instead.
"""
import glob, hashlib, json, os, re, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor

from crawl import DOC_EXT, HOST, allowed, fetch, load_robots, BASE

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")


def image_urls():
    urls = set()
    for f in glob.glob(os.path.join(OUT, "data", "*.json")):
        for item in json.load(open(f)):
            if item.get("photo"):
                urls.add(item["photo"]["src"])
            for img in item.get("images", []):
                urls.add(img["src"])
            for key in ("ogImage", "twitterImage"):  # share images
                if (item.get("seo") or {}).get(key):
                    urls.add(item["seo"][key])
            for html in [item.get("html", "")] + list(item.get("tabs", {}).values()):
                urls.update(re.findall(r'<img[^>]+src="([^"]+)"', html))
    return sorted(u for u in urls if urllib.parse.urlsplit(u).netloc.removeprefix("www.") == HOST)


def local_path(url):
    path = urllib.parse.unquote(urllib.parse.urlsplit(url).path).lstrip("/")
    return os.path.join(OUT, "media", re.sub(r"[^\w\-./&]", "_", path))


def main():
    load_robots(fetch(BASE + "/robots.txt")[3].decode("utf-8", "replace"))
    urls = image_urls()
    print(f"{len(urls)} images referenced")

    def get(url):
        path = local_path(url)
        if urllib.parse.urlsplit(url).path.endswith("/"):  # <img> with an empty file name
            return {"url": url, "status": "no file name"}
        if os.path.isfile(path):
            body = open(path, "rb").read()
            return {"url": url, "file": os.path.relpath(path, OUT), "bytes": len(body),
                    "sha256": hashlib.sha256(body).hexdigest(), "status": 200}
        if not allowed(url):
            return {"url": url, "status": "robots"}
        time.sleep(0.25)
        quoted = urllib.parse.quote(url, safe=":/?&=%#")
        try:
            status, _, ctype, body = fetch(quoted)
        except Exception as e:
            print(f"  error {url}: {e}", file=sys.stderr)
            return {"url": url, "status": 0}
        if status != 200 or not ctype.startswith("image/"):
            return {"url": url, "status": status if status != 200 else "not an image", "type": ctype}
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(body)
        return {"url": url, "file": os.path.relpath(path, OUT), "bytes": len(body), "type": ctype,
                "sha256": hashlib.sha256(body).hexdigest(), "status": 200}

    with ThreadPoolExecutor(4) as pool:
        results = list(pool.map(get, urls))
    json.dump(results, open(os.path.join(OUT, "media.json"), "w"), indent=1)

    docs = {}
    assets = os.path.join(OUT, "assets.jsonl")
    for line in open(assets) if os.path.exists(assets) else []:
        a = json.loads(line)
        if a["kind"] == "doc":
            d = docs.setdefault(a["src"], {"url": a["src"], "text": a.get("text"), "pages": []})
            if a["page"] not in d["pages"]:
                d["pages"].append(a["page"])
    json.dump(sorted(docs.values(), key=lambda d: d["url"]), open(os.path.join(OUT, "documents.json"), "w"),
              ensure_ascii=False, indent=1)

    ok = [r for r in results if r["status"] == 200]
    print(f"{len(ok)} saved ({sum(r['bytes'] for r in ok) / 1e6:.0f} MB), "
          f"{len({r['sha256'] for r in ok})} distinct, {len(results) - len(ok)} failed; "
          f"{len(docs)} document links listed in out/documents.json")
    for r in results:
        if r["status"] != 200:
            print("  ", r["status"], r["url"])


if __name__ == "__main__":
    main()
