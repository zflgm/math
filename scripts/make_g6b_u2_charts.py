# -*- coding: utf-8 -*-
"""
六下 U2《扇形统计图》题图生成脚本
运行：python scripts/make_g6b_u2_charts.py
输出：public/images/questions/u2-XX.svg
说明：所有扇形图的扇形角度均按题目数据真实比例绘制；被遮挡/未标出的部分用斜线底纹 + “?”；
      待填写的百分比用“（ ）%”占位。
"""
import html
import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "images", "questions")
W = 880

FONT = "'Microsoft YaHei','PingFang SC','Noto Sans SC','Source Han Sans SC',sans-serif"

INK = "#1e293b"
MUTED = "#5b6b82"
GRID = "#e6ecf5"
AXIS = "#8fa0b8"
LINE = "#d7e0ee"

BLUE = "#4a7cd6"
TEAL = "#2e9b92"
ORANGE = "#e08a3c"
PURPLE = "#8470c8"
GRAY = "#98a2b3"
CORAL = "#dc6655"
AMBER = "#e6b44a"
SKY = "#7db3e6"
MINT = "#7bc7b6"
GREEN = "#5f9e5c"

LIGHT_FILLS = {ORANGE, AMBER, GRAY, SKY, MINT}


def tcol(fill):
    return INK if fill in LIGHT_FILLS else "#ffffff"


def esc(s):
    return html.escape(str(s), quote=True)


def T(x, y, s, size=14, fill=INK, anchor="middle", weight=600, halo=False, opacity=None):
    extra = ' paint-order="stroke" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round"' if halo else ""
    if opacity is not None:
        extra += f' opacity="{opacity}"'
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{extra}>{esc(s)}</text>'
    )


def svg_doc(w, h, body, title):
    defs = (
        '<defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" '
        'patternTransform="rotate(45)"><rect width="9" height="9" fill="#eef2f8"/>'
        '<line x1="0" y1="0" x2="0" y2="9" stroke="#94a3b8" stroke-width="2.6"/></pattern></defs>'
    )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-label="{esc(title)}"><title>{esc(title)}</title>{defs}'
        f'<rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" rx="16" fill="#ffffff" stroke="#e2e8f2"/>{body}</svg>\n'
    )


def polar(cx, cy, r, deg):
    a = math.radians(deg - 90)
    return cx + r * math.cos(a), cy + r * math.sin(a)


def sector_path(cx, cy, r, start, end):
    x1, y1 = polar(cx, cy, r, start)
    x2, y2 = polar(cx, cy, r, end)
    large = 1 if (end - start) > 180 else 0
    return (
        f"M {cx:.1f} {cy:.1f} L {x1:.2f} {y1:.2f} "
        f"A {r} {r} 0 {large} 1 {x2:.2f} {y2:.2f} Z"
    )


def fill_attr(fill):
    return 'url(#hatch)' if fill == "hatch" else fill


def pie(cx, cy, r, slices, start=0.0, fs_name=14.5, fs_val=15.5, rfac=0.62):
    """slices: list of dict(value, color, name=None, txt=None, label=True, name_fs=None, val_fs=None, rfac=None, dx=0, dy=0)"""
    out = []
    # 扇形
    acc = start
    for s in slices:
        end = acc + s["value"] / 100.0 * 360.0
        d = sector_path(cx, cy, r, acc, end)
        out.append(
            f'<path d="{d}" fill="{fill_attr(s["color"])}" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round"/>'
        )
        s["_start"] = acc
        s["_end"] = end
        s["_mid"] = (acc + end) / 2.0
        acc = end
    # 标签
    for s in slices:
        if not s.get("label", True):
            continue
        mid = s["_mid"]
        span = s["_end"] - s["_start"]
        x, y = polar(cx, cy, r * s.get("rfac", rfac), mid)
        x += s.get("dx", 0)
        y += s.get("dy", 0)
        col = tcol(s["color"]) if s["color"] != "hatch" else INK
        name = s.get("name")
        txt = s.get("txt")
        nfs = s.get("name_fs", fs_name if span >= 34 else 13.0)
        vfs = s.get("val_fs", fs_val if span >= 34 else 13.5)
        if name and txt:
            out.append(T(x, y - 3, name, size=nfs, fill=col, weight=700))
            out.append(T(x, y + vfs + 2, txt, size=vfs, fill=col, weight=750))
        else:
            only = txt if txt else name
            out.append(T(x, y + vfs * 0.36, only, size=vfs, fill=col, weight=750))
    return "".join(out)


def legend(x, y, items, row_h=34, fs=15, sw=18, val_right=None, name_size=None):
    out = []
    for i, (fill, name, val) in enumerate(items):
        cy = y + i * row_h
        out.append(
            f'<rect x="{x}" y="{cy - 9}" width="{sw}" height="{sw}" rx="4" '
            f'fill="{fill_attr(fill)}" stroke="#9aa4b2" stroke-width="1.1"/>'
        )
        out.append(T(x + sw + 10, cy + 5, name, size=name_size or fs, fill=INK, anchor="start", weight=600))
        if val is not None and val_right is not None:
            out.append(T(val_right, cy + 5, val, size=fs, fill=INK, anchor="end", weight=750))
    return "".join(out)


def ttable(x, y, col_ws, rows, row_h=34, fs=14, header_rows=1, first_left=True, aligns=None):
    out = []
    cy = y
    total_w = sum(col_ws)
    for ri, row in enumerate(rows):
        cx = x
        is_head = ri < header_rows
        for ci, w in enumerate(col_ws):
            bg = "#eef4ff" if is_head else ("#ffffff" if ri % 2 else "#fafcff")
            out.append(f'<rect x="{cx}" y="{cy}" width="{w}" height="{row_h}" fill="{bg}"/>')
            out.append(
                f'<rect x="{cx}" y="{cy}" width="{w}" height="{row_h}" fill="none" stroke="{LINE}" stroke-width="1.1"/>'
            )
            if aligns and ci < len(aligns):
                anchor = aligns[ci]
            else:
                anchor = "start" if (ci == 0 and first_left) else "middle"
            tx = cx + 12 if anchor == "start" else (cx + w / 2 if anchor == "middle" else cx + w - 10)
            out.append(
                T(tx, cy + row_h / 2 + 5, row[ci], size=fs, fill=INK, anchor=anchor, weight=750 if is_head else 600)
            )
            cx += w
        cy += row_h
    out.append(
        f'<rect x="{x}" y="{y}" width="{total_w}" height="{cy - y}" rx="8" fill="none" stroke="#c3d0e4" stroke-width="1.4"/>'
    )
    return "".join(out), total_w, cy


