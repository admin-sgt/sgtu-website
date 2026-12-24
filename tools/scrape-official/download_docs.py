#!/usr/bin/env python3
"""
Download the documents (PDF, Word, Excel) linked from the site, and the images
download_media.py skipped because of robots.txt. Run after download_media.py.

    tools/scrape-official/.venv/bin/python tools/scrape-official/download_docs.py

robots.txt disallows /docs/ folders and PDFs for crawlers. These are the
University's own files and their download was authorised by SGT University's
CTO (27 Nov 2026), so robots.txt is not applied here. Only files on
sgtuniversity.ac.in are fetched; external links are left alone.

Saves each file once under out/documents/<path as on the site> (images under
out/media/). Resumable: files already on disk are skipped. Adds file, bytes,
type, sha256 and status to every entry of out/documents.json and updates the
skipped entries in out/media.json.
"""
import hashlib, json, os, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor

from crawl import HOST, fetch
from download_media import local_path

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")


def doc_path(url):
    return local_path(url).replace(os.path.join(OUT, "media"), os.path.join(OUT, "documents"), 1)


def get(url, path, want_image):
    if os.path.isfile(path):
        body = open(path, "rb").read()
        return {"file": os.path.relpath(path, OUT), "bytes": len(body),
                "sha256": hashlib.sha256(body).hexdigest(), "status": 200}
    time.sleep(0.25)
    try:
        status, _, ctype, body = fetch(urllib.parse.quote(url, safe=":/?&=%#"), timeout=120)
    except Exception as e:
        print(f"  error {url}: {e}", file=sys.stderr)
        return {"status": 0}
    if status != 200:
        return {"status": status, "type": ctype}
    if ctype == "text/html" or (want_image and not ctype.startswith("image/")):
        return {"status": "not a file (" + ctype + ")"}  # e.g. a soft 404 page
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(body)
    return {"file": os.path.relpath(path, OUT), "bytes": len(body), "type": ctype,
            "sha256": hashlib.sha256(body).hexdigest(), "status": 200}


def main():
    docs_file, media_file = os.path.join(OUT, "documents.json"), os.path.join(OUT, "media.json")
    docs, media = json.load(open(docs_file)), json.load(open(media_file))
    docs_here = [d for d in docs if urllib.parse.urlsplit(d["url"]).netloc.removeprefix("www.") == HOST]
    blocked = [m for m in media if m["status"] == "robots"]
    print(f"{len(docs_here)} documents on {HOST} ({len(docs) - len(docs_here)} external, skipped), "
          f"{len(blocked)} blocked images")

    jobs = [(d, d["url"], doc_path(d["url"]), False) for d in docs_here] + \
           [(m, m["url"], local_path(m["url"]), True) for m in blocked]
    done = 0
    with ThreadPoolExecutor(4) as pool:
        for (entry, *_), result in zip(jobs, pool.map(lambda j: get(*j[1:]), jobs)):
            entry.update(result)
            done += 1
            if done % 200 == 0:
                print(f"  {done}/{len(jobs)}")

    json.dump(docs, open(docs_file, "w"), ensure_ascii=False, indent=1)
    json.dump(media, open(media_file, "w"), indent=1)
    ok = [d for d in docs_here if d["status"] == 200]
    print(f"documents: {len(ok)} saved ({sum(d['bytes'] for d in ok) / 1e6:.0f} MB), "
          f"{len({d['sha256'] for d in ok})} distinct, {len(docs_here) - len(ok)} failed")
    print(f"images: {sum(m['status'] == 200 for m in blocked)} of {len(blocked)} saved")
    fails = {}
    for d in docs_here + blocked:
        if d["status"] != 200:
            fails[str(d["status"])] = fails.get(str(d["status"]), 0) + 1
    print("failures by status:", fails)


if __name__ == "__main__":
    main()
