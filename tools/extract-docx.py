"""Step 1 of the data pipeline: read the .docx and write a plain, ordered dump.

Uses only the Python standard library (zipfile + xml). Output goes to
tools/generated/raw.txt. Each line is one paragraph; table rows are written as
"TABLE-ROW | cell | cell". Run from the project root:  python tools/extract-docx.py
"""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "source" / "CauTrucDuLieu_TracNghiem_KhaiNiem.docx"
OUT = ROOT / "generated" / "raw.txt"


def paragraph_text(p):
    """Return the text of one paragraph, keeping tabs and line breaks."""
    parts = []
    for node in p.iter():
        if node.tag == W + "t":
            parts.append(node.text or "")
        elif node.tag == W + "tab":
            parts.append("\t")
        elif node.tag == W + "br":
            parts.append("\n")
    return "".join(parts)


def read_body(path):
    """Yield ('p', text) for paragraphs and ('tr', [cells]) for table rows, in order."""
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    body = root.find(W + "body")
    for el in body:
        if el.tag == W + "p":
            yield "p", paragraph_text(el)
        elif el.tag == W + "tbl":
            for tr in el.iter(W + "tr"):
                cells = []
                for tc in tr.findall(W + "tc"):
                    cells.append(" / ".join(paragraph_text(p) for p in tc.iter(W + "p")))
                yield "tr", cells


CHAPTER_IDS = {3: "rec", 4: "que", 5: "lst", 6: "tre", 8: "srt", 9: "sch"}
EXPECTED = {"rec": 19, "que": 16, "lst": 13, "tre": 21, "srt": 22, "sch": 36}
CHAPTER_RE = re.compile(r"^Chương (\d+) – (.+?) \((.+?)\)\s*\|\s*(\d+) câu")
QUESTION_RE = re.compile(r"^(\d+)\. (.*)$")
OPTION_RE = re.compile(r"\(([A-D])\)\s*")
PAGE_RE = re.compile(r"\s*\[tr\.(\d+)[^\]]*\]")
WARN_RE = re.compile(r"\s*⚠[^\[]*")
NOTE_RE = re.compile(r"\s*\((đề gốc.*)\)\s*$")


def split_options(text):
    """Split '(A) x (B) y ...' into {'A': 'x', 'B': 'y'}."""
    parts = OPTION_RE.split(text.strip())
    # parts = ['', 'A', 'x ', 'B', 'y ', ...]
    return {parts[i]: parts[i + 1].strip() for i in range(1, len(parts) - 1, 2)}


def parse_questions(lines, issues):
    """Parse Part A into a list of question dicts (zh/vi stem, options, page, flags)."""
    questions, chapter, current = [], None, None
    for raw in lines:
        line = raw.strip()
        if not line:
            continue
        m = CHAPTER_RE.match(line)
        if m:
            num = int(m.group(1))
            chapter = {"id": CHAPTER_IDS[num], "number": num, "vi": m.group(2), "zh": m.group(3), "count": int(m.group(4))}
            continue
        m = QUESTION_RE.match(line)
        if m and chapter and not line.startswith("→"):
            current = {"id": f"{chapter['id']}-{int(m.group(1)):03d}", "chapter": chapter["id"], "number": int(m.group(1)),
                       "page": None, "needsReview": False, "code": None, "zhStem": "", "viStem": "",
                       "zhOptions": {}, "viOptions": {}, "notes": []}
            body = m.group(2)
            if "⚠" in body:
                current["needsReview"] = True
            pm = PAGE_RE.search(body)
            if pm:
                current["page"] = int(pm.group(1))
            body = WARN_RE.sub("", PAGE_RE.sub("", body)).strip()
            stem, _, code = body.partition("  ")
            current["zhStem"], current["code"] = stem.strip(), (code.strip() or None)
            questions.append(current)
        elif line.startswith("→") and current:
            body = line[1:].strip()
            nm = NOTE_RE.search(body)
            if nm:
                current["notes"].append(nm.group(1))
                body = NOTE_RE.sub("", body)
            current["viStem"] = body.strip()
        elif line.startswith("(") and current:
            if "⚠" in line:
                current["needsReview"] = True
            opts = split_options(WARN_RE.sub("", line))
            target = "viOptions" if current["viStem"] else "zhOptions"
            current[target].update(opts)
        elif current:
            issues.append(f"{current['id']}: unexpected line: {line}")
    return questions


def parse_pages(text):
    """Turn 'tr.210–211' into [210, 211]; return [] if none."""
    nums = [int(n) for n in re.findall(r"\d{3}", text)]
    return [nums[0], nums[-1]] if nums else []


def parse_topics(lines):
    """Split Part B into topics: titles (vi, zh), source line, and raw content lines."""
    titles = []
    for raw in lines:
        m = re.match(r"^(\d+)\. (.+) \(([^()]+)\)$", raw.strip())
        if m and len(titles) < 24 and int(m.group(1)) == len(titles) + 1:
            titles.append({"vi": m.group(2), "zh": m.group(3)})
        elif len(titles) == 24:
            break
    start = next(i for i, l in enumerate(lines) if l.startswith("Nguồn:")) - 1
    topics, current = [], None
    for i in range(start, len(lines)):
        line = lines[i].rstrip()
        nxt = lines[i + 1] if i + 1 < len(lines) else ""
        if nxt.startswith("Nguồn:") and line and not line.startswith("Nguồn:"):
            head = re.split(r"\s{2,}", line.strip(), maxsplit=1)
            current = {"index": len(topics) + 1, "heading": head, "source": "", "pages": [], "lines": []}
            topics.append(current)
        elif line.startswith("Nguồn:") and current and not current["source"]:
            current["source"] = line
            current["pages"] = parse_pages(line)
        elif current:
            current["lines"].append(line)
    for t, title in zip(topics, titles):
        t["title"] = title
    return topics


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    lines = []
    for kind, value in read_body(SOURCE):
        if kind == "p":
            lines.append(value)
        else:
            lines.append("TABLE-ROW | " + " | ".join(value))
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {OUT} ({len(lines)} lines)")

    split = next(i for i, l in enumerate(lines) if l.startswith("PHẦN B"))
    issues = []
    questions = parse_questions(lines[:split], issues)
    topics = parse_topics(lines[split:])
    counts = {c: sum(1 for q in questions if q["chapter"] == c) for c in EXPECTED}
    print("questions per chapter:", counts)
    for c, n in EXPECTED.items():
        if counts[c] != n:
            issues.append(f"chapter {c}: expected {n} questions, found {counts[c]}")
    for q in questions:
        if len(q["zhOptions"]) != 4:
            issues.append(f"{q['id']}: zh options = {sorted(q['zhOptions'])}")
        if not q["viStem"]:
            issues.append(f"{q['id']}: missing Vietnamese stem")
    if len(topics) != 24:
        issues.append(f"expected 24 topics, found {len(topics)}")
    for name, data in (("questions.json", questions), ("topics.json", topics)):
        (OUT.parent / name).write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"questions: {len(questions)}, topics: {len(topics)}")
    print("issues:", *issues, sep="\n  ") if issues else print("no parse issues")
    return 1 if issues else 0


if __name__ == "__main__":
    sys.exit(main())