def y_grid(px0, py0, px1, py1, ymin, ymax, ystep, fmt, fs=11.5):
    out = []
    n = int(round((ymax - ymin) / float(ystep)))
    for i in range(n + 1):
        v = ymin + i * ystep
        y = py1 - (v - ymin) / float(ymax - ymin) * (py1 - py0)
        out.append(
            f'<line x1="{px0}" y1="{y:.1f}" x2="{px1}" y2="{y:.1f}" stroke="{GRID if i > 0 else AXIS}" stroke-width="1"/>'
        )
        out.append(T(px0 - 8, y + 4, fmt(v), size=fs, fill=MUTED, anchor="end", weight=550))
    out.append(f'<line x1="{px0}" y1="{py0}" x2="{px0}" y2="{py1}" stroke="{AXIS}" stroke-width="1.4"/>')
    out.append(f'<line x1="{px0}" y1="{py1}" x2="{px1}" y2="{py1}" stroke="{AXIS}" stroke-width="1.4"/>')
    return "".join(out)


def bar_chart(px0, py0, px1, py1, cats, series, ymin, ymax, ystep, yfmt, vfmt,
              bar_w=44, gap=8, fs_val=11.5, cat_fs=12.5, cat_lines=None, val_fs_list=None, extra_labels=None):
    """series: [(name, color, values)]"""
    out = [y_grid(px0, py0, px1, py1, ymin, ymax, ystep, yfmt)]
    n = len(cats)
    ns = len(series)
    slot = (px1 - px0) / float(n)
    for i, cat in enumerate(cats):
        center = px0 + slot * (i + 0.5)
        total_w = ns * bar_w + (ns - 1) * gap
        x = center - total_w / 2.0
        for j, (name, color, vals) in enumerate(series):
            v = vals[i]
            h = (v - ymin) / float(ymax - ymin) * (py1 - py0)
            y = py1 - h
            fill = 'url(#hatch)' if color == "hatch" else color
            if h > 0.5:
                out.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{bar_w}" height="{h:.1f}" rx="3" fill="{fill}"/>')
            vtxt = vfmt(v) if v is not None else "?"
            vfs = (val_fs_list[i] if val_fs_list else fs_val)
            out.append(T(x + bar_w / 2.0, y - 6, vtxt, size=vfs, fill=INK, weight=750))
            if extra_labels and extra_labels.get((i, j)):
                for k, (etxt, ecol) in enumerate(extra_labels[(i, j)]):
                    out.append(T(x + bar_w / 2.0, y - 22 - k * 15, etxt, size=11.5, fill=ecol, weight=800))
            x += bar_w + gap
        if cat_lines and cat_lines[i]:
            for k, line in enumerate(cat_lines[i]):
                out.append(T(center, py1 + 19 + k * 15, line, size=cat_fs, fill=INK, weight=600))
        else:
            out.append(T(center, py1 + 20, cat, size=cat_fs, fill=INK, weight=600))
    return "".join(out)


def line_chart(px0, py0, px1, py1, cats, vals, ymin, ymax, ystep, yfmt, color=BLUE,
               fs_val=11.5, cat_fs=12, dot_r=4, val_fmt=None, line_w=2.8, cat_lines=None, axis_label=None):
    out = [y_grid(px0, py0, px1, py1, ymin, ymax, ystep, yfmt)]
    n = len(cats)
    slot = (px1 - px0) / float(n)
    pts = []
    for i, v in enumerate(vals):
        x = px0 + slot * (i + 0.5)
        y = py1 - (v - ymin) / float(ymax - ymin) * (py1 - py0)
        pts.append((x, y))
        if cat_lines and cat_lines[i]:
            for k, line in enumerate(cat_lines[i]):
                out.append(T(x, py1 + 19 + k * 15, line, size=cat_fs, fill=INK, weight=600))
        else:
            out.append(T(x, py1 + 20, cats[i], size=cat_fs, fill=INK, weight=600))
    out.append(
        '<polyline points="' + " ".join(f"{x:.1f},{y:.1f}" for x, y in pts) +
        f'" fill="none" stroke="{color}" stroke-width="{line_w}" stroke-linejoin="round" stroke-linecap="round"/>'
    )
    for i, (x, y) in enumerate(pts):
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{dot_r}" fill="#ffffff" stroke="{color}" stroke-width="2.4"/>')
        txt = val_fmt(vals[i]) if val_fmt else str(vals[i])
        out.append(T(x, y - 10, txt, size=fs_val, fill=INK, weight=750))
    if axis_label:
        out.append(T(px0 - 46, py0 - 10, axis_label, size=11.5, fill=MUTED, anchor="start", weight=550))
    return "".join(out), pts


# ---------------------------------------------------------------------------
# U2-01 五种上学交通方式各占百分之几（统计表 + 待填写扇形图）
# ---------------------------------------------------------------------------
def u2_01():
    w, h = 880, 430
    b = []
    b.append(T(40, 40, "表：六年级学生上学交通方式调查结果", size=15, anchor="start", weight=750))
    rows = [["上学交通方式", "人数 / 人"], ["步行", "45"], ["乘校车", "80"], ["乘公交车", "25"], ["乘私家车", "18"], ["其他", "32"]]
    tb, tw, ty = ttable(40, 56, [170, 110], rows, row_h=40, fs=14.5)
    b.append(tb)
    b.append(T(40, ty + 26, "总人数：200 人", size=13.5, fill=MUTED, anchor="start", weight=600))

    cx, cy, r = 615, 228, 140
    b.append(T(615, 40, "六年级学生上学交通方式统计图（百分比待填写）", size=15.5, weight=800))
    slices = [
        dict(value=40, color=TEAL, name="校车"),
        dict(value=22.5, color=BLUE, name="步行"),
        dict(value=16, color=GRAY, name="其他"),
        dict(value=12.5, color=ORANGE, name="公交车"),
        dict(value=9, color=PURPLE, name="私家车"),
    ]
    b.append(pie(cx, cy, r, slices, fs_name=15))
    b.append(T(440, 410, "整个圆表示六年级学生的总人数。", size=12.5, fill=MUTED, weight=550))
    return svg_doc(w, h, "".join(b), "六年级学生上学交通方式统计表与待填写的扇形统计图")


