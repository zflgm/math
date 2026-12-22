# -*- coding: utf-8 -*-
"""
六下 U3《圆柱和圆锥》题图生成脚本
运行：python scripts/make_g6b_u3_charts.py
输出：public/images/questions/u3-<题号小写>.svg
说明：几何示意图均按题干数据绘制，标注与题干一致；不画出答案（如待求高、待求体积）。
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
BLUE_EDGE = "#2f62b5"
BLUE_BODY = "#dbeafe"
BLUE_TOP = "#f2f7ff"
ORANGE_EDGE = "#c2711a"
ORANGE_BODY = "#fde7cf"
ORANGE_TOP = "#fff7ec"
GRAY_BODY = "#eef2f8"
GRAY_EDGE = "#7b8ca3"
WATER = "#bde3fb"
WATER_EDGE = "#3d8fc7"
RED = "#dc4c3e"
GREEN = "#2f8f5b"
PURPLE = "#7c5cc4"


def esc(s):
    return html.escape(str(s), quote=True)


def T(x, y, s, size=15, fill=INK, anchor="middle", weight=600, halo=False):
    extra = ' paint-order="stroke" stroke="#ffffff" stroke-width="3.4" stroke-linejoin="round"' if halo else ""
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{extra}>{esc(s)}</text>'
    )


DEFS = (
    '<defs>'
    '<marker id="ar" markerWidth="9" markerHeight="9" refX="8" refY="3.2" orient="auto">'
    '<path d="M0,0 L8,3.2 L0,6.4 Z" fill="#475569"/></marker>'
    '<marker id="arS" markerWidth="9" markerHeight="9" refX="1" refY="3.2" orient="auto">'
    '<path d="M8,0 L0,3.2 L8,6.4 Z" fill="#475569"/></marker>'
    '<marker id="arRed" markerWidth="9" markerHeight="9" refX="8" refY="3.2" orient="auto">'
    '<path d="M0,0 L8,3.2 L0,6.4 Z" fill="#dc4c3e"/></marker>'
    '<marker id="arBlue" markerWidth="9" markerHeight="9" refX="8" refY="3.2" orient="auto">'
    '<path d="M0,0 L8,3.2 L0,6.4 Z" fill="#2f62b5"/></marker>'
    '<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
    '<rect width="9" height="9" fill="#eef2f8"/><line x1="0" y1="0" x2="0" y2="9" stroke="#94a3b8" stroke-width="2.4"/></pattern>'
    '</defs>'
)


def svg_doc(w, h, body, title):
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-label="{esc(title)}"><title>{esc(title)}</title>{DEFS}'
        f'<rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" rx="16" fill="#ffffff" stroke="#e2e8f2"/>{body}</svg>\n'
    )


def panel(x, y, w, h, fill="#f8fbff", stroke="#e4ecf8", rx=14):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'


def dim(x1, y1, x2, y2, label, tx=None, ty=None, fs=15, halo=True):
    out = (
        f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#475569" stroke-width="1.6" '
        'marker-start="url(#arS)" marker-end="url(#ar)"/>'
    )
    if tx is None:
        tx = (x1 + x2) / 2
    if ty is None:
        ty = (y1 + y2) / 2 - 8
    out += T(tx, ty, label, size=fs, fill="#334155", weight=700, halo=halo)
    return out


def cylinder(cx, top_y, r, h, ry=None, body=BLUE_BODY, top=BLUE_TOP, edge=BLUE_EDGE, sw=2.4):
    ry = ry if ry is not None else max(7, r * 0.26)
    by = top_y + h
    return "".join([
        f'<ellipse cx="{cx}" cy="{by}" rx="{r}" ry="{ry}" fill="{body}" stroke="{edge}" stroke-width="{sw}"/>',
        f'<rect x="{cx - r}" y="{top_y}" width="{2 * r}" height="{h}" fill="{body}"/>',
        f'<line x1="{cx - r}" y1="{top_y}" x2="{cx - r}" y2="{by}" stroke="{edge}" stroke-width="{sw}"/>',
        f'<line x1="{cx + r}" y1="{top_y}" x2="{cx + r}" y2="{by}" stroke="{edge}" stroke-width="{sw}"/>',
        f'<ellipse cx="{cx}" cy="{top_y}" rx="{r}" ry="{ry}" fill="{top}" stroke="{edge}" stroke-width="{sw}"/>',
    ])


def cone(cx, base_y, r, h, ry=None, body=ORANGE_BODY, edge=ORANGE_EDGE, sw=2.4):
    """尖朝上，底面在 base_y。"""
    ry = ry if ry is not None else max(7, r * 0.26)
    ty = base_y - h
    return "".join([
        f'<ellipse cx="{cx}" cy="{base_y}" rx="{r}" ry="{ry}" fill="{body}" stroke="{edge}" stroke-width="{sw}"/>',
        f'<path d="M {cx} {ty:.1f} L {cx - r} {base_y} L {cx + r} {base_y} Z" fill="{body}" stroke="{edge}" stroke-width="{sw}" stroke-linejoin="round"/>',
    ])


def cone_down(cx, top_y, r, h, ry=None, body=ORANGE_BODY, edge=ORANGE_EDGE, sw=2.4):
    """尖朝下，底面在 top_y。"""
    ry = ry if ry is not None else max(7, r * 0.26)
    by = top_y + h
    return "".join([
        f'<ellipse cx="{cx}" cy="{top_y}" rx="{r}" ry="{ry}" fill="{body}" stroke="{edge}" stroke-width="{sw}"/>',
        f'<path d="M {cx} {by:.1f} L {cx - r} {top_y} L {cx + r} {top_y} Z" fill="{body}" stroke="{edge}" stroke-width="{sw}" stroke-linejoin="round"/>',
    ])


def box(x, y, w, h, dx=40, dy=26, body="#e8f0fe", top="#f6faff", side="#d3e2fb", edge="#3a5f9e"):
    return "".join([
        f'<polygon points="{x},{y} {x + dx},{y - dy} {x + w + dx},{y - dy} {x + w},{y}" fill="{top}" stroke="{edge}" stroke-width="2.2" stroke-linejoin="round"/>',
        f'<polygon points="{x + w},{y} {x + w + dx},{y - dy} {x + w + dx},{y + h - dy} {x + w},{y + h}" fill="{side}" stroke="{edge}" stroke-width="2.2" stroke-linejoin="round"/>',
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{body}" stroke="{edge}" stroke-width="2.2"/>',
    ])


def rot_arrow(cx, cy, r, start=-40, end=60, color=RED):
    """绕轴的旋转箭头（圆弧）。"""
    a1, a2 = math.radians(start), math.radians(end)
    x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
    x2, y2 = cx + r * math.cos(a2), cy + r * math.sin(a2)
    large = 1 if (end - start) > 180 else 0
    return (
        f'<path d="M {x1:.1f} {y1:.1f} A {r} {r} 0 {large} 1 {x2:.1f} {y2:.1f}" fill="none" '
        f'stroke="{color}" stroke-width="2.6" stroke-linecap="round" marker-end="url(#arRed)"/>'
    )


# ============ 各题图 ============

def fig_t05():
    w, h = 880, 400
    body = [T(w / 2, 30, "下面哪个图形是圆柱的展开图？（单位：cm）", 16, MUTED, weight=600)]
    specs = [
        ("①", 150, 118, 62, 30, "6.28", "3", "直径 2"),
        ("②", 440, 150, 56, 24, "20", "4", "直径 4"),
        ("③", 730, 104, 50, 30, "3", "2", "直径 3"),
    ]
    for num, cx, rw, rh, cr, ltxt, htxt, dtxt in specs:
        body.append(panel(cx - 130, 50, 260, 330))
        body.append(T(cx - 110, 80, num, 22, BLUE_EDGE, weight=800))
        rect_y = 155
        top_c = rect_y - cr
        bot_c = rect_y + rh + cr
        # 圆
        body.append(f'<circle cx="{cx}" cy="{top_c}" r="{cr}" fill="{BLUE_BODY}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
        body.append(f'<circle cx="{cx}" cy="{bot_c}" r="{cr}" fill="{BLUE_BODY}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
        body.append(T(cx, top_c + 5, dtxt, 13.5, BLUE_EDGE, weight=700))
        body.append(T(cx, bot_c + 5, dtxt, 13.5, BLUE_EDGE, weight=700))
        # 长方形
        body.append(f'<rect x="{cx - rw / 2}" y="{rect_y}" width="{rw}" height="{rh}" fill="#fef3c7" stroke="{ORANGE_EDGE}" stroke-width="2.2"/>')
        body.append(T(cx, rect_y + rh / 2 + 6, ltxt, 16, "#7a4a12", weight=800))
        # 宽标注
        body.append(
            f'<line x1="{cx - rw / 2 - 24}" y1="{rect_y}" x2="{cx - rw / 2 - 24}" y2="{rect_y + rh}" stroke="#475569" stroke-width="1.4" '
            'marker-start="url(#arS)" marker-end="url(#ar)"/>'
        )
        body.append(T(cx - rw / 2 - 34, rect_y + rh / 2 + 5, htxt, 14, "#334155", anchor="end", weight=700))
        body.append(T(cx - rw / 2, rect_y + rh + cr * 2 + 26, "宽 " + htxt + " cm", 13, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "圆柱展开图判断：三个展开图")


def fig_p066():
    w, h = 880, 360
    body = [
        panel(40, 40, 370, 280),
        f'<rect x="95" y="125" width="260" height="140" fill="#fef3c7" stroke="{ORANGE_EDGE}" stroke-width="2.4"/>',
        dim(95, 295, 355, 295, "长 28.26 cm", ty=322),
        dim(75, 125, 75, 265, "宽 15.7 cm", tx=62, ty=200, fs=14),
        T(225, 202, "长方形铁皮", 16, "#7a4a12", weight=800),
        panel(440, 40, 400, 280),
        T(640, 78, "要配的圆形铁皮（选直径）", 16, MUTED, weight=700),
    ]
    circles = [("A", "2.5 cm", 22, 530), ("B", "4.5 cm", 34, 645), ("C", "9 cm", 62, 785)]
    for lab, txt, r, cx in circles:
        cy = 195
        body.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{BLUE_BODY}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
        body.append(T(cx, cy + 5, lab, 17, BLUE_EDGE, weight=800))
        body.append(T(cx, cy + r + 26, txt, 14.5, INK, weight=700))
    body.append(T(640, 300, "配哪块就能围成容积最大的容器？", 15, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "长方形铁皮配底面：备选圆形铁皮 A 2.5 cm、B 4.5 cm、C 9 cm")


def fig_p020():
    w, h = 880, 430
    body = [T(w / 2, 32, "圆锥（图 1）与四个圆柱（底面直径、高如图所示）", 16, MUTED, weight=700)]
    base_y = 300
    # cone
    body.append(panel(30, 52, 180, 330))
    body.append(cone(120, base_y, 42, 170))
    body.append(T(120, 345, "图 1　圆锥", 15, INK, weight=800))
    body.append(T(120, 368, "直径 6　高 15", 14, MUTED, weight=600))
    cy_specs = [("A", 6, 5, 255), ("B", 2, 10, 425), ("C", 6, 15, 595), ("D", 2, 15, 760)]
    for lab, d, ht, cx in cy_specs:
        body.append(panel(cx - 75, 52, 155, 330))
        r = 15 if d == 2 else 42
        hh = 30 if ht == 5 else (100 if ht == 10 else 170)
        body.append(cylinder(cx, base_y - hh, r, hh))
        body.append(T(cx, 345, f"圆柱 {lab}", 15, INK, weight=800))
        body.append(T(cx, 368, f"直径 {d}　高 {ht}", 13.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "圆锥与圆柱 A、B、C、D：直径与高")


def fig_t30():
    w, h = 880, 380
    body = [T(w / 2, 34, "圆柱形木桶：底面内直径 4 dm，桶口距底面最低 5 dm、最高 7 dm", 16, MUTED, weight=700)]
    cx, r = 430, 110
    by = 320
    ry = 26
    h5, h7 = 150, 210  # 5dm->150px, 7dm->210px (30px/dm)
    # 桶身
    body.append(f'<ellipse cx="{cx}" cy="{by}" rx="{r}" ry="{ry}" fill="{BLUE_BODY}" stroke="{BLUE_EDGE}" stroke-width="2.4"/>')
    body.append(
        f'<path d="M {cx - r} {by - h5} L {cx - r} {by} L {cx + r} {by} L {cx + r} {by - h7} Z" '
        f'fill="#f6faff" stroke="{BLUE_EDGE}" stroke-width="2.4" stroke-linejoin="round"/>'
    )
    # 桶口斜线
    body.append(f'<line x1="{cx - r}" y1="{by - h5}" x2="{cx + r}" y2="{by - h7}" stroke="{ORANGE_EDGE}" stroke-width="3.2"/>')
    # 标注
    dim(cx - r - 42, by, cx - r - 42, by - h5, "5 dm", tx=cx - r - 58, ty=by - h5 / 2 + 5, fs=15)
    dim(cx + r + 42, by, cx + r + 42, by - h7, "7 dm", tx=cx + r + 58, ty=by - h7 / 2 + 5, fs=15)
    dim(cx - r, by + ry + 30, cx + r, by + ry + 30, "底面内直径 4 dm", ty=by + ry + 55)
    body.append(T(190, 90, "桶口是斜的：", 15, MUTED, weight=700, anchor="start"))
    body.append(T(190, 116, "一边距底 5 dm，一边距底 7 dm", 15, MUTED, weight=600, anchor="start"))
    return svg_doc(w, h, "".join(body), "斜口圆柱形木桶：底面内直径 4 dm，桶口最低 5 dm、最高 7 dm")


def bottle_path(cx, top_y, H, R, nw=44, nh=48, sh=26, br=16):
    """直立瓶子轮廓：瓶颈 top_y 起，向下总高 H。"""
    xl, xr = cx - R, cx + R
    nwl, nwr = cx - nw / 2, cx + nw / 2
    y_sh = top_y + nh + sh
    yb = top_y + H
    return (
        f"M {nwl:.1f} {top_y:.1f} L {nwr:.1f} {top_y:.1f} "
        f"L {nwr:.1f} {top_y + nh:.1f} "
        f"Q {nwr:.1f} {y_sh - 6:.1f} {xr - br:.1f} {y_sh:.1f} "
        f"Q {xr:.1f} {y_sh + 10:.1f} {xr:.1f} {y_sh + 26:.1f} "
        f"L {xr:.1f} {yb - br:.1f} Q {xr:.1f} {yb:.1f} {xr - br:.1f} {yb:.1f} "
        f"L {xl + br:.1f} {yb:.1f} Q {xl:.1f} {yb:.1f} {xl:.1f} {yb - br:.1f} "
        f"L {xl:.1f} {y_sh + 26:.1f} Q {xl:.1f} {y_sh + 10:.1f} {xl + br:.1f} {y_sh:.1f} "
        f"Q {nwl:.1f} {y_sh - 6:.1f} {nwl:.1f} {top_y + nh:.1f} Z"
    )


def bottle(cx, top_y, H, R, uid, liquid=None, inverted=False, body_fill="#f8fbff", edge=BLUE_EDGE,
           liquid_fill=WATER, liquid_edge=WATER_EDGE, cap=True):
    """liquid: (from_end, height_px), from_end='bottom'(直立时从瓶底量) 或 'top'（倒立后从瓶口端量，用于倒立时）。"""
    path = bottle_path(cx, top_y, H, R)
    out = []
    clip = f'<clipPath id="{uid}"><path d="{path}"/></clipPath>'
    inner = [f'<path d="{path}" fill="{body_fill}" stroke="{edge}" stroke-width="2.4" stroke-linejoin="round"/>']
    if liquid:
        frm, lh = liquid
        if frm == "bottom":
            y1 = top_y + H - lh
            y2 = top_y + H
        else:
            y1 = top_y
            y2 = top_y + lh
        inner.append(f'<g clip-path="url(#{uid})"><rect x="{cx - R - 4}" y="{y1}" width="{2 * R + 8}" height="{y2 - y1}" fill="{liquid_fill}"/>'
                     f'<line x1="{cx - R - 4}" y1="{y1 if frm == "bottom" else y2}" x2="{cx + R + 4}" y2="{y1 if frm == "bottom" else y2}" stroke="{liquid_edge}" stroke-width="2" stroke-dasharray="7 5"/></g>')
    if cap:
        inner.append(f'<rect x="{cx - 26}" y="{top_y - 14}" width="52" height="16" rx="4" fill="#cbd5e1" stroke="{edge}" stroke-width="2"/>')
    if inverted:
        inner.append(f'<rect x="{cx - 26}" y="{top_y + H - 2}" width="52" height="16" rx="4" fill="#cbd5e1" stroke="{edge}" stroke-width="2"/>') if False else None
        cyc = top_y + H / 2
        out.append(f'<g transform="rotate(180 {cx} {cyc})">' + "".join(inner) + '</g>')
    else:
        out.append("".join(inner))
    return clip + "".join(out)


def fig_p052():
    w, h = 880, 470
    body = [T(w / 2, 32, "酒瓶：高 30 cm，底面内直径 10 cm", 16, MUTED, weight=700)]
    H = 320  # 30 cm
    R = 62
    # 左：正放
    body.append(panel(60, 50, 330, 390))
    body.append(T(225, 82, "正放时", 17, INK, weight=800))
    body.append(bottle(225, 110, H, R, "b1", liquid=("bottom", H / 2), cap=False))
    body.append(T(225, 448, "瓶高 30 cm", 14.5, MUTED, weight=600))
    dim(160, 110, 160, 110 + H, "30 cm", tx=132, ty=280, fs=14)
    dim(298, 110, 298, 110 + H / 2, "15 cm", tx=330, ty=196, fs=14)
    body.append(T(225, 110 + H / 2 + 4, "酒", 16, "#1b5e8a", weight=800))
    # 右：倒立
    body.append(panel(490, 50, 330, 390))
    body.append(T(655, 82, "倒立时", 17, INK, weight=800))
    # 倒立时：酒从瓶口端起高 20 cm -> 在旋转前坐标系里，酒在顶部（瓶口端）20cm
    body.append(bottle(655, 110, H, R, "b2", liquid=("top", H * 20 / 30), inverted=True, cap=False))
    # 旋转后：酒在下方（从底部/瓶口端起 20 cm）
    body.append(dim(728, 110 + H, 728, 110 + H - H * 20 / 30, "20 cm", tx=760, ty=290, fs=14))
    body.append(T(655, 448, "倒立后酒高 20 cm（酒没有溢出）", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "酒瓶正放酒高 15 cm，倒立后酒高 20 cm，瓶高 30 cm，内直径 10 cm")


def fig_p063():
    w, h = 880, 380
    body = [panel(40, 40, 800, 300)]
    # 洗手池
    body.append(f'<path d="M 180 76 L 380 76 Q 372 128 320 132 L 240 132 Q 188 128 180 76 Z" fill="#eef4ff" stroke="{BLUE_EDGE}" stroke-width="2.4"/>')
    body.append(T(280, 64, "洗手池", 15, MUTED, weight=700))
    # 排水管：从池底向下 -> U 形 -> 向上 -> 再向下
    p = "M 280 132 L 280 196 A 46 46 0 0 0 372 196 L 372 168 L 470 168 L 470 250 L 610 250"
    body.append(f'<path d="{p}" fill="none" stroke="#8fa1b8" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>')
    body.append(f'<path d="{p}" fill="none" stroke="#dbe5f2" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>')
    # 存水部分（U 弯）
    wpath = "M 284 196 A 42 42 0 0 0 368 196"
    body.append(f'<path d="{wpath}" fill="none" stroke="{WATER_EDGE}" stroke-width="20" stroke-linecap="butt" opacity="0.9"/>')
    body.append(T(326, 300, "U 形管内可存水", 15, WATER_EDGE, weight=700))
    body.append(f'<line x1="326" y1="288" x2="326" y2="252" stroke="{WATER_EDGE}" stroke-width="1.6" stroke-dasharray="4 4"/>')
    # 标注
    body.append(dim(92, 132, 92, 250, "", fs=14))
    body.append(T(88, 168, "管长 12 cm", 15, INK, anchor="end", weight=700))
    body.append(f'<line x1="120" y1="190" x2="222" y2="210" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4" marker-start="url(#arS)"/>')
    body.append(T(126, 178, "管直径 3 cm", 15, INK, anchor="start", weight=700))
    body.append(T(610, 280, "下水道", 14.5, MUTED, weight=600))
    body.append(T(420, 64, "虹吸结构：弯管里留住水，挡住下水道臭味", 14.5, MUTED, anchor="start", weight=600))
    return svg_doc(w, h, "".join(body), "洗手池 U 形管：管直径 3 cm，管长 12 cm")


def fig_p018():
    w, h = 880, 420
    H = 240
    R = 48
    body = [panel(50, 40, 360, 320), panel(470, 40, 360, 320)]
    body.append(T(230, 72, "原来：装满", 17, INK, weight=800))
    body.append(bottle(230, 118, H, R, "bp1", liquid=("bottom", H), cap=True))
    body.append(T(230, 340, "内直径 6 cm", 14.5, MUTED, weight=600))
    body.append(dim(296, 118, 296, 118 + H, "", fs=13))
    body.append(T(310, 240, "瓶高", 13, MUTED, anchor="start", weight=600))
    # 倒置：无水部分是高 10 cm 的圆柱
    body.append(T(650, 72, "倒置放平（空白部分是高 10 cm 的圆柱）", 16, INK, weight=800))
    body.append(bottle(650, 118, H, R, "bp2", liquid=("top", 80), inverted=True, cap=True))
    body.append(dim(716, 118 + H, 716, 118 + H - 80, "10 cm", tx=752, ty=240, fs=14.5))
    
    body.append(T(400, 400, "倒置后，原来被水占的地方变成了空气；喝掉的水 = 空出来的体积", 14, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "矿泉水瓶倒置：内直径 6 cm，无水部分是高 10 cm 的圆柱")


def fig_p047():
    w, h = 880, 410
    body = [panel(40, 40, 800, 320)]
    # 漏斗（尖朝下）
    body.append(cone_down(300, 80, 92, 160))
    body.append(dim(208, 80, 392, 80, "底面直径 6 cm", ty=62))
    body.append(T(196, 210, "圆锥形漏斗", 15, MUTED, anchor="end", weight=700))
    # 漏液箭头
    for x in (284, 300, 316):
        body.append(f'<line x1="{x}" y1="270" x2="{x}" y2="296" stroke="{WATER_EDGE}" stroke-width="2.4" marker-end="url(#arBlue)"/>')
    body.append(T(462, 226, "每分钟漏 42.39 mL", 15, INK, anchor="start", weight=700))
    body.append(T(462, 252, "经过 3 分钟漏完", 15, INK, anchor="start", weight=700))
    # 圆柱桶
    body.append(cylinder(640, 268, 80, 72))
    body.append(T(640, 384, "圆柱形桶（接漏出的液体）", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "圆锥形漏斗向圆柱形桶漏液：直径 6 cm，每分钟 42.39 mL，3 分钟漏完")


def fig_t21():
    w, h = 880, 390
    body = [panel(30, 36, 400, 320), panel(450, 36, 400, 320)]
    # 左：以长为轴
    body.append(T(230, 68, "以长（20 cm）为轴旋转", 16, INK, weight=800))
    body.append(f'<rect x="140" y="130" width="180" height="90" fill="#fef3c7" stroke="{ORANGE_EDGE}" stroke-width="2.4"/>')
    body.append(T(230, 182, "20 cm", 15, "#7a4a12", weight=800))
    body.append(T(122, 180, "10 cm", 14, "#334155", anchor="end", weight=700))
    body.append(f'<line x1="140" y1="130" x2="320" y2="130" stroke="{RED}" stroke-width="3" stroke-dasharray="9 5"/>')
    body.append(T(232, 118, "旋转轴（长）", 13.5, RED, weight=700))
    body.append(rot_arrow(230, 175, 108, -60, -10))
    body.append(T(230, 310, "旋转后得到什么图形？", 14, MUTED, weight=700))
    # 右：以宽为轴
    body.append(T(650, 68, "以宽（10 cm）为轴旋转", 16, INK, weight=800))
    body.append(f'<rect x="560" y="130" width="180" height="90" fill="#fef3c7" stroke="{ORANGE_EDGE}" stroke-width="2.4"/>')
    body.append(T(650, 182, "20 cm", 15, "#7a4a12", weight=800))
    body.append(T(542, 180, "10 cm", 14, "#334155", anchor="end", weight=700))
    body.append(f'<line x1="560" y1="130" x2="560" y2="220" stroke="{RED}" stroke-width="3" stroke-dasharray="9 5"/>')
    body.append(T(650, 118, "旋转轴（宽）", 13.5, RED, weight=700))
    body.append(rot_arrow(650, 175, 108, -60, -10))
    body.append(T(650, 310, "旋转后得到什么图形？", 14, MUTED, weight=700))
    body.append(T(w / 2, 380, "长方形 长 20 cm、宽 10 cm，分别绕长和宽旋转一周", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "长方形分别以长和宽为轴旋转：20 cm 与 10 cm")


def fig_p005():
    w, h = 880, 390
    body = [panel(40, 40, 800, 310)]
    # 比例：1cm=22px；N(240,300) O(460,300) P(460,80) M(240,146)
    nx, ny = 250, 300
    ox, oy = 250 + 220, 300
    px, py = ox, 300 - 220
    mx, my = nx, 300 - 154
    body.append(
        f'<polygon points="{mx},{my} {nx},{ny} {ox},{oy} {px},{py}" fill="#e8f0fe" stroke="{BLUE_EDGE}" stroke-width="3" stroke-linejoin="round"/>'
    )
    # 旋转轴 MN
    body.append(f'<line x1="{mx}" y1="{my - 34}" x2="{nx}" y2="{ny + 40}" stroke="{RED}" stroke-width="3.2" stroke-dasharray="10 6"/>')
    body.append(T(mx - 18, my - 30, "轴", 14, RED, weight=800))
    body.append(rot_arrow(nx, 220, 150, 120, 60))
    # 直角标记
    body.append(f'<path d="M {nx + 18} {ny} L {nx + 18} {ny - 18} L {nx} {ny - 18}" fill="none" stroke="{INK}" stroke-width="2"/>')
    body.append(f'<path d="M {ox - 18} {oy} L {ox - 18} {oy - 18} L {ox} {oy - 18}" fill="none" stroke="{INK}" stroke-width="2"/>')
    # 点与标签
    for (x, y, lab, dx, dy) in [(mx, my, "M", -20, -8), (nx, ny, "N", -20, 16), (ox, oy, "O", 8, 20), (px, py, "P", 16, -4)]:
        body.append(f'<circle cx="{x}" cy="{y}" r="4.5" fill="{INK}"/>')
        body.append(T(x + dx, y + dy, lab, 17, INK, weight=800))
    body.append(T(mx - 22, (my + ny) / 2 + 6, "MN = 7 cm", 14.5, "#334155", anchor="end", weight=700))
    body.append(dim(nx, 345, ox, 345, "NO = 10 cm", ty=370))
    body.append(T(px + 14, (py + oy) / 2 + 5, "OP = 10 cm", 14.5, "#334155", anchor="start", weight=700))
    body.append(T(560, 110, "直角梯形 MNOP，∠N = ∠O = 90°", 15, MUTED, anchor="start", weight=700))
    body.append(T(560, 140, "以 MN 边为轴旋转 1 周", 15, MUTED, anchor="start", weight=600))
    return svg_doc(w, h, "".join(body), "直角梯形 MNOP：MN=7 cm，NO=10 cm，OP=10 cm，以 MN 为轴旋转")


def fig_p059():
    w, h = 880, 370
    body = [panel(30, 36, 400, 300), panel(450, 36, 400, 300)]
    # 左：绕直角边
    body.append(T(230, 68, "绕直角边旋转", 16, INK, weight=800))
    ax, ay = 150, 280
    body.append(f'<polygon points="{ax},{ay} {ax + 150},{ay} {ax},{ay - 100}" fill="#fef3c7" stroke="{ORANGE_EDGE}" stroke-width="2.4"/>')
    body.append(f'<line x1="{ax}" y1="{ay - 130}" x2="{ax}" y2="{ay + 24}" stroke="{RED}" stroke-width="3" stroke-dasharray="8 5"/>')
    body.append(T(ax - 14, ay - 136, "轴", 14, RED, weight=700))
    body.append(rot_arrow(ax, 230, 128, -30, 35))
    body.append(T(230, 325, "旋转后得到什么图形？", 15, MUTED, weight=700))
    # 右：绕斜边
    body.append(T(650, 68, "绕斜边旋转", 16, INK, weight=800))
    bx, by = 560, 280
    body.append(f'<polygon points="{bx},{by} {bx + 170},{by} {bx},{by - 96}" fill="#fef3c7" stroke="{ORANGE_EDGE}" stroke-width="2.4"/>')
    # 斜边
    body.append(f'<line x1="{bx}" y1="{by - 96}" x2="{bx + 170}" y2="{by}" stroke="{RED}" stroke-width="3" stroke-dasharray="8 5"/>')
    body.append(T(bx + 90, by - 62, "轴（斜边）", 13.5, RED, weight=700))
    body.append(rot_arrow(650, 230, 132, 20, 80))
    body.append(T(650, 325, "旋转后得到什么图形？", 15, MUTED, weight=700))
    return svg_doc(w, h, "".join(body), "直角三角形分别绕直角边和斜边旋转一周：得到什么图形？")


def fig_p009():
    w, h = 880, 440
    body = [panel(40, 40, 460, 360), panel(520, 40, 320, 360)]
    # 左：组合体：正方体 + 上方圆柱
    bx, by, bw, bh = 165, 270, 150, 108
    body.append(box(bx, by, bw, bh, dx=36, dy=24))
    # 顶面中心
    tcx, tcy = bx + bw / 2 + 18, by - 12
    ry = 15
    r = 54
    body.append(f'<ellipse cx="{tcx}" cy="{tcy}" rx="{r}" ry="{ry}" fill="#cbd5e1" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(f'<rect x="{tcx - r}" y="{tcy - 84}" width="{2 * r}" height="84" fill="{BLUE_BODY}"/>')
    body.append(f'<line x1="{tcx - r}" y1="{tcy - 84}" x2="{tcx - r}" y2="{tcy}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(f'<line x1="{tcx + r}" y1="{tcy - 84}" x2="{tcx + r}" y2="{tcy}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(f'<ellipse cx="{tcx}" cy="{tcy - 84}" rx="{r}" ry="{ry}" fill="{BLUE_TOP}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(T(365, 120, "圆柱", 15, BLUE_EDGE, weight=800, anchor="start"))
    body.append(T(365, 146, "直径 8 dm", 14, MUTED, anchor="start", weight=600))
    body.append(T(365, 170, "高 8 dm", 14, MUTED, anchor="start", weight=600))
    body.append(T(120, 406, "正方体 棱长 8 dm", 14.5, INK, anchor="start", weight=700))
    # 右：问什么
    body.append(T(680, 110, "求这个几何体的", 17, INK, weight=800))
    body.append(T(680, 165, "表面积 = ？", 19, BLUE_EDGE, weight=800))
    body.append(T(680, 220, "体积 = ？", 19, BLUE_EDGE, weight=800))
    body.append(T(680, 300, "（单位：dm）", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "组合体：棱长 8 dm 正方体上放底面直径 8 dm、高 8 dm 的圆柱")


def fig_p079():
    w, h = 880, 480
    body = [panel(30, 36, 450, 410), panel(500, 36, 350, 410)]
    # 左：双层水箱
    bx, by, bw, bh = 90, 316, 230, 70
    body.append(box(bx, by, bw, bh, dx=42, dy=28))
    # 上层圆柱：放在顶面中心
    tcx, tcy = bx + bw / 2 + 21, by - 15
    r = 62
    body.append(f'<ellipse cx="{tcx}" cy="{tcy}" rx="{r}" ry="17" fill="#cbd5e1" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(f'<rect x="{tcx - r}" y="{tcy - 150}" width="{2 * r}" height="150" fill="{BLUE_BODY}"/>')
    body.append(f'<line x1="{tcx - r}" y1="{tcy - 150}" x2="{tcx - r}" y2="{tcy}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(f'<line x1="{tcx + r}" y1="{tcy - 150}" x2="{tcx + r}" y2="{tcy}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    body.append(f'<ellipse cx="{tcx}" cy="{tcy - 150}" rx="{r}" ry="17" fill="{BLUE_TOP}" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    # 标注
    body.append(dim(bx, by + bh + 34, bx + bw, by + bh + 34, "8 dm", ty=by + bh + 58))
    body.append(T(bx - 16, by + 44, "6 dm", 14, "#334155", anchor="end", weight=700))
    body.append(T(bx + bw - 12, by + 44, "2 dm", 14, "#334155", anchor="end", weight=700, halo=True))
    body.append(f'<line x1="{bx - 26}" y1="{by + 14}" x2="{bx - 26}" y2="{by + bh - 14}" stroke="#475569" stroke-width="1.4" marker-start="url(#arS)" marker-end="url(#ar)"/>')
    body.append(f'<line x1="{bx + bw - 16}" y1="{by + 16}" x2="{bx + bw - 16}" y2="{by + bh - 16}" stroke="#475569" stroke-width="1.4" marker-start="url(#arS)" marker-end="url(#ar)"/>')
    body.append(T(tcx + 78, tcy - 80, "直径 4 dm", 14, INK, anchor="start", weight=700))
    body.append(T(tcx + 78, tcy - 52, "高 5 dm", 14, INK, anchor="start", weight=700))
    body.append(T(255, 75, "双层水箱（单位：dm）", 16, INK, weight=800))
    # 右：三幅注水图
    body.append(T(675, 75, "哪幅图表示正确的注水情况？", 15.5, INK, weight=800))
    graphs = [
        ("①", [(0, 0), (1, 1)]),
        ("②", [(0, 0), (0.62, 0.2), (1, 1)]),
        ("③", [(0, 0), (0.3, 0.72), (1, 1)]),
    ]
    for i, (lab, pts) in enumerate(graphs):
        gx, gy, gw, gh = 528 + i * 112, 150, 86, 104
        body.append(f'<line x1="{gx}" y1="{gy + gh}" x2="{gx + gw}" y2="{gy + gh}" stroke="#475569" stroke-width="1.8" marker-end="url(#ar)"/>')
        body.append(f'<line x1="{gx}" y1="{gy + gh}" x2="{gx}" y2="{gy - 8}" stroke="#475569" stroke-width="1.8" marker-end="url(#ar)"/>')
        body.append(T(gx - 10, gy + gh + 4, "0", 11.5, MUTED))
        body.append(T(gx + gw - 2, gy + gh + 22, "时间", 12, MUTED, anchor="end"))
        body.append(T(gx - 12, gy - 2, "高度", 12, MUTED))
        d = " ".join(f"{'M' if j == 0 else 'L'} {gx + px * gw:.1f} {gy + gh - py * gh:.1f}" for j, (px, py) in enumerate(pts))
        body.append(f'<path d="{d}" fill="none" stroke="{BLUE_EDGE}" stroke-width="2.8" stroke-linejoin="round"/>')
        body.append(T(gx + gw / 2, gy + gh + 42, lab, 18, INK, weight=800))
    body.append(T(675, 375, "横轴：注水时间　纵轴：注水高度", 13.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "双层水箱：下层长方体 8×6×2 dm，上层圆柱直径 4 dm 高 5 dm；三幅注水高度图 ①②③")


def fig_p112():
    w, h = 880, 420
    body = [panel(40, 36, 800, 340)]
    cx = 330
    by = 320
    r = 110
    # 圆柱身
    body.append(cylinder(cx, 190, r, 110))
    # 圆锥顶（底面与圆柱顶重合）
    body.append(cone(cx, 190, r, 82))
    # 门
    body.append(f'<path d="M {cx - 24} {by} L {cx - 24} {by - 56} Q {cx} {by - 80} {cx + 24} {by - 56} L {cx + 24} {by} Z" fill="#c7d7f5" stroke="{BLUE_EDGE}" stroke-width="2"/>')
    # 标注
    body.append(f'<line x1="{cx}" y1="108" x2="{cx + 150}" y2="108" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>')
    body.append(T(cx + 158, 113, "圆锥高 1.5 m", 15, INK, anchor="start", weight=700))
    body.append(f'<line x1="{cx + r}" y1="248" x2="{cx + 190}" y2="248" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>')
    body.append(T(cx + 198, 253, "圆柱高 2 m", 15, INK, anchor="start", weight=700))
    body.append(T(cx + 198, 300, "底面周长 25.12 m", 15, INK, anchor="start", weight=700))
    body.append(T(cx, 400, "蒙古包：上半部分圆锥 + 下半部分圆柱，底面重合", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "蒙古包：上部圆锥高 1.5 m，下部圆柱高 2 m，底面周长 25.12 m")


def fig_p076():
    w, h = 880, 380
    body = [panel(120, 36, 640, 300)]
    cx, top_y, r, hh = 360, 110, 100, 160
    ry = 24
    by = top_y + hh
    ri = 64
    # 外柱体
    body.append(f'<ellipse cx="{cx}" cy="{by}" rx="{r}" ry="{ry}" fill="{BLUE_BODY}" stroke="{BLUE_EDGE}" stroke-width="2.4"/>')
    body.append(f'<rect x="{cx - r}" y="{top_y}" width="{2 * r}" height="{hh}" fill="{BLUE_BODY}"/>')
    body.append(f'<line x1="{cx - r}" y1="{top_y}" x2="{cx - r}" y2="{by}" stroke="{BLUE_EDGE}" stroke-width="2.4"/>')
    body.append(f'<line x1="{cx + r}" y1="{top_y}" x2="{cx + r}" y2="{by}" stroke="{BLUE_EDGE}" stroke-width="2.4"/>')
    # 顶面圆环
    body.append(f'<ellipse cx="{cx}" cy="{top_y}" rx="{r}" ry="{ry}" fill="{BLUE_TOP}" stroke="{BLUE_EDGE}" stroke-width="2.4"/>')
    body.append(f'<ellipse cx="{cx}" cy="{top_y}" rx="{ri}" ry="{ry * ri / r:.1f}" fill="#ffffff" stroke="{BLUE_EDGE}" stroke-width="2.2"/>')
    # 内孔壁（虚线）
    body.append(f'<line x1="{cx - ri}" y1="{top_y + 4}" x2="{cx - ri}" y2="{by - 4}" stroke="{BLUE_EDGE}" stroke-width="1.8" stroke-dasharray="6 5" opacity=".7"/>')
    body.append(f'<line x1="{cx + ri}" y1="{top_y + 4}" x2="{cx + ri}" y2="{by - 4}" stroke="{BLUE_EDGE}" stroke-width="1.8" stroke-dasharray="6 5" opacity=".7"/>')
    body.append(f'<path d="M {cx - ri} {by - 4} A {ri} {ry * ri / r:.1f} 0 0 0 {cx + ri} {by - 4}" fill="none" stroke="{BLUE_EDGE}" stroke-width="1.8" stroke-dasharray="6 5" opacity=".7"/>')
    # 标注
    body.append(dim(cx - r, by + ry + 26, cx + r, by + ry + 26, "外直径 12 cm", ty=by + ry + 50))
    body.append(T(cx + r + 26, top_y + 4, "内直径 8 cm", 14.5, INK, anchor="start", weight=700))
    body.append(dim(cx - r - 40, top_y, cx - r - 40, by, "高 10 cm", tx=cx - r - 58, ty=top_y + hh / 2 + 5))
    return svg_doc(w, h, "".join(body), "空心圆柱：外直径 12 cm，内直径 8 cm，高 10 cm")


def fig_p025():
    w, h = 880, 400
    body = [panel(220, 36, 440, 320)]
    cx = 440
    r = 78
    # 上部圆柱
    body.append(cylinder(cx, 96, r, 82))
    # 下部圆锥（尖朝下）
    body.append(cone_down(cx, 96 + 82, r, 150))
    body.append(dim(cx - r, 70, cx + r, 70, "底面直径 4 dm", ty=56))
    body.append(f'<line x1="{cx + r + 12}" y1="178" x2="{cx + 150}" y2="178" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>')
    body.append(T(cx + 158, 184, "圆柱高 2 dm", 15, INK, anchor="start", weight=700))
    body.append(f'<line x1="{cx + r + 12}" y1="260" x2="{cx + 150}" y2="260" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>')
    body.append(T(cx + 158, 266, "圆锥高 4.2 dm", 15, INK, anchor="start", weight=700))
    body.append(T(cx, 380, "磨米机漏斗：上面圆柱 + 下面圆锥", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "磨米机漏斗：上面圆柱高 2 dm、下面圆锥高 4.2 dm，底面直径 4 dm")


def fig_p016():
    w, h = 880, 400
    body = [panel(220, 36, 440, 320)]
    cx, r = 440, 82
    # 两个相同小圆柱，高各 80，总高 160
    top = 96
    hh = 78
    body.append(cylinder(cx, top, r, hh))
    body.append(cylinder(cx, top + hh, r, hh))
    # 接缝强调
    body.append(f'<line x1="{cx - r}" y1="{top + hh}" x2="{cx + r}" y2="{top + hh}" stroke="{RED}" stroke-width="3" stroke-dasharray="7 5"/>')
    body.append(T(cx + r + 30, top + hh + 4, "表面积减少 16 cm²", 14.5, INK, anchor="start", weight=700))
    body.append(dim(cx - r - 46, top, cx - r - 46, top + 2 * hh, "拼成后高 20 cm", tx=cx - r - 62, ty=top + hh + 5, fs=14))
    return svg_doc(w, h, "".join(body), "两个同样的圆柱上下拼接：拼成后高 20 cm，表面积减少 16 cm²")


def fig_p091():
    w, h = 880, 400
    body = [panel(200, 36, 480, 310)]
    cx = 440
    base_y = 290
    r = 105
    hh = 180
    body.append(cone(cx, base_y, r, hh))
    # 沿高切的截面三角形
    body.append(
        f'<polygon points="{cx},{base_y - hh} {cx - r},{base_y} {cx + r},{base_y}" fill="{RED}" opacity="0.16" stroke="{RED}" stroke-width="2.2" stroke-dasharray="7 5"/>'
    )
    body.append(f'<line x1="{cx}" y1="{base_y - hh}" x2="{cx}" y2="{base_y}" stroke="{RED}" stroke-width="2.4" stroke-dasharray="6 4"/>')
    body.append(T(cx + 12, base_y - hh - 16, "沿高切开", 15, RED, anchor="start", weight=800))
    body.append(dim(cx + r + 46, base_y - hh, cx + r + 46, base_y, "高 6 cm", tx=cx + r + 62, ty=base_y - hh / 2 + 5, fs=14.5))
    body.append(T(w / 2, 380, "沿高切开后，表面积增加了 24 cm²", 16, INK, weight=800))
    return svg_doc(w, h, "".join(body), "圆锥沿高切开：高 6 cm，表面积增加 24 cm²，新增两个三角形切面")


def fig_cut3(cx, hh, r, total_label, inc_label, uid_title, extra_note=None):
    w, h = 880, 400
    body = [panel(240, 36, 400, 320)]
    top = 86
    body.append(cylinder(cx, top, r, hh))
    for i in (1, 2):
        y = top + hh * i / 3
        body.append(f'<line x1="{cx - r - 8}" y1="{y}" x2="{cx + r + 8}" y2="{y}" stroke="{RED}" stroke-width="2.6" stroke-dasharray="7 5"/>')
        body.append(f'<path d="M {cx - r - 2} {y - 2} L {cx - 16} {y - 2} L {cx - 16} {y - 18} L {cx - 30} {y - 18} L {cx - 30} {y - 2} L {cx - r - 2} {y - 2}" fill="{RED}" opacity="0.8"/>')
    body.append(dim(cx - r - 46, top, cx - r - 46, top + hh, total_label, tx=cx - r - 62, ty=top + hh / 2 + 5, fs=14.5))
    body.append(T(cx + r + 30, top + hh + 16, inc_label, 15, INK, anchor="start", weight=700))
    body.append(T(cx + r + 30, top + hh + 44, "截成 3 段", 14.5, MUTED, anchor="start", weight=600))
    if extra_note:
        body.append(T(w / 2, 382, extra_note, 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), uid_title)


def fig_p002():
    return fig_cut3(440, 210, 64, "长 4 m", "表面积增加 12.56 dm²",
                    "圆柱形木料截成 3 段：长 4 m，表面积增加 12.56 平方分米")


def fig_p114():
    return fig_cut3(440, 210, 70, "高 6 cm", "表面积增加 50.24 cm²",
                    "圆柱形木料截成 3 段：高 6 cm，表面积增加 50.24 平方厘米")


def fig_p058():
    w, h = 880, 400
    body = [panel(30, 36, 400, 330), panel(450, 36, 400, 330)]
    # 左：圆柱顶面分扇形
    cx, top_y, r = 230, 130, 96
    body.append(cylinder(cx, top_y, r, 150))
    for k in range(12):
        a = math.radians(k * 30)
        x2, y2 = cx + r * math.cos(a), top_y + 24 * math.sin(a)
        body.append(f'<line x1="{cx}" y1="{top_y}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{BLUE_EDGE}" stroke-width="1.5"/>')
    body.append(T(230, 356, "圆柱：底面周长 18.84 cm，高 10 cm", 14, MUTED, weight=600))
    # 箭头
    body.append(f'<line x1="420" y1="210" x2="470" y2="210" stroke="{INK}" stroke-width="2.4" marker-end="url(#ar)"/>')
    # 右：近似长方体
    bx, by, bw, bh = 520, 190, 220, 110
    body.append(box(bx, by, bw, bh, dx=36, dy=24))
    body.append(T(670, 356, "切成若干等份，拼成近似的长方体", 14, MUTED, weight=600))
    body.append(T(670, 90, "拼成的长方体", 15, INK, weight=700))
    body.append(T(230, 90, "切成若干等份", 15, INK, weight=700))
    return svg_doc(w, h, "".join(body), "圆柱切成若干等份拼成近似长方体：底面周长 18.84 cm，高 10 cm")


def fig_t34():
    w, h = 880, 410
    body = [panel(240, 36, 400, 320)]
    bx, by, bw, bh = 380, 232, 120, 96
    body.append(box(bx, by, bw, bh, dx=32, dy=20))
    # 顶面内切圆 -> 圆柱
    tcx, tcy = bx + bw / 2 + 16, by - 10
    r = bw / 2 - 4
    ry = 14
    body.append(f'<ellipse cx="{tcx}" cy="{tcy}" rx="{r}" ry="{ry}" fill="{BLUE_BODY}" opacity="0.9" stroke="{BLUE_EDGE}" stroke-width="2.2" stroke-dasharray="6 4"/>')
    body.append(f'<line x1="{tcx - r}" y1="{tcy}" x2="{tcx - r}" y2="{tcy + bh}" stroke="{BLUE_EDGE}" stroke-width="2" stroke-dasharray="6 4"/>')
    body.append(f'<line x1="{tcx + r}" y1="{tcy}" x2="{tcx + r}" y2="{tcy + bh}" stroke="{BLUE_EDGE}" stroke-width="2" stroke-dasharray="6 4"/>')
    body.append(f'<path d="M {tcx - r} {tcy + bh} A {r} {ry} 0 0 0 {tcx + r} {tcy + bh}" fill="none" stroke="{BLUE_EDGE}" stroke-width="2" stroke-dasharray="6 4"/>')
    body.append(T(w / 2, 84, "正方体棱长 4 dm，加工成最大的圆柱", 16, INK, weight=800))
    body.append(T(w / 2, 386, "圆柱的底面直径和高各取多少？", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "棱长 4 dm 的正方体加工成最大的圆柱")


def fig_p014():
    w, h = 880, 400
    body = [panel(240, 36, 400, 320)]
    # 正方体正视图 + 内接圆锥（侧面看三角形）
    sq_x, sq_y, side = 340, 100, 190
    body.append(f'<rect x="{sq_x}" y="{sq_y}" width="{side}" height="{side}" fill="#f6faff" stroke="#3a5f9e" stroke-width="2.4"/>')
    # 顶面圆（椭圆示意）
    body.append(f'<ellipse cx="{sq_x + side / 2}" cy="{sq_y}" rx="{side / 2 - 4}" ry="16" fill="{ORANGE_BODY}" stroke="{ORANGE_EDGE}" stroke-width="2.2" stroke-dasharray="6 4"/>')
    body.append(cone(sq_x + side / 2, sq_y + side, side / 2 - 4, side, ry=16, body="none"))
    body.append(T(w / 2, 78, "棱长 6 cm 的正方体木料，削成最大的圆锥", 16, INK, weight=800))
    body.append(T(w / 2, 382, "最大圆锥的底面直径和高各是多少？", 14.5, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "棱长 6 cm 的正方体削成最大的圆锥")


def fig_p011():
    w, h = 880, 420
    body = [panel(210, 36, 460, 340)]
    cx, r = 440, 118
    top_y = 100
    hh = 220
    # 容器
    body.append(cylinder(cx, top_y, r, hh, body="#f8fbff"))
    # 水（高度约 60%）
    wy = top_y + 130
    body.append(f'<path d="M {cx - r + 3} {wy} L {cx - r + 3} {top_y + hh - 3} A {r - 3} 25 0 0 0 {cx + r - 3} {top_y + hh - 3} L {cx + r - 3} {wy} Z" fill="{WATER}" opacity="0.75"/>')
    body.append(f'<ellipse cx="{cx}" cy="{wy}" rx="{r - 3}" ry="20" fill="#d7effd" stroke="{WATER_EDGE}" stroke-width="1.6"/>')
    # 圆锥铁块浸没在水中
    body.append(cone(cx, top_y + hh - 18, 66, 96, ry=17))
    # 标注
    body.append(T(cx + r + 30, 140, "圆锥铁块", 15, ORANGE_EDGE, anchor="start", weight=700))
    body.append(T(cx + r + 30, 166, "r = 8 cm，高 6 cm", 14, INK, anchor="start", weight=600))
    body.append(T(cx + r + 30, 206, "圆柱形容器", 15, BLUE_EDGE, anchor="start", weight=700))
    body.append(T(cx + r + 30, 232, "底面直径 20 cm", 14, INK, anchor="start", weight=600))
    body.append(T(cx + r + 30, 258, "完全浸没，水未溢出", 14, INK, anchor="start", weight=600))
    body.append(T(cx + r + 30, 300, "水面上升 ？cm", 16, RED, anchor="start", weight=800))
    return svg_doc(w, h, "".join(body), "圆锥铁块浸没在圆柱形容器里：铁块半径 8 cm 高 6 cm，容器底面直径 20 cm")


def fig_p067():
    w, h = 880, 420
    body = [panel(50, 36, 360, 340), panel(470, 36, 360, 340)]
    for i, (x, title, water_h, has_ball) in enumerate([
        (230, "放入铁球前", 110, False),
        (650, "放入铁球后", 165, True),
    ]):
        body.append(T(x, 74, title, 17, INK, weight=800))
        r = 84
        top_y = 100
        hh = 210
        body.append(cylinder(x, top_y, r, hh, body="#f8fbff"))
        # 水
        wy = top_y + hh - water_h
        body.append(f'<path d="M {x - r + 3} {wy} L {x - r + 3} {top_y + hh - 3} A {r - 3} 20 0 0 0 {x + r - 3} {top_y + hh - 3} L {x + r - 3} {wy} Z" fill="{WATER}" opacity="0.75"/>')
        body.append(f'<ellipse cx="{x}" cy="{wy}" rx="{r - 3}" ry="18" fill="#d7effd" stroke="{WATER_EDGE}" stroke-width="1.6"/>')
        if has_ball:
            body.append(f'<circle cx="{x}" cy="{top_y + hh - 42}" r="34" fill="#94a3b8" stroke="#475569" stroke-width="2.2"/>')
            body.append(T(x + 52, top_y + hh - 40, "铁球", 14, "#334155", anchor="start", weight=700))
        body.append(T(x, 375, "底面直径 20 cm，容器高 18 cm", 13.5, MUTED, weight=600))
    body.append(T(230, 296, "水面高 10 cm", 14.5, WATER_EDGE, weight=700, halo=True))
    body.append(T(650, 205, "水面上升到 15 cm", 14.5, WATER_EDGE, weight=700, halo=True))
    body.append(f'<line x1="440" y1="220" x2="480" y2="220" stroke="{INK}" stroke-width="2.4" marker-end="url(#ar)"/>')
    body.append(T(w / 2, 405, "铁球体积 = 容器底面积 × 水面上升的高度差", 14, MUTED, weight=600))
    return svg_doc(w, h, "".join(body), "圆柱形容器底面直径 20 cm 高 18 cm：水面从 10 cm 升到 15 cm，求铁球体积")


def fig_p069():
    w, h = 880, 380
    body = [panel(40, 36, 360, 300), panel(480, 36, 360, 300)]
    # 左：正方体
    bx, by, bw, bh = 130, 220, 140, 110
    body.append(box(bx, by, bw, bh, dx=36, dy=24))
    body.append(T(240, 345, "正方体容器：棱长 4 cm，装满水", 14.5, INK, weight=700))
    # 箭头
    body.append(f'<line x1="415" y1="190" x2="460" y2="190" stroke="{INK}" stroke-width="2.6" marker-end="url(#ar)"/>')
    # 右：圆锥容器（尖朝下，深 6 cm）
    body.append(cone_down(660, 95, 92, 175))
    body.append(dim(660 - 92, 78, 660 + 92, 78, "深 6 cm", ty=64))
    body.append(T(660, 345, "圆锥形容器：刚好倒满，底面积 ？", 14.5, INK, weight=700))
    return svg_doc(w, h, "".join(body), "正方体容器棱长 4 cm 的水倒入深 6 cm 的圆锥形容器")


def fig_p015():
    w, h = 880, 380
    body = [panel(40, 36, 800, 300)]
    # 圆锥量杯（尖朝下，高 24）
    body.append(cone_down(210, 80, 86, 170))
    body.append(T(210, 304, "圆锥形量杯：高 24 cm，装满水", 14.5, INK, weight=700))
    body.append(dim(118, 80, 118, 250, "24 cm", tx=96, ty=170, fs=14))
    # 箭头
    body.append(f'<line x1="330" y1="170" x2="400" y2="170" stroke="{WATER_EDGE}" stroke-width="2.8" marker-end="url(#arBlue)"/>')
    body.append(T(365, 152, "倒入", 15, WATER_EDGE, weight=800))
    # 圆柱量杯：底面积相等
    body.append(cylinder(570, 120, 92, 140, body="#f8fbff"))
    # 水高约 1/3
    wy = 120 + 140 * 2 / 3
    body.append(f'<path d="M {570 - 89} {wy} L {570 - 89} {120 + 140 - 3} A 89 20 0 0 0 {570 + 89} {120 + 140 - 3} L {570 + 89} {wy} Z" fill="{WATER}" opacity="0.8"/>')
    body.append(f'<ellipse cx="570" cy="{wy}" rx="89" ry="19" fill="#d7effd" stroke="{WATER_EDGE}" stroke-width="1.6"/>')
    body.append(T(570, 304, "圆柱形量杯：与圆锥底面积相等", 14.5, INK, weight=700))
    body.append(T(760, 130, "水面降低", 16, RED, anchor="start", weight=800))
    body.append(T(760, 162, "多少厘米？", 16, RED, anchor="start", weight=800))
    # 未知高度标注
    body.append(f'<line x1="690" y1="120" x2="690" y2="{wy}" stroke="{RED}" stroke-width="1.6" stroke-dasharray="5 4" marker-start="url(#arS)" marker-end="url(#ar)"/>')
    body.append(T(704, 180, "？", 18, RED, anchor="start", weight=800))
    return svg_doc(w, h, "".join(body), "圆锥形量杯高 24 cm 装满水，倒入底面积相等的圆柱形量杯，水面降低多少")


def fig_p090():
    w, h = 880, 390
    body = [panel(40, 36, 800, 310)]
    # 圆锥形容器（尖朝下，像漏斗杯）
    body.append(cone_down(220, 92, 92, 170))
    body.append(T(220, 310, "圆锥形容器：装满水", 14.5, INK, weight=700))
    body.append(f'<line x1="112" y1="92" x2="328" y2="92" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>')
    body.append(f'<line x1="112" y1="262" x2="328" y2="262" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 4"/>')
    body.append(T(352, 236, "等高、等底", 14.5, MUTED, anchor="start", weight=700))
    body.append(f'<line x1="352" y1="180" x2="440" y2="180" stroke="{WATER_EDGE}" stroke-width="2.8" marker-end="url(#arBlue)"/>')
    body.append(T(396, 162, "倒入", 15, WATER_EDGE, weight=800))
    # 圆柱容器
    body.append(cylinder(580, 92, 92, 170, body="#f8fbff"))
    # 水深 6 cm（示意：1/3 高度）
    wy = 92 + 170 * 2 / 3
    body.append(f'<path d="M {580 - 89} {wy} L {580 - 89} {92 + 170 - 3} A 89 20 0 0 0 {580 + 89} {92 + 170 - 3} L {580 + 89} {wy} Z" fill="{WATER}" opacity="0.8"/>')
    body.append(f'<ellipse cx="580" cy="{wy}" rx="89" ry="19" fill="#d7effd" stroke="{WATER_EDGE}" stroke-width="1.6"/>')
    body.append(T(580, 310, "圆柱形容器：这时水深 6 cm", 14.5, INK, weight=700))
    body.append(T(770, 130, "圆锥的高", 16, RED, anchor="start", weight=800))
    body.append(T(770, 162, "是多少？", 16, RED, anchor="start", weight=800))
    return svg_doc(w, h, "".join(body), "圆锥形容器装满水倒入等底等高的圆柱形容器，水深 6 cm，求圆锥的高")


def fig_p062():
    w, h = 880, 360
    body = [panel(240, 36, 400, 290)]
    cx = 440
    # 圆柱（半径=高=3cm -> 用 r=95,h=190）
    r, hh, top = 85, 180, 96
    body.append(cylinder(cx, top, r, hh))
    # 内接最大圆锥（虚线）
    body.append(f'<path d="M {cx} {top + 10} L {cx - r} {top + hh} L {cx + r} {top + hh} Z" fill="{ORANGE_BODY}" opacity="0.75" stroke="{ORANGE_EDGE}" stroke-width="2.2" stroke-dasharray="7 5"/>')
    body.append(dim(cx - r - 42, top, cx - r - 42, top + hh, "h = 3 cm", tx=cx - r - 58, ty=top + hh / 2 + 5, fs=14))
    body.append(T(w / 2, 350, "圆柱的底面半径和高都是 3 cm，削成最大的圆锥", 15, INK, weight=700))
    return svg_doc(w, h, "".join(body), "圆柱底面半径和高都是 3 cm，削成最大的圆锥")


FIGS = {
    "t-05": fig_t05,
    "p-066": fig_p066,
    "p-020": fig_p020,
    "t-30": fig_t30,
    "p-052": fig_p052,
    "p-063": fig_p063,
    "p-018": fig_p018,
    "p-047": fig_p047,
    "t-21": fig_t21,
    "p-005": fig_p005,
    "p-059": fig_p059,
    "p-009": fig_p009,
    "p-079": fig_p079,
    "p-112": fig_p112,
    "p-076": fig_p076,
    "p-025": fig_p025,
    "p-016": fig_p016,
    "p-091": fig_p091,
    "p-002": fig_p002,
    "p-114": fig_p114,
    "p-058": fig_p058,
    "t-34": fig_t34,
    "p-014": fig_p014,
    "p-011": fig_p011,
    "p-067": fig_p067,
    "p-069": fig_p069,
    "p-015": fig_p015,
    "p-090": fig_p090,
    "p-062": fig_p062,
}


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for key, fn in sorted(FIGS.items()):
        svg = fn()
        path = os.path.join(OUT_DIR, f"u3-{key}.svg")
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(svg)
        print("wrote", os.path.relpath(path, ROOT), len(svg))
    print("total", len(FIGS))


if __name__ == "__main__":
    main()