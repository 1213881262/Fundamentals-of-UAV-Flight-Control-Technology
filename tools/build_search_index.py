#!/usr/bin/env python3
"""Generate assets/js/search-index.js from the built HTML pages.

Each entry carries a page, category, subject, nearest heading, anchor id and the
plain text. Run after editing page content:

    python3 tools/build_search_index.py      # source project: reads ./dist
    python3 tools/build_search_index.py .    # mirror repo: pages at repo root
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "dist"

PAGES = [
    ("index.html", "系统总览", ""),
    ("aero.html", "学科基础", "空气动力学"),
    ("control.html", "学科基础", "无人机控制"),
    ("fusion.html", "学科基础", "多源数据融合"),
    ("math.html", "学科基础", "线性代数"),
    ("signals.html", "学科基础", "信号与系统"),
    ("frameworks.html", "开源飞控框架", ""),
    ("gcs.html", "地面站与调试", ""),
    ("checklist.html", "起飞检查清单", ""),
    ("real-flight-single.html", "仿真与实战", "单机实飞"),
    ("real-flight-multi.html", "仿真与实战", "多机实飞"),
    ("sitl-single.html", "仿真与实战", "SITL 仿真-单机"),
    ("simulink-single.html", "仿真与实战", "Simulink 仿真-单机"),
    ("sitl-multi.html", "仿真与实战", "SITL 仿真-多机"),
    ("project-pitfalls.html", "仿真与实战", "项目实战难点"),
]

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input",
        "link", "meta", "param", "source", "track", "wbr"}

SKIP_CLASSES = {
    "refs", "hud-tools", "section-index", "hud-empty", "pager", "breadcrumb",
    "side-nav", "search-layer", "site-header", "mobile-nav", "site-footer",
    "skip-link", "scroll-progress", "search-suggest", "search-results",
}
SKIP_SECTION_IDS = {"directory", "foundations"}
BLOCK_TAGS = {"p", "li", "tr", "figcaption"}
HEADING_TAGS = {"h1", "h2", "h3", "h4"}


class Node:
    __slots__ = ("tag", "attrs", "children", "parent")

    def __init__(self, tag=None, attrs=None, parent=None):
        self.tag = tag
        self.attrs = attrs or {}
        self.children = []
        self.parent = parent


class TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#document")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, dict(attrs), self.stack[-1])
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        node = Node(tag, dict(attrs), self.stack[-1])
        self.stack[-1].children.append(node)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def classes(node):
    return set((node.attrs.get("class") or "").split())


def has_skip_ancestor(node):
    cur = node
    while cur is not None:
        if classes(cur) & SKIP_CLASSES:
            return True
        if cur.tag == "section" and cur.attrs.get("id") in SKIP_SECTION_IDS:
            return True
        if cur.tag == "thead":
            return True
        cur = cur.parent
    return False


WORD = re.compile(r"[A-Za-z0-9]")
CJK = re.compile(r"[\u4e00-\u9fff]")


def read_text(node):
    out = []

    def append(segment):
        if not segment:
            return
        tail = "".join(out).rstrip()
        head = segment.lstrip()
        if tail and head:
            before, after = tail[-1], head[0]
            if ((WORD.match(before) and (WORD.match(after) or CJK.match(after)))
                    or (CJK.match(before) and WORD.match(after))):
                out.append(" ")
        out.append(segment)

    def walk(n):
        for child in n.children:
            if isinstance(child, str):
                append(child)
            elif child.tag == "br":
                append(" ")
            elif child.tag in ("svg", "script", "style"):
                continue
            else:
                walk(child)

    walk(node)
    return re.sub(r"\s+", " ", "".join(out)).strip()


def build_page(filename, category, subject):
    html = (DIST / filename).read_text(encoding="utf-8")
    parser = TreeBuilder()
    parser.feed(html)
    parser.close()

    main = None

    def find(node):
        nonlocal main
        if node.tag == "main" and main is None:
            main = node
        for child in node.children:
            if not isinstance(child, str):
                find(child)

    find(parser.root)
    if main is None:
        raise SystemExit(f"no <main> in {filename}")

    entries = []
    state = {"heading": "", "heading_id": ""}

    def walk(node):
        if node.tag in HEADING_TAGS:
            text = read_text(node)
            if text:
                state["heading"] = text
                state["heading_id"] = node.attrs.get("id") or state["heading_id"]
                if state["heading_id"] and not has_skip_ancestor(node):
                    entries.append({
                        "p": filename,
                        "c": category,
                        "s": subject,
                        "h": text,
                        "a": state["heading_id"],
                        "t": text,
                    })
            return
        if node.tag in BLOCK_TAGS:
            if has_skip_ancestor(node):
                return
            text = read_text(node)
            if len(text) >= 2:
                anchor = node.attrs.get("id") or state["heading_id"]
                if anchor:
                    entries.append({
                        "p": filename,
                        "c": category,
                        "s": subject,
                        "h": state["heading"],
                        "a": anchor,
                        "t": text[:1600],
                    })
            return
        for child in node.children:
            if not isinstance(child, str):
                walk(child)

    walk(main)
    return entries


all_entries = []
for filename, category, subject in PAGES:
    page_entries = build_page(filename, category, subject)
    print(f"{filename:18s} {len(page_entries):4d} entries")
    all_entries.extend(page_entries)

payload = "window.SITE_SEARCH_INDEX = " + json.dumps(
    all_entries, ensure_ascii=False, separators=(",", ":")) + ";\n"
out = DIST / "assets" / "js" / "search-index.js"
out.write_text(payload, encoding="utf-8")
try:
    shown = out.relative_to(ROOT)
except ValueError:
    shown = out
print(f"wrote {shown} ({out.stat().st_size} bytes, {len(all_entries)} entries)")