# ---------------------------------------------------------------------------
# U2-02 扇形统计图里“至少”有多少人绿色出行
# ---------------------------------------------------------------------------
def u2_02():
    w, h = 880, 430
    b = [T(440, 40, "六年级学生上学交通方式统计图", size=17, weight=800)]
    slices = [
        dict(value=40, color=TEAL, name="校车", txt="40%"),
        dict(value=22.5, color=BLUE, name="步行", txt="22.5%"),
        dict(value=16, color=GRAY, name="其他", txt="16%"),
        dict(value=12.5, color=ORANGE, name="公交车", txt="12.5%"),
        dict(value=9, color=PURPLE, name="私家车", txt="9%"),
    ]
    b.append(pie(440, 235, 158, slices, fs_name=15.5, fs_val=16.5))
    return svg_doc(w, h, "".join(b), "六年级学生上学交通方式扇形统计图：乘校车40%，步行22.5%，其他16%，乘公交车12.5%，乘私家车9%")


# ---------------------------------------------------------------------------
# U2-03 一袋 250 g 牛奶里的蛋白质和脂肪
# ---------------------------------------------------------------------------
def u2_03():
    w, h = 880, 450
    b = [T(440, 40, "某种牛奶营养成分所占百分比统计图", size=17, weight=800)]
    cx, cy, r = 440, 255, 150
    slices = [
        dict(value=87, color=BLUE, name="水分", txt="87%", rfac=0.56, name_fs=17, val_fs=18),
        dict(value=5, color=TEAL, label=False),
        dict(value=4, color=ORANGE, label=False),
        dict(value=3.3, color=PURPLE, label=False),
        dict(value=0.7, color=GRAY, label=False),
    ]
    b.append(pie(cx, cy, r, slices))
    # 四个小扇形的引线标注（放在图的上方）
    notes = [(322.2, "蛋白质 5%", 112), (338.4, "脂肪 4%", 312),
             (351.54, "乳糖 3.3%", 512), (358.74, "其他 0.7%", 712)]
    for mid, label, lx in notes:
        x1, y1 = polar(cx, cy, r - 2, mid)
        b.append(f'<path d="M {x1:.1f} {y1:.1f} L {lx:.1f} 84" stroke="#94a3b8" stroke-width="1.3" fill="none"/>')
        b.append(f'<circle cx="{x1:.1f}" cy="{y1:.1f}" r="2.8" fill="#64748b"/>')
        b.append(T(lx, 74, label, size=14, weight=750))
    b.append(T(440, 432, "（各扇形按从 12 点方向顺时针排列）", size=12.5, fill=MUTED, weight=550))
    return svg_doc(w, h, "".join(b), "牛奶营养成分扇形统计图：水分87%，蛋白质5%，脂肪4%，乳糖3.3%，其他0.7%")


# ---------------------------------------------------------------------------
# U2-04 小明每天花多长时间做作业
# ---------------------------------------------------------------------------
def u2_04():
    w, h = 880, 470
    b = [T(440, 38, "小明每天的作息时间安排统计图", size=17, weight=800)]
    cx, cy, r = 265, 250, 155
    items = [
        ("睡眠", 41, BLUE), ("上课", 17, TEAL), ("课外活动", 13, ORANGE), ("做作业", 8, PURPLE),
        ("看电视", 4, AMBER), ("进餐", 4, CORAL), ("其他", 13, GRAY),
    ]
    slices = [dict(value=v, color=c, name=n, txt=f"{v}%", label=(v >= 13)) for n, v, c in items]
    b.append(pie(cx, cy, r, slices))
    b.append(legend(520, 126, [(c, n, f"{v}%") for n, v, c in items], row_h=36, fs=15, val_right=842))
    b.append(T(520, 112, "作息安排", size=13, fill=MUTED, anchor="start", weight=650))
    return svg_doc(w, h, "".join(b), "小明作息时间扇形统计图：睡眠41%，上课17%，课外活动13%，做作业8%，看电视4%，进餐4%，其他13%")


# ---------------------------------------------------------------------------
# U2-05 小东家每月支出 2000 元怎么分配
# ---------------------------------------------------------------------------
def u2_05():
    w, h = 880, 450
    b = [T(440, 40, "小东家每月各种支出计划统计图", size=17, weight=800)]
    cx, cy, r = 440, 248, 160
    slices = [
        dict(value=30, color=BLUE, name="食品", txt="30%"),
        dict(value=30, color=TEAL, name="还购房贷款", txt="30%"),
        dict(value=15, color=ORANGE, name="教育", txt="15%"),
        dict(value=10, color=PURPLE, name="服装", txt="10%"),
        dict(value=5, color=CORAL, label=False),
        dict(value=10, color=GRAY, name="其他", txt="10%"),
    ]
    b.append(pie(cx, cy, r, slices, fs_name=15.5, fs_val=16))
    # 水电 5% 引线
    x1, y1 = polar(cx, cy, r - 2, 315)
    b.append(f'<path d="M {x1:.1f} {y1:.1f} L 300 122 L 266 122" stroke="#94a3b8" stroke-width="1.3" fill="none"/>')
    b.append(f'<circle cx="{x1:.1f}" cy="{y1:.1f}" r="2.8" fill="#64748b"/>')
    b.append(T(256, 127, "水电 5%", size=14.5, anchor="end", weight=750))
    return svg_doc(w, h, "".join(b), "小东家支出扇形统计图：食品30%，还购房贷款30%，教育15%，服装10%，水电5%，其他10%")


