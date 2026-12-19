#!/usr/bin/env python3
"""把 Obsidian 写作讲义（含 > [!note]- 折叠块）转成可直接嵌入 Astro 的 HTML 字符串模块。

用法：
  python scripts/convert_obsidian_writing.py "来源.md" src/data/en/writing01.ts
"""
import json
import re
import sys
from pathlib import Path


def inline(s: str) -> str:
    s = s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    return s.strip()


def render_blocks(lines):
    out = []
    i = 0
    n = len(lines)
    while i < n:
        raw = lines[i]
        line = raw.strip()
        if not line or line == "---" or set(line) == {"_"}:
            i += 1
            continue
        if line.startswith("## "):
            out.append(f"<h2>{inline(line[3:])}</h2>")
            i += 1
            continue
        if line.startswith("### "):
            out.append(f"<h3>{inline(line[4:])}</h3>")
            i += 1
            continue
        if line.startswith("- "):
            items = []
            while i < n and lines[i].strip().startswith("- "):
                parts = [lines[i].strip()[2:].strip()]
                i += 1
                while i < n and lines[i].startswith("  ") and lines[i].strip() and not lines[i].strip().startswith("- "):
                    parts.append(lines[i].strip())
                    i += 1
                items.append("<li>" + "<br>".join(inline(p) for p in parts) + "</li>")
            out.append("<ul>" + "".join(items) + "</ul>")
            continue
        if line.startswith("|"):
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append(lines[i].strip().strip("|").split("|"))
                i += 1
            cells = [[c.strip() for c in r] for r in rows]
            head = cells[0]
            body = [r for r in cells[1:] if not all(set(c) <= {"-", ":", " "} for c in r)]
            html = ['<div class="w-table-wrap"><table class="w-table"><thead><tr>']
            html += [f"<th>{inline(c)}</th>" for c in head]
            html.append("</tr></thead><tbody>")
            for r in body:
                html.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
            html.append("</tbody></table></div>")
            out.append("".join(html))
            continue
        out.append(f"<p>{inline(line)}</p>")
        i += 1
    return out


def convert(md: str) -> str:
    lines = md.replace("\r", "").split("\n")
    html = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i].strip()
        if not line or set(line) == {"_"}:
            i += 1
            continue
        if line == "---":
            i += 1
            continue
        if line.startswith("## "):
            html.append(f"<h2>{inline(line[3:])}</h2>")
            i += 1
            continue
        if line.startswith("### "):
            html.append(f"<h3>{inline(line[4:])}</h3>")
            i += 1
            continue
        if line.startswith("> [!note]-"):
            title = line[len("> [!note]-"):].strip()
            i += 1
            body = []
            while i < n and lines[i].lstrip().startswith(">"):
                body.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            inner = render_blocks(body)
            html.append(
                '<details class="w-note"><summary>'
                + inline(title)
                + '</summary><div class="w-note-body">'
                + "".join(inner)
                + "</div></details>"
            )
            continue
        if line.startswith(">") and not line.startswith("> [!"):
            body = []
            while i < n and lines[i].lstrip().startswith(">") and not lines[i].lstrip().startswith("> [!"):
                body.append(re.sub(r"^\s*>\s?", "", lines[i]).strip())
                i += 1
            paras = [inline(p) for p in body if p]
            html.append("<blockquote>" + "".join(f"<p>{p}</p>" for p in paras) + "</blockquote>")
            continue
        # 连续普通块
        chunk = []
        while i < n:
            cur = lines[i].strip()
            if not cur:
                i += 1
                if chunk:
                    break
                continue
            if cur.startswith(("## ", "### ", ">")) or cur == "---":
                break
            chunk.append(lines[i])
            i += 1
        if chunk:
            html.extend(render_blocks(chunk))
    return "\n".join(html)


def main():
    src = Path(sys.argv[1])
    dst = Path(sys.argv[2])
    html = convert(src.read_text(encoding="utf-8"))
    export_name = f"{dst.stem}Html"
    dst.write_text(
        f"// 由 scripts/convert_obsidian_writing.py 从 {src.parent.name} 写作讲义自动生成，请改来源 md 后重新生成。\n"
        + f"export const {export_name} = " + json.dumps(html, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    print(f"generated {dst} ({len(html)} chars, {html.count('<details')} notes, {html.count('<table')} tables)")


if __name__ == "__main__":
    main()