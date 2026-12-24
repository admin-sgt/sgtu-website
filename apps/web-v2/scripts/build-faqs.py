#!/usr/bin/env python3
"""
Build src/data/faqs.json from the faculty FAQ documents in docs/fwdfacultywisefaqs.

    python3 apps/web-v2/scripts/build-faqs.py

Needs macOS `textutil` (converts .docx to text). The documents are not uniform
(bulleted, numbered "1.", "Q1.", "Q-1", questions run into the answer on one
line), so a question is a short stretch of text that ends in "?" at the start of
a line, or after a number or "Q" marker. Everything after it, up to the next
question, is the answer. Check the printed counts against the documents after
changing either.
"""
import glob, json, os, re, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
SRC = os.path.join(ROOT, "docs", "fwdfacultywisefaqs")
OUT = os.path.join(ROOT, "apps", "web-v2", "src", "data", "faqs.json")

# document -> faculty slug (see src/data/legacy/schools). "general" = whole university.
FILES = {
    "Aggriculture": "agri",
    "applied and basic science": "science",
    "behavioural Sciences": "bhs",
    "commerce": "cm",
    "engg": "engineering",
    "Fashion Designing": "fashion",
    "general questions": "general",
    "Hotel managment": "htm",
    "Law faqs": "law",
    "Masscomm": "masscomm",
    "nursing": "nursing",
    "Pharmacy": "pharmacy",
    "Physiotherapy": "physiotherapy",
}

WH = r"(?:What|Which|Who|Whom|Whose|Where|When|Why|How|Is|Are|Was|Were|Do|Does|Did|Can|Could|Will|Would|Should|Shall|May|Please)"
BULLET = re.compile(r"^[\s•·▪‣◦\-–*●○]+")
MARK = re.compile(r"^\s*(?:Q\s*-?\s*\d+\s*[.):\-]?\s*|\d+\s*[.)]\s*)")
# a question marker in the middle of a line: "... Q11. Is Pharmacy only..." or "... 6. What is the ..."
INLINE = re.compile(rf"(?<=\S)\s+(?=(?:Q\s*-?\s*\d+\s*[.):]|\d{{1,2}}\s*\.)\s*{WH}\b[^?\n]{{4,250}}\?)")
PROGRAMME = re.compile(r"^(?:Bachelor of Design|Master of Design|MBA Fashion Management|PhD Fashion)", re.I)
ANS = re.compile(r"^(?:ANS|Ans)\s*[-:.]?\s*\d*\s*[-:.]?\s*(?=\S)")
NOISE = re.compile(r"frequently asked questions|^faqs?\b|^faq\b", re.I)


def clean(s):
    s = s.replace("​", "").replace(" ", " ").replace("\t", " ")
    return re.sub(r"\s+", " ", s).strip()


def parse(text, slug):
    items, cur, programme = [], None, None
    for raw in text.split("\n"):
        t = clean(raw)
        if not t:
            continue
        for line in INLINE.split(t):
            line = clean(line)
            if not line:
                continue
            bullet = bool(BULLET.match(line)) and not MARK.match(BULLET.sub("", line))
            body = BULLET.sub("", line).strip()
            marked = bool(MARK.match(body))
            body = MARK.sub("", body).strip()
            m = re.match(r"^(.{8,260}?\?)\s*(.*)$", body)
            if m:
                cur = {"q": m.group(1), "a": [], "programme": programme}
                items.append(cur)
                if m.group(2):
                    cur["a"].append(m.group(2))
                continue
            if marked and re.match(rf"^{WH}\b", body) and len(body) <= 260:
                # numbered question with no question mark
                cur = {"q": body.rstrip(". ") + "?", "a": [], "programme": programme}
                items.append(cur)
                continue
            if slug == "fashion" and PROGRAMME.match(body) and len(body) < 90 and "." not in body.rstrip(". "):
                programme = re.sub(r"\s*\d+ Years? (UG|PG) Program\w*\s*$", "", body).strip()
                continue
            if cur is None or NOISE.search(body):
                continue
            cur["a"].append(("• " if bullet else "") + ANS.sub("", body))
    if slug == "fashion":
        split_fashion_tail(items)
    return items


def split_fashion_tail(items):
    """The Design document ends with notes on labs and what sets the School apart; they follow the last answer."""
    last = items[-1]["a"]
    at = next((n for n, l in enumerate(last) if l.lower().startswith("labs for practical exposure")), None)
    if at is None:
        return
    tail = last[at:]
    del last[at:]
    usp = next((n for n, l in enumerate(tail) if l.startswith("Unique Selling Proposition")), len(tail))
    items.append({"q": "What laboratories does the School of Design have?", "a": ["The School of Design has 11 labs for practical exposure:"] + tail[1:usp], "programme": None})
    items.append({"q": "What makes the School of Design different?", "a": tail[usp + 1:], "programme": None})


def main():
    out = []
    with tempfile.TemporaryDirectory() as tmp:
        for name, slug in FILES.items():
            docx = os.path.join(SRC, name + ".docx")
            txt = os.path.join(tmp, name + ".txt")
            subprocess.run(["textutil", "-convert", "txt", "-output", txt, docx], check=True)
            items = parse(open(txt, encoding="utf8").read(), slug)
            seen, kept = set(), []
            for i in items:
                key = (i["programme"], i["q"].lower())
                if not i["a"] or key in seen:
                    continue
                seen.add(key)
                kept.append(i)
            out.append({"slug": slug, "source": name + ".docx", "items": [
                {k: v for k, v in i.items() if v} for i in kept
            ]})
            print(f"{slug:14} {len(kept):4} questions  ({len(items) - len(kept)} dropped)")
    with open(OUT, "w", encoding="utf8") as f:
        json.dump({"faculties": out}, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("wrote", os.path.relpath(OUT, ROOT))


if __name__ == "__main__":
    sys.exit(main())