# ---------------------------------------------------------------------------
# U2-06 100 L 空气里含有多少升氧气
# ---------------------------------------------------------------------------
def u2_06():
    w, h = 880, 430
    b = [T(440, 40, "空气主要成分的体积所占百分比统计图", size=17, weight=800)]
    cx, cy, r = 440, 248, 155
    slices = [
        dict(value=78, color=BLUE, name="氮气", txt="78%"),
        dict(value=21, color=TEAL, name="氧气", txt="21%"),
        dict(value=1, color=ORANGE, label=False),
    ]
    b.append(pie(cx, cy, r, slices, fs_name=16, fs_val=17))
    # 其他 1% 引线
    mid = 358.2
    x1, y1 = polar(cx, cy, r - 2, mid)
    b.append(f'<path d="M {x1:.1f} {y1:.1f} L 330 78 L 286 78" stroke="#94a3b8" stroke-width="1.3" fill="none"/>')
    b.append(f'<circle cx="{x1:.1f}" cy="{y1:.1f}" r="2.6" fill="#64748b"/>')
    b.append(T(276, 83, "其他 1%", size=15, anchor="end", weight=750))
    return svg_doc(w, h, "".join(b), "空气成分扇形统计图：氮气78%，氧气21%，其他1%")


# ---------------------------------------------------------------------------
# U2-07 我国五种地形的面积各是多少
# ---------------------------------------------------------------------------
def u2_07():
    w, h = 880, 460
    b = [T(440, 38, "我国陆地地形面积所占百分比统计图", size=17, weight=800)]
    b.append(T(440, 62, "（陆地领土面积约 960 万平方千米）", size=13.5, fill=MUTED, weight=550))
    slices = [
        dict(value=33, color=BLUE, name="山地", txt="33%"),
        dict(value=26, color=TEAL, name="高原", txt="26%"),
        dict(value=19, color=ORANGE, name="盆地", txt="19%"),
        dict(value=12, color=PURPLE, name="平原", txt="12%"),
        dict(value=10, color=GRAY, name="丘陵", txt="10%"),
    ]
    b.append(pie(440, 260, 152, slices))
    return svg_doc(w, h, "".join(b), "我国地形面积扇形统计图：山地33%，高原26%，盆地19%，平原12%，丘陵10%")


# ---------------------------------------------------------------------------
# U2-08 体育测试不合格 2 人，全班有多少人
# ---------------------------------------------------------------------------
def u2_08():
    w, h = 880, 430
    b = [T(440, 40, "某班体育测试成绩统计图", size=17, weight=800)]
    cx, cy, r = 440, 244, 155
    slices = [
        dict(value=60, color=BLUE, name="优", txt="60%", rfac=0.56),
        dict(value=25, color=TEAL, name="良", txt="25%"),
        dict(value=10, color=ORANGE, name="合格", txt="10%"),
        dict(value=5, color=CORAL, label=False),
    ]
    b.append(pie(cx, cy, r, slices, fs_name=16, fs_val=17))
    mid = 351.0
    x1, y1 = polar(cx, cy, r - 2, mid)
    b.append(f'<path d="M {x1:.1f} {y1:.1f} L 330 80 L 282 80" stroke="#94a3b8" stroke-width="1.3" fill="none"/>')
    b.append(f'<circle cx="{x1:.1f}" cy="{y1:.1f}" r="2.6" fill="#64748b"/>')
    b.append(T(272, 85, "不合格 5%", size=15, anchor="end", weight=750))
    return svg_doc(w, h, "".join(b), "体育测试成绩扇形统计图：优60%，良25%，合格10%，不合格5%")


# ---------------------------------------------------------------------------
# U2-09 2020 年我国原油消费总量和国产原油
# ---------------------------------------------------------------------------
def u2_09():
    w, h = 880, 420
    b = [T(440, 40, "2020 年我国原油消费总量构成统计图", size=17, weight=800)]
    slices = [
        dict(value=73.54, color=BLUE, name="进口原油", txt="73.54%", rfac=0.58, name_fs=16, val_fs=17),
        dict(value=26.46, color=TEAL, name="国产原油", txt="26.46%", name_fs=15.5, val_fs=16),
    ]
    b.append(pie(440, 240, 155, slices))
    return svg_doc(w, h, "".join(b), "2020年我国原油消费构成扇形统计图：进口原油73.54%，国产原油26.46%")


# ---------------------------------------------------------------------------
# U2-10 2022 年末全国网民共有多少亿人（复式条形：2011 与 2022 城乡结构）
# ---------------------------------------------------------------------------
def _netizen_bars():
    """返回 (svg片段, 高度占用)，画 2011/2022 网民城乡结构复式条形图（880 宽）"""
    out = []
    px0, py0, px1, py1 = 118, 96, 828, 336
    out.append(T(440, 38, "2011 年 12 月末和 2022 年 12 月末网民城乡结构统计图", size=16.5, weight=800))
    out.append(T(px0, py0 - 12, "占网民总数的百分比", size=11.5, fill=MUTED, anchor="start", weight=550))
    series = [("2011 年 12 月末", BLUE, [73.5, 26.5]), ("2022 年 12 月末", ORANGE, [71.1, 28.9])]
    out.append(
        bar_chart(
            px0, py0, px1, py1, ["城镇网民", "农村网民"], series, 0, 80, 20, lambda v: f"{v}%",
            lambda v: f"{v}%", bar_w=82, gap=22, fs_val=14.5, cat_fs=14.5
        )
    )
    # 图例
    lx = 470
    out.append(f'<rect x="{lx}" y="58" width="16" height="16" rx="4" fill="{BLUE}"/>')
    out.append(T(lx + 23, 71, "2011 年 12 月末", size=13, anchor="start", weight=600))
    out.append(f'<rect x="{lx + 170}" y="58" width="16" height="16" rx="4" fill="{ORANGE}"/>')
    out.append(T(lx + 193, 71, "2022 年 12 月末", size=13, anchor="start", weight=600))
    return "".join(out)


def u2_10():
    w, h = 880, 410
    return svg_doc(w, h, _netizen_bars(), "2011与2022年网民城乡结构条形统计图：城镇73.5%与71.1%，农村26.5%与28.9%")


