# -*- coding: utf-8 -*-
"""收口质检：对 dist/ 静态站与 src/data 题库做一次全量自动扫描。

检查项：
  1. 题库与归档的数据一致性（数量、ID 唯一、无交叉、必填字段、状态）；
  2. 193 道在册题目的页面存在、必备板块齐全、无重复 id、无未渲染 Markdown、无内部编号泄露；
  3. 首页/单元页/归档页卡片数量与数据一致；
  4. dist 所有 HTML 的本地 href/src/srcset 与 CSS url() 是否都能落到真实文件（断链、断图）；
  5. 图片 alt、题图文件存在性；
  6. 本轮核对的 14 条归档题（13 道遗留 + 转档的 S15-01）题干与答案齐全。
"""
import json
import re
import sys
import urllib.parse
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SRC = ROOT / "src" / "data"
EXPECTED_UNITS = {"01": 24, "02": 10, "03": 64, "04": 37, "05": 24, "06": 23, "07": 11}
CHECK_ARCHIVE = [
    "S02-10", "S07-06", "S07-10", "S07-11", "S08-14", "S08-09", "S08-11", "S08-13",
    "S08-02", "S08-19", "S09-16", "S13-09", "S15-06", "S15-01",
]
INTERNAL_ID = re.compile(r"(?:S\d{2}-\d{2}|6A-\d{2}-\d{2})")

errors = []
warnings = []


def err(msg):
    errors.append(msg)