# ---------------------------------------------------------------------------
# U2-11 2011 年末的网民总数与城乡结构（左：复式条形；右：待补全扇形）
# ---------------------------------------------------------------------------
def u2_11():
    w, h = 880, 460
    b = []
    # 左：复式条形（紧凑版）
    px0, py0, px1, py1 = 96, 104, 452, 350
    b.append(T(264, 38, "2011 年与 2022 年 12 月末网民城乡结构", size=15, weight=800))
    series = [("2011年", BLUE, [73.5, 26.5]), ("2022年", ORANGE, [71.1, 28.9])]
    b.append(
        bar_chart(px0, py0, px1, py1, ["城镇", "农村"], series, 0, 80, 20, lambda v: f"{v}%",
                  lambda v: f"{v}%", bar_w=54, gap=14, fs_val=12.5, cat_fs=13.5)
    )
    b.append(f'<rect x="96" y="60" width="14" height="14" rx="3" fill="{BLUE}"/>')
    b.append(T(116, 72, "2011 年 12 月末", size=12, anchor="start", weight=600))
    b.append(f'<rect x="240" y="60" width="14" height="14" rx="3" fill="{ORANGE}"/>')
    b.append(T(260, 72, "2022 年 12 月末", size=12, anchor="start", weight=600))
    b.append(f'<line x1="476" y1="56" x2="476" y2="410" stroke="{LINE}" stroke-width="1.4" stroke-dasharray="5 5"/>')
    # 右：扇形（待补全）
    cx, cy, r = 672, 250, 118
    b.append(T(672, 38, "2011 年 12 月末网民城乡结构统计图（待补全）", size=15, weight=800))
    slices = [
        dict(value=73.5, color=BLUE, name="城镇网民", txt="（　　）%", rfac=0.58, name_fs=13.5, val_fs=14),
        dict(value=26.5, color=TEAL, name="农村网民", txt="（　　）%", rfac=0.6, name_fs=13.5, val_fs=14),
    ]
    b.append(pie(cx, cy, r, slices))
    return svg_doc(w, h, "".join(b), "2011与2022年网民城乡结构条形图（城镇73.5%、71.1%，农村26.5%、28.9%）及2011年待补全扇形图")


# ---------------------------------------------------------------------------
# U2-12 三组树木数据分别选用哪种统计图（三张统计表）
# ---------------------------------------------------------------------------
def u2_12():
    w, h = 880, 404
    b = []
    y = 26
    specs = [
        ("表 1　2018—2022 年校园内树木总量", ["年份", "2018", "2019", "2020", "2021", "2022"], ["数量 / 棵", "100", "120", "150", "170", "200"],
         [140, 128, 128, 128, 128, 128]),
        ("表 2　2022 年校园内各种树木所占百分比", ["树种", "杨树", "柳树", "松树", "槐树", "其他"], ["百分比", "25%", "20%", "15%", "15%", "25%"],
         [140, 128, 128, 128, 128, 128]),
        ("表 3　2022 年校园内各种树木数量", ["树种", "杨树", "柳树", "松树", "槐树", "其他"], ["数量 / 棵", "50", "40", "30", "30", "50"],
         [140, 128, 128, 128, 128, 128]),
    ]
    for title, head, val, ws in specs:
        b.append(T(440, y + 14, title, size=15, weight=800))
        tb, tw, ty = ttable(440 - sum(ws) / 2, y + 24, ws, [head, val], row_h=36, fs=14.5)
        b.append(tb)
        y = ty + 28
    return svg_doc(w, h, "".join(b), "表1 2018至2022年树木总量100/120/150/170/200棵；表2 2022年杨树25%、柳树20%、松树15%、槐树15%、其他25%；表3 2022年杨树50、柳树40、松树30、槐树30、其他50棵")


# ---------------------------------------------------------------------------
# U2-13 各种树木数量都变成原来的 2 倍，三种统计图怎样变（三图并排）
# ---------------------------------------------------------------------------
def u2_13():
    w, h = 880, 420
    b = []
    # 1) 折线：2018—2022 树木总量
    b.append(T(150, 30, "2018—2022 年树木总量（棵）", size=14.5, weight=800))
    lc, _ = line_chart(56, 86, 278, 340, ["2018", "2019", "2020", "2021", "2022"], [100, 120, 150, 170, 200],
                       0, 200, 50, lambda v: f"{v}", color=TEAL, fs_val=12.5, cat_fs=11.5, dot_r=3.6)
    b.append(lc)
    # 2) 扇形：2022 各种树木所占百分比
    b.append(T(440, 30, "2022 年各种树木所占百分比", size=14.5, weight=800))
    slices = [
        dict(value=25, color=BLUE, name="杨树", txt="25%"),
        dict(value=20, color=TEAL, name="柳树", txt="20%"),
        dict(value=15, color=ORANGE, name="松树", txt="15%"),
        dict(value=15, color=PURPLE, name="槐树", txt="15%"),
        dict(value=25, color=GRAY, name="其他", txt="25%"),
    ]
    b.append(pie(440, 200, 104, slices, fs_name=13.5, fs_val=14.5))
    # 3) 条形：2022 各种树木数量
    b.append(T(730, 30, "2022 年各种树木数量（棵）", size=14.5, weight=800))
    cats = ["杨树", "柳树", "松树", "槐树", "其他"]
    cols = [BLUE, TEAL, ORANGE, PURPLE, GRAY]
    series = [("数量", cols, [50, 40, 30, 30, 50])]
    # 逐柱着色：用单系列 + 单独绘制柱子
    px0, py0, px1, py1 = 620, 86, 862, 340
    bc = [y_grid(px0, py0, px1, py1, 0, 60, 20, lambda v: f"{v}")]
    slot = (px1 - px0) / 5.0
    for i, v in enumerate([50, 40, 30, 30, 50]):
        c = px0 + slot * (i + 0.5)
        hgt = v / 60.0 * (py1 - py0)
        bc.append(f'<rect x="{c - 17:.1f}" y="{py1 - hgt:.1f}" width="34" height="{hgt:.1f}" rx="3" fill="{cols[i]}"/>')
        bc.append(T(c, py1 - hgt - 6, str(v), size=12.5, fill=INK, weight=750))
        bc.append(T(c, py1 + 19, cats[i], size=12, fill=INK, weight=600))
    b.append("".join(bc))
    return svg_doc(w, h, "".join(b), "三幅统计图：2018至2022年树木总量折线图100/120/150/170/200棵；2022年树木占比扇形图杨树25%、柳树20%、松树15%、槐树15%、其他25%；2022年数量条形图50/40/30/30/50棵")


# ---------------------------------------------------------------------------
# U2-14 乔木林各龄组面积构成（统计表）
# ---------------------------------------------------------------------------
def u2_14():
    w, h = 880, 200
    b = [T(440, 42, "我国乔木林各龄组的面积构成情况", size=16.5, weight=800)]
    rows = [["类型", "幼龄林", "中龄林", "近熟林", "成熟林", "过熟林"],
            ["百分比", "32.67%", "31.27%", "15.91%", "13.72%", "6.43%"]]
    tb, tw, ty = ttable(30, 66, [130, 140, 140, 140, 140, 130], rows, row_h=44, fs=14.5)
    b.append(tb)
    return svg_doc(w, h, "".join(b), "我国乔木林各龄组面积构成表：幼龄林32.67%、中龄林31.27%、近熟林15.91%、成熟林13.72%、过熟林6.43%")


# ---------------------------------------------------------------------------
# U2-15 居民收入和消费支出的统计图选择（两张统计表）
# ---------------------------------------------------------------------------
def u2_15():
    w, h = 880, 380
    b = [T(440, 34, "表 1　2015—2022 年全国居民人均可支配收入", size=15, weight=800)]
    rows1 = [["年份", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022"],
             ["收入 / 元", "21966", "23821", "25974", "28228", "30733", "32189", "35128", "36883"]]
    tb, tw, ty = ttable(32, 44, [96, 90, 90, 90, 90, 90, 90, 90, 90], rows1, row_h=36, fs=13)
    b.append(tb)
    y2 = ty + 26
    b.append(T(440, y2 + 4, "表 2　2022 年全国居民人均消费支出", size=15, weight=800))
    rows2 = [["消费类别", "食品烟酒", "衣着", "居住", "生活用品及服务"],
             ["金额 / 元", "7481", "1365", "5882", "1432"],
             ["消费类别", "交通通信", "教育文化娱乐", "医疗保健", "其他用品及服务"],
             ["金额 / 元", "3195", "2469", "2120", "595"]]
    tb2, tw2, ty2 = ttable(40, y2 + 14, [110, 175, 185, 160, 170], rows2, row_h=34, fs=13.5, header_rows=0, aligns=["middle", "middle", "middle", "middle", "middle"])
    b.append(tb2)
    return svg_doc(w, h, "".join(b), "表1 2015至2022年全国居民人均可支配收入21966/23821/25974/28228/30733/32189/35128/36883元；表2 2022年人均消费支出食品烟酒7481、衣着1365、居住5882、生活用品及服务1432、交通通信3195、教育文化娱乐2469、医疗保健2120、其他用品及服务595元")


# ---------------------------------------------------------------------------
# U2-16 六（1）班课外阅读的三幅统计图
# ---------------------------------------------------------------------------
def u2_16():
    w, h = 880, 420
    b = []
    # 1 折线
    b.append(T(150, 30, "1～5 月阅读数量（本）", size=14.5, weight=800))
    lc, _ = line_chart(56, 86, 278, 326, ["1月", "2月", "3月", "4月", "5月"], [125, 105, 75, 85, 60],
                       0, 140, 20, lambda v: f"{v}", color=BLUE, fs_val=12, cat_fs=11.5, dot_r=3.6)
    b.append(lc)
    # 2 扇形
    b.append(T(440, 30, "各类课外书所占百分比", size=14.5, weight=800))
    slices = [
        dict(value=50, color=TEAL, name="文学", txt="50%", rfac=0.58, name_fs=14, val_fs=15),
        dict(value=40, color=ORANGE, name="科学", txt="40%", rfac=0.6, name_fs=14, val_fs=15),
        dict(value=10, color=PURPLE, name="其他", txt="10%", name_fs=13.5, val_fs=14),
    ]
    b.append(pie(440, 198, 102, slices))
    # 3 条形
    b.append(T(730, 30, "平均每星期阅读时间（人）", size=14.5, weight=800))
    px0, py0, px1, py1 = 620, 86, 862, 326
    bar_list = [(["2 小时", "以下"], 5, SKY), (["2～4", "小时"], 12, BLUE),
                (["4～6", "小时"], 15, TEAL), (["6 小时", "以上"], 8, ORANGE)]
    # 手绘，便于多行类目名
    bc = [y_grid(px0, py0, px1, py1, 0, 16, 4, lambda v: f"{v}")]
    slot = (px1 - px0) / 4.0
    for i, (lines, v, c) in enumerate(bar_list):
        cxx = px0 + slot * (i + 0.5)
        hgt = v / 16.0 * (py1 - py0)
        bc.append(f'<rect x="{cxx - 20:.1f}" y="{py1 - hgt:.1f}" width="40" height="{hgt:.1f}" rx="3" fill="{c}"/>')
        bc.append(T(cxx, py1 - hgt - 6, str(v), size=12.5, fill=INK, weight=750))
        for k, line in enumerate(lines):
            bc.append(T(cxx, py1 + 19 + k * 15, line, size=11.5, fill=INK, weight=600))
    b.append("".join(bc))
    b.append(T(730, 404, "注：2～4 小时含 2 小时，不含 4 小时。", size=11.5, fill=MUTED, weight=550))
    return svg_doc(w, h, "".join(b), "三幅统计图：1至5月阅读数量折线图125/105/75/85/60本；文学50%、科学40%、其他10%扇形图；每周阅读时间2小时以下5人、2至4小时12人、4至6小时15人、6小时以上8人条形图")


# ---------------------------------------------------------------------------
# U2-18 两幅身高折线统计图，哪幅更合适
# ---------------------------------------------------------------------------
def u2_18():
    w, h = 880, 430
    b = []
    cats = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"]
    vals = [125, 129, 135, 140, 150, 157]
    # 图 A：0~160，每格 20
    b.append(T(230, 34, "图 A　纵轴从 0 cm 开始（每格 20 cm）", size=15.5, weight=800))
    a, _ = line_chart(74, 74, 420, 352, cats, vals, 0, 160, 20, lambda v: f"{v}", color=BLUE,
                      fs_val=12, cat_fs=11.5, dot_r=3.8, axis_label="身高 / cm")
    b.append(a)
    # 图 B：120~160，每格 5
    b.append(T(660, 34, "图 B　纵轴从 120 cm 开始（每格 5 cm）", size=15.5, weight=800))
    bb, _ = line_chart(514, 74, 860, 352, cats, vals, 120, 160, 5, lambda v: f"{v}", color=CORAL,
                       fs_val=12, cat_fs=11.5, dot_r=3.8, axis_label="身高 / cm")
    b.append(bb)
    return svg_doc(w, h, "".join(b), "两幅身高折线统计图，数据为一至六年级125、129、135、140、150、157厘米：图A纵轴0至160厘米每格20厘米，图B纵轴120至160厘米每格5厘米")


# ---------------------------------------------------------------------------
# U2-19 广东省常住人口与城镇常住人口的变化（复式条形）
# ---------------------------------------------------------------------------
def u2_19():
    w, h = 880, 470
    b = []
    b.append(T(440, 36, "2000—2020 年广东省总常住人口和城镇常住人口统计图", size=16.5, weight=800))
    px0, py0, px1, py1 = 108, 112, 828, 372
    b.append(T(px0, py0 - 12, "人口 / 万人", size=11.5, fill=MUTED, anchor="start", weight=550))
    series = [("总常住人口", BLUE, [8650.03, 10440.94, 12601.25]),
              ("城镇常住人口", ORANGE, [4757.52, 6911.90, 9343.61])]
    extra = {
        (0, 1): [("占 55%", "#b45309")],
        (1, 1): [("占 66.2%", "#b45309")],
        (2, 1): [("占 74.1%", "#b45309")],
    }
    bc = bar_chart(px0, py0, px1, py1, ["2000 年", "2010 年", "2020 年"], series, 0, 14000, 2000,
                   lambda v: f"{int(v)}", lambda v: f"{v:.2f}", bar_w=72, gap=16, fs_val=12.5, cat_fs=14,
                   extra_labels=extra)
    b.append(bc)
    b.append(f'<rect x="356" y="62" width="15" height="15" rx="3" fill="{BLUE}"/>')
    b.append(T(377, 75, "总常住人口", size=12.5, anchor="start", weight=600))
    b.append(f'<rect x="498" y="62" width="15" height="15" rx="3" fill="{ORANGE}"/>')
    b.append(T(519, 75, "城镇常住人口", size=12.5, anchor="start", weight=600))
    b.append(T(644, 75, "（百分比为城镇占比）", size=11.5, fill=MUTED, anchor="start", weight=550))
    b.append(T(440, 444, "数据来源：广东省统计局（第五、六、七次全国人口普查）", size=11.5, fill=MUTED, weight=550))
    return svg_doc(w, h, "".join(b), "广东省人口复式条形统计图：2000年总常住人口8650.03万、城镇4757.52万（占55%）；2010年10440.94万、城镇6911.90万（占66.2%）；2020年12601.25万、城镇9343.61万（占74.1%）")


# ---------------------------------------------------------------------------
# U2-20 课后服务兴趣调查的统计图互推（两图并排）
# ---------------------------------------------------------------------------
def u2_20():
    w, h = 880, 430
    b = []
    # 左：条形
    b.append(T(235, 34, "各兴趣小组人数统计图", size=15, weight=800))
    px0, py0, px1, py1 = 74, 86, 426, 344
    bc = [y_grid(px0, py0, px1, py1, 0, 35, 5, lambda v: f"{v}")]
    b.append(T(px0, py0 - 10, "人数 / 人", size=11.5, fill=MUTED, anchor="start", weight=550))
    data = [("围棋", 10, PURPLE), ("舞蹈", 25, TEAL), ("足球", 30, BLUE), ("音乐", 20, ORANGE), ("书法", None, "hatch")]
    slot = (px1 - px0) / 5.0
    for i, (nm, v, c) in enumerate(data):
        cxx = px0 + slot * (i + 0.5)
        if v is None:
            # 被墨水遮住：画一团墨渍 + 问号，不画柱高（避免从高度泄露答案）
            b.append(f'<ellipse cx="{cxx:.1f}" cy="{py1 - 24:.1f}" rx="30" ry="34" fill="#6b778c"/>')
            b.append(f'<circle cx="{cxx - 20:.1f}" cy="{py1 - 8:.1f}" r="15" fill="#6b778c"/>')
            b.append(f'<circle cx="{cxx + 20:.1f}" cy="{py1 - 10:.1f}" r="14" fill="#6b778c"/>')
            b.append(f'<circle cx="{cxx + 4:.1f}" cy="{py1 - 52:.1f}" r="13" fill="#6b778c"/>')
            b.append(T(cxx - 2, py1 - 16, "?", size=22, fill="#ffffff", weight=800))
        else:
            hgt = v / 35.0 * (py1 - py0)
            b.append(f'<rect x="{cxx - 22:.1f}" y="{py1 - hgt:.1f}" width="44" height="{hgt:.1f}" rx="3" fill="{c}"/>')
            b.append(T(cxx, py1 - hgt - 6, str(v), size=12.5, fill=INK, weight=750))
        b.append(T(cxx, py1 + 20, nm, size=13, fill=INK, weight=600))
    b.append(f'<line x1="452" y1="250" x2="452" y2="420" stroke="{LINE}" stroke-width="1.4" stroke-dasharray="5 5"/>')
    # 右：扇形
    b.append(T(666, 34, "各兴趣小组人数所占百分比统计图", size=15, weight=800))
    slices = [
        dict(value=30, color=BLUE, name="足球", txt="30%"),
        dict(value=25, color=TEAL, name="舞蹈", txt="25%"),
        dict(value=20, color=ORANGE, name="音乐", txt="20%"),
        dict(value=10, color=PURPLE, name="围棋", txt="10%"),
        dict(value=15, color="hatch", name="书法", txt="?"),
    ]
    b.append(pie(666, 210, 118, slices, fs_name=13.5, fs_val=14))
    return svg_doc(w, h, "".join(b), "两幅统计图：条形图中围棋10人、舞蹈25人、足球30人、音乐20人、书法被遮住；扇形图中足球30%、舞蹈25%、音乐20%、围棋10%、书法百分比看不清")


# ---------------------------------------------------------------------------
# U2-21 扇形统计图中 A、B、C 的比、人数与总量
# ---------------------------------------------------------------------------
def u2_21():
    w, h = 880, 430
    b = [T(440, 40, "扇形统计图", size=17, weight=800)]
    cx, cy, r = 440, 240, 150
    slices = [
        dict(value=25, color=BLUE, name="A", txt="25%", rfac=0.6, name_fs=17, val_fs=17),
        dict(value=30, color=TEAL, name="B", txt="30%", rfac=0.6, name_fs=17, val_fs=17),
        dict(value=45, color="hatch", name="C", txt="?", rfac=0.6, name_fs=17, val_fs=17),
    ]
    b.append(pie(cx, cy, r, slices))
    return svg_doc(w, h, "".join(b), "扇形统计图：A占25%，B占30%，C的百分比未标出（用问号表示）")


# ---------------------------------------------------------------------------
# U2-22 移动互联网用户比上年年末多百分之几（复式条形 2017—2021）
# ---------------------------------------------------------------------------
def u2_22():
    w, h = 880, 470
    b = []
    b.append(T(440, 34, "2017—2021 年年末我国互联网宽带接入用户数和移动互联网用户数统计图", size=15.5, weight=800))
    px0, py0, px1, py1 = 108, 112, 838, 368
    b.append(T(px0, py0 - 12, "用户数 / 万户", size=11.5, fill=MUTED, anchor="start", weight=550))
    series = [("互联网宽带接入用户数", BLUE, [34854, 40738, 44928, 48355, 53579]),
              ("移动互联网用户数", ORANGE, [127154, 127482, 131853, 134852, 141565])]
    bc = bar_chart(px0, py0, px1, py1, ["2017 年", "2018 年", "2019 年", "2020 年", "2021 年"], series,
                   0, 160000, 20000, lambda v: f"{int(v)}", lambda v: f"{v}",
                   bar_w=46, gap=10, fs_val=11.5, cat_fs=13)
    b.append(bc)
    b.append(f'<rect x="306" y="58" width="15" height="15" rx="3" fill="{BLUE}"/>')
    b.append(T(327, 71, "互联网宽带接入用户数", size=12.5, anchor="start", weight=600))
    b.append(f'<rect x="528" y="58" width="15" height="15" rx="3" fill="{ORANGE}"/>')
    b.append(T(549, 71, "移动互联网用户数", size=12.5, anchor="start", weight=600))
    return svg_doc(w, h, "".join(b), "2017至2021年年末用户数复式条形统计图：互联网宽带接入用户数34854、40738、44928、48355、53579万户；移动互联网用户数127154、127482、131853、134852、141565万户")


# ---------------------------------------------------------------------------
# U2-23 耕地占可利用土地的百分之多少（土地利用类型扇形图）
# ---------------------------------------------------------------------------
def u2_23():
    w, h = 880, 470
    b = [T(440, 36, "我国土地利用类型构成情况统计图", size=17, weight=800)]
    cx, cy, r = 268, 255, 150
    items = [
        ("草地", 34.48, BLUE, True),
        ("林地", 31.86, TEAL, True),
        ("难利用土地", 15.72, PURPLE, True),
        ("耕地", 12.68, ORANGE, True),
        ("工矿、交通等", 5.26, GRAY, False),
    ]
    slices = []
    for nm, v, c, lab in items:
        slices.append(dict(value=v, color=c, name=nm, txt=f"{v}%", label=lab, name_fs=13.5, val_fs=14))
    # 耕地 12.68% 扇形角度 45.6°，字号略小
    b.append(pie(cx, cy, r, slices))
    # 小扇形引线
    mid = 341.1 + 5.26 / 100 * 360 / 2.0
    x1, y1 = polar(cx, cy, r - 2, mid)
    b.append(f'<path d="M {x1:.1f} {y1:.1f} L 196 92 L 158 92" stroke="#94a3b8" stroke-width="1.3" fill="none"/>')
    b.append(f'<circle cx="{x1:.1f}" cy="{y1:.1f}" r="2.6" fill="#64748b"/>')
    b.append(T(148, 97, "工矿、交通等 5.26%", size=13.5, anchor="end", weight=750))
    # 图例
    lx = 486
    items2 = [
        (BLUE, "草地", "34.48%"),
        (TEAL, "林地", "31.86%"),
        (PURPLE, "难利用土地", "15.72%"),
        (ORANGE, "耕地", "12.68%"),
        (GRAY, "工矿、交通、城市用地和内陆水域等", "5.26%"),
    ]
    yy = 124
    for i, (c, nm, val) in enumerate(items2):
        cyy = yy + i * 46
        b.append(f'<rect x="{lx}" y="{cyy - 11}" width="20" height="20" rx="5" fill="{c}"/>')
        fs = 13.0 if len(nm) > 10 else 15
        b.append(T(lx + 32, cyy + 5, nm, size=fs, fill=INK, anchor="start", weight=600))
        b.append(T(846, cyy + 5, val, size=15, fill=INK, anchor="end", weight=750))
    b.append(T(440, 448, "数据来源：《中国自然资源统计公报》", size=11.5, fill=MUTED, weight=550))
    return svg_doc(w, h, "".join(b), "我国土地利用类型扇形统计图：草地34.48%，林地31.86%，难利用土地15.72%，耕地12.68%，工矿交通城市用地和内陆水域等5.26%")


CHARTS = {
    "u2-01": u2_01, "u2-02": u2_02, "u2-03": u2_03, "u2-04": u2_04, "u2-05": u2_05,
    "u2-06": u2_06, "u2-07": u2_07, "u2-08": u2_08, "u2-09": u2_09, "u2-10": u2_10,
    "u2-11": u2_11, "u2-12": u2_12, "u2-13": u2_13, "u2-14": u2_14, "u2-15": u2_15,
    "u2-16": u2_16, "u2-18": u2_18, "u2-19": u2_19, "u2-20": u2_20, "u2-21": u2_21,
    "u2-22": u2_22, "u2-23": u2_23,
}


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for key, fn in CHARTS.items():
        svg = fn()
        path = os.path.join(OUT_DIR, key + ".svg")
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(svg)
        print("written", path, len(svg))


if __name__ == "__main__":
    main()