def main():
    qs = json.loads((SRC / "questions.json").read_text(encoding="utf-8"))
    arc = json.loads((SRC / "archive.json").read_text(encoding="utf-8"))

    # 1. 数据一致性
    qids = [q["id"] for q in qs]
    aids = [a["id"] for a in arc]
    if len(qids) != len(set(qids)):
        err("questions.json 存在重复 ID")
    if len(aids) != len(set(aids)):
        err("archive.json 存在重复 ID")
    if set(qids) & set(aids):
        err(f"在册与归档 ID 交叉：{sorted(set(qids) & set(aids))}")

    unit_counts = {}
    for q in qs:
        unit_counts[q["unit"]] = unit_counts.get(q["unit"], 0) + 1
        for k in ("id", "title", "unit", "source", "level", "answer", "clue", "stem", "solution"):
            if not str(q.get(k, "")).strip():
                err(f"{q['id']} 字段为空：{k}")
        if q.get("status") != "published":
            err(f"{q['id']} 状态不是 published：{q.get('status')}")
        if not (q.get("steps") or q.get("solution")):
            err(f"{q['id']} 既无 steps 也无 solution")
        for k in ("title", "answer", "clue", "stem", "solution"):
            m = INTERNAL_ID.search(str(q.get(k, "")))
            if m:
                err(f"{q['id']} 字段 {k} 含内部编号 {m.group(0)}")
        for s in q.get("steps") or []:
            for k in ("title", "body"):
                m = INTERNAL_ID.search(str(s.get(k, "")))
                if m:
                    err(f"{q['id']} 步骤 {k} 含内部编号 {m.group(0)}")
    if unit_counts != EXPECTED_UNITS:
        err(f"单元题量不符：{unit_counts} != {EXPECTED_UNITS}")
    if len(qs) != 193:
        err(f"在册题数 {len(qs)} != 193")
    if len(arc) != 88:
        err(f"归档题数 {len(arc)} != 88")

    # 1b. 单元03题型分类：64 道不重不漏，共 10 类
    raw_cats = json.loads((SRC / "unit03_categories.json").read_text(encoding="utf-8"))["categories"]
    if len(raw_cats) != 10:
        err(f"单元03分类数 {len(raw_cats)} != 10")
    unit03_ids = [q["id"] for q in qs if q["unit"] == "03"]
    cat_ids = []
    cat_name_of = {}
    for c in raw_cats:
        for qid in c["ids"]:
            cat_ids.append(qid)
            cat_name_of[qid] = c["name"]
    if len(cat_ids) != len(set(cat_ids)):
        err("单元03分类存在重复题目")
    if set(cat_ids) != set(unit03_ids):
        err(f"单元03分类与在册题目不一致：多 {sorted(set(cat_ids) - set(unit03_ids))}，缺 {sorted(set(unit03_ids) - set(cat_ids))}")

    # 2. 单题页检查
    for q in qs:
        p = DIST / "g6a" / "q" / q["id"].lower() / "index.html"
        if not p.exists():
            err(f"{q['id']} 页面不存在")
            continue
        h = p.read_text(encoding="utf-8")
        if 'id="stem"' not in h or "题目" not in h:
            err(f"{q['id']} 缺题目板块")
        if not any(x in h for x in ("分步解答", "规范解答")):
            err(f"{q['id']} 缺解答板块")
        if not any(x in h for x in ("答：", "答:", "答案")):
            err(f"{q['id']} 未见作答/答案文本")
        if q.get("stemImage") and not (DIST / q["stemImage"].lstrip("/")).exists():
            err(f"{q['id']} 题图缺失：{q['stemImage']}")
        if q["unit"] == "03" and cat_name_of.get(q["id"], "") not in h:
            err(f"{q['id']} 详情页缺少题型标签：{cat_name_of.get(q['id'], '')}")
        ids = re.findall(r'\sid="([^"]+)"', h)
        dups = sorted({x for x in ids if ids.count(x) > 1})
        if dups:
            err(f"{q['id']} 页面重复 id：{dups}")
        # 可见文本：剔除脚本/样式/MathML annotation 后检查
        visible = re.sub(r"<script.*?</script>|<style.*?</style>|<annotation.*?</annotation>", " ", h, flags=re.S)
        visible = re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", " ", visible)))
        if re.search(r"\*\*|\\dfrac|\\frac|\\times|\$[^$\n]{1,40}\$", visible):
            err(f"{q['id']} 页面疑似残留未渲染 Markdown/LaTeX")
        m = INTERNAL_ID.search(visible)
        if m:
            err(f"{q['id']} 页面可见文本含内部编号 {m.group(0)}")

    # 3. 列表页数量
    g6a = (DIST / "g6a" / "index.html").read_text(encoding="utf-8")
    qlinks = set(re.findall(r'href="(/g6a/q/[a-z0-9-]+/)"', g6a))
    if len(qlinks) != len(qs):
        err(f"/g6a/ 题链 {len(qlinks)} != {len(qs)}")
    for u, c in EXPECTED_UNITS.items():
        hu = (DIST / "g6a" / f"unit-{u}" / "index.html").read_text(encoding="utf-8")
        ls = set(re.findall(r'href="(/g6a/q/[a-z0-9-]+/)"', hu))
        if len(ls) != c:
            err(f"unit-{u} 题链 {len(ls)} != {c}")
    hu03 = (DIST / "g6a" / "unit-03" / "index.html").read_text(encoding="utf-8")
    if len(re.findall(r'class="qcard[^"]*"[^>]*data-cat="[^"]+"', hu03)) != 64:
        err("unit-03 卡片分类标记不是 64 道")
    for c in raw_cats:
        if f'data-filter="{c["id"]}"' not in hu03:
            err(f"unit-03 缺少分类筛选按钮：{c['name']}")
        if c["name"] not in hu03:
            err(f"unit-03 缺少分类名称：{c['name']}")
    ha = (DIST / "archive" / "index.html").read_text(encoding="utf-8")
    cards = len(re.findall(r'<article class="arc-card', ha))
    if cards != len(arc):
        err(f"/archive/ 卡片 {cards} != {len(arc)}")

    # 4. 全站本地链接/资源（HTML + CSS）
    attr_re = re.compile(r'''(?:href|src)\s*=\s*["']([^"']+)["']''', re.I)
    srcset_re = re.compile(r'''srcset\s*=\s*["']([^"']+)["']''', re.I)
    checked = 0

    def resolve(u):
        if not u or u.startswith(("http://", "https://", "mailto:", "tel:", "javascript:", "data:", "//", "#")):
            return None
        u = u.split("#")[0].split("?")[0]
        if not u or not u.startswith("/"):
            return None
        p = urllib.parse.unquote(u)
        cand = DIST / p.lstrip("/")
        if p.endswith("/"):
            cand = cand / "index.html"
        return cand

    htmls = list(DIST.rglob("*.html"))
    for f in htmls:
        h = f.read_text(encoding="utf-8", errors="ignore")
        h2 = re.sub(r"<script.*?</script>|<style.*?</style>", " ", h, flags=re.S)
        for u in attr_re.findall(h2):
            c = resolve(u)
            if c is None:
                continue
            checked += 1
            if not c.exists() and not Path(str(c) + ".html").exists():
                err(f"断链/断图 {f.relative_to(DIST)} -> {u}")
        for ss in srcset_re.findall(h2):
            for part in ss.split(","):
                u = part.strip().split(" ")[0]
                c = resolve(u)
                if c is None:
                    continue
                checked += 1
                if not c.exists():
                    err(f"srcset 断图 {f.relative_to(DIST)} -> {u}")
    css_checked = 0
    for f in DIST.rglob("*.css"):
        h = f.read_text(encoding="utf-8", errors="ignore")
        for m in re.finditer(r"url\(([\"']?)([^)\"']+)\1\)", h):
            u = m.group(2)
            if u.startswith(("data:", "http", "//", "#")):
                continue
            p = (f.parent / u).resolve() if not u.startswith("/") else (DIST / u.lstrip("/")).resolve()
            css_checked += 1
            if not p.exists():
                err(f"CSS 资源缺失 {f.relative_to(DIST)} -> {u}")
    # 图片 alt
    for f in htmls:
        if "legacy" in f.parts:
            continue
        h = f.read_text(encoding="utf-8", errors="ignore")
        for tag in re.findall(r"<img\b[^>]*>", h):
            if "alt=" not in tag:
                err(f"图片缺 alt：{f.relative_to(DIST)}")

    # 5. 本轮归档核对
    amap = {a["id"]: a for a in arc}
    for i in CHECK_ARCHIVE:
        a = amap.get(i)
        if not a:
            err(f"归档核对项缺失：{i}")
            continue
        if not str(a.get("stem", "")).strip() or not str(a.get("answer", "")).strip():
            err(f"本轮归档题仍缺题干或答案：{i}")
    for a in arc:
        miss = [k for k in ("title", "stem", "answer") if not str(a.get(k, "")).strip()]
        if miss and a["id"] not in CHECK_ARCHIVE:
            warnings.append(f"历史归档 {a['id']} 缺 {','.join(miss)}（不在本轮 13 题范围）")

    print(f"在册 {len(qs)} 题 / 归档 {len(arc)} 条 / 单元分布 {unit_counts}")
    print(f"HTML {len(htmls)} 页；检查本地 href/src/srcset {checked} 条，CSS 资源 {css_checked} 条")
    print(f"本轮核查归档 {len(CHECK_ARCHIVE)} 条：题干+答案齐全")
    for w in warnings:
        print("WARN", w)
    if errors:
        print(f"FAIL：{len(errors)} 项")
        for e in errors[:60]:
            print(" ERR", e)
        return 1
    print("PASS：无断链、断图、重复 id、空字段、未渲染 Markdown、内部编号泄露；板块与计数一致")
    return 0


if __name__ == "__main__":
    sys.exit(main())