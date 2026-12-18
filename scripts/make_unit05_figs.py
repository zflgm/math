# -*- coding: utf-8 -*-
"""第 05 单元「确定位置」配图：全部用数学坐标精确计算后输出 SVG。"""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "questions"
FONT = "'Microsoft YaHei','PingFang SC','Segoe UI',sans-serif"
INK = "#1f2937"
BLUE = "#2563eb"
MUTED = "#6b7280"


def p(x, y):
    return f"{x:.1f} {y:.1f}"


def svg(w, h, body, aria):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{aria}">\n'
        f'  <rect width="{w}" height="{h}" fill="#ffffff"/>\n{body}\n</svg>\n'
    )


def txt(x, y, s, size=19, anchor="start", weight=600, fill="#111827"):
    return (
        f'  <text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" '
        f'font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}">{s}</text>'
    )


def line(x1, y1, x2, y2, sw=2.4, dash=None, color=INK):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'  <line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{sw}"{d} stroke-linecap="round"/>'


def pline(points, sw=2.4, dash=None, color=INK, fill="none", close=False):
    d = " ".join(p(x, y) for x, y in points)
    tag = "polygon" if close else "polyline"
    dash_attr = f' stroke-dasharray="{dash}"' if dash else ""
    return f'  <{tag} points="{d}" fill="{fill}" stroke="{color}" stroke-width="{sw}"{dash_attr} stroke-linejoin="round" stroke-linecap="round"/>'


def circle(cx, cy, r, sw=2.4, color=INK, fill="none", dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{color}" stroke-width="{sw}"{d}/>'


def dot(x, y, r=5.0, color=INK):
    return f'  <circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{color}"/>'


def arrow(x1, y1, x2, y2, sw=2.4, head=10, dash=None, color=INK):
    ang = math.atan2(y2 - y1, x2 - x1)
    bx, by = x2 - head * math.cos(ang), y2 - head * math.sin(ang)
    nx, ny = -math.sin(ang) * head * 0.45, math.cos(ang) * head * 0.45
    out = line(x1, y1, bx, by, sw, dash, color)
    out += f'\n  <polygon points="{p(x2, y2)} {p(bx + nx, by + ny)} {p(bx - nx, by - ny)}" fill="{color}"/>'
    return out


def ticks(x1, y1, x2, y2, n, half=6.0, sw=2.0):
    """把线段 n 等分，在每个内分点画一小横杠。"""
    dx, dy = x2 - x1, y2 - y1
    L = math.hypot(dx, dy)
    ux, uy = -dy / L, dx / L
    out = []
    for i in range(1, n):
        t = i / n
        x, y = x1 + dx * t, y1 + dy * t
        out.append(line(x - ux * half, y - uy * half, x + ux * half, y + uy * half, sw))
    return "\n".join(out)


def arc(cx, cy, r, a_from, a_to, sw=2.0, color=INK):
    """屏幕角度：0°=右，90°=下，-90°=上；自动取不超过180°的弧。"""
    diff = (a_to - a_from + 360) % 360
    if diff > 180:
        a_from, a_to = a_to, a_from
        diff = 360 - diff
        sweep = 0
    else:
        sweep = 1
    x0, y0 = cx + r * math.cos(math.radians(a_from)), cy + r * math.sin(math.radians(a_from))
    x1, y1 = cx + r * math.cos(math.radians(a_to)), cy + r * math.sin(math.radians(a_to))
    return f'  <path d="M {p(x0, y0)} A {r:.1f} {r:.1f} 0 0 {sweep} {p(x1, y1)}" fill="none" stroke="{color}" stroke-width="{sw}"/>'


def right_angle(mx, my, ax, ay, bx, by, size=12):
    uax, uay = ax - mx, ay - my
    la = math.hypot(uax, uay)
    uax, uay = uax / la * size, uay / la * size
    ubx, uby = bx - mx, by - my
    lb = math.hypot(ubx, uby)
    ubx, uby = ubx / lb * size, uby / lb * size
    return pline([(mx + uax, my + uay), (mx + uax + ubx, my + uay + uby), (mx + ubx, my + uby)], 1.8)


def north_arrow(x, y, length=58, label=True):
    out = arrow(x, y, x, y - length, 2.4, 10)
    if label:
        out += "\n" + txt(x - 10, y - length - 10, "北", 19, weight=700)
    return out


def save(name, content):
    (OUT / name).write_text(content, encoding="utf-8")
    print("wrote", name)


# 1. S01-01 座位图（坐标 3~7，4×4 格）
def fig_coord_xyz():
    x0, y0, cell = 140, 70, 72
    b = []
    for i in range(5):
        b.append(line(x0 + i * cell, y0, x0 + i * cell, y0 + 4 * cell, 2.2))
        b.append(line(x0, y0 + i * cell, x0 + 4 * cell, y0 + i * cell, 2.2))
    def xy(col, row):
        return x0 + (col - 3) * cell, y0 + (7 - row) * cell
    X, Z, Y = xy(4, 5), xy(5, 4), xy(7, 6)
    b += [dot(*X), dot(*Z), dot(*Y)]
    b.append(txt(X[0] - 22, X[1] + 30, "X", 24, weight=700))
    b.append(txt(Z[0] + 4, Z[1] + 34, "Z", 24, weight=700))
    b.append(txt(Y[0] - 24, Y[1] + 34, "Y", 24, weight=700))
    save("u5-coord-xyz.svg", svg(560, 420, "\n".join(b), "座位格点图：点X在(4,5)，点Z在(5,4)，求点Y的数对"))


# 2. S01-13 四个方位示意图
def fig_options_cave():
    W, H = 900, 250
    b = []
    def panel(origin_x, letter, bearing, angle_from, label_angle_pos, jia_pos):
        ox, oy = origin_x, 155
        b.append(txt(origin_x - 75, oy + 5, letter, 24, weight=700))
        # 十字方向轴
        for dx, dy in ((0, -70), (0, 70), (-70, 0), (70, 0)):
            b.append(arrow(ox, oy, ox + dx, oy + dy, 2.0, 8))
        # 射线：bearing = 屏幕角度（0右，90下，-90上）
        bx, by = ox + 70 * math.cos(math.radians(bearing)), oy + 70 * math.sin(math.radians(bearing))
        b.append(line(ox, oy, bx, by, 2.4, color=BLUE))
        b.append(dot(bx, by, 4.5, BLUE))
        b.append(txt(bx + (6 if math.cos(math.radians(bearing)) > 0 else -30),
                     by - 8, "乙", 21, weight=700))
        b.append(txt(ox + jia_pos[0], oy + jia_pos[1], "甲", 21, weight=700))
        b.append(arc(ox, oy, 30, angle_from[0], angle_from[1], 2.0))
        b.append(txt(ox + label_angle_pos[0], oy + label_angle_pos[1], "30°", 17))
        # 每图北向标
        nx = origin_x + 100
        b.append(arrow(nx, oy - 30, nx, oy - 52, 2.0, 7))
        b.append(txt(nx - 9, oy - 58, "北", 17, weight=700))

    panel(110, "A", -60, (-90, -60), (28, -8), (8, 22))
    panel(310, "B", -120, (-120, -90), (-62, -12), (8, 22))
    panel(520, "C", -30, (-30, 0), (24, 24), (-28, 24))
    panel(740, "D", 30, (0, 30), (28, 30), (-10, -14))
    save("u5-options-cave.svg", svg(W, H, "\n".join(b), "四个方位示意图选项A到D"))


# 3. S01-17 北斗七星
def fig_big_dipper():
    s = 58.0
    T = (520.0, 190.0)
    Shu = (T[0] - 2 * math.cos(math.radians(85)) * s, T[1] - 2 * math.sin(math.radians(85)) * s)
    Ji = (T[0] - 3 * math.cos(math.radians(20)) * s, T[1] + 3 * math.sin(math.radians(20)) * s)
    Quan = (Ji[0] - 55, Ji[1] - 45)
    Heng = (Quan[0] - 66, Quan[1] - 3)
    chain = [(Heng[0], Heng[1]), (Quan[0], Quan[1]), (Ji[0], Ji[1]), T, Shu]
    b = [pline(chain, 2.4)]
    for name, pt, dx, dy, anchor in [
        ("玉衡", Heng, -8, -14, "end"), ("天权", Quan, 0, -18, "middle"),
        ("天玑", Ji, 0, 34, "middle"), ("天璇", T, 8, 34, "start"),
        ("天枢", Shu, 10, 2, "start"),
    ]:
        b.append(dot(*pt))
        b.append(txt(pt[0] + dx, pt[1] + dy, name, 20, anchor, 700))
    # 参考虚线：正西、正南
    b.append(line(T[0], T[1], T[0] - 130, T[1], 1.8, "7 6"))
    b.append(line(T[0], T[1], T[0], T[1] + 70, 1.8, "7 6"))
    # 85°：从正西(180°)向上转到天枢
    b.append(arc(T[0], T[1], 76, 180, 265, 2.0))
    b.append(txt(430, 128, "85°", 19, weight=700))
    # 20°：从正西向下转到天玑
    ji_ang = math.degrees(math.atan2(Ji[1] - T[1], Ji[0] - T[0]))
    b.append(arc(T[0], T[1], 54, ji_ang, 180, 2.0))
    b.append(txt(402, 266, "20°", 19, weight=700))
    # 已给长度的等分刻度
    b.append(ticks(T[0], T[1], Shu[0], Shu[1], 2))
    b.append(ticks(T[0], T[1], Ji[0], Ji[1], 3))
    # 比例尺
    sx, sy = 70, 305
    b.append(line(sx, sy, sx + s, sy, 2.4))
    b.append(line(sx, sy - 7, sx, sy + 7, 2.4))
    b.append(line(sx + s, sy - 7, sx + s, sy + 7, 2.4))
    b.append(txt(sx + s / 2 - 20, sy - 12, "1 cm", 18))
    b.append(north_arrow(748, 88, 50))
    save("u5-big-dipper.svg", svg(800, 350, "\n".join(b), "北斗七星部分恒星位置示意图"))


# 4. S05-01 小红家—花店—书店；小明家—文具店—书店路线图
def fig_route_meet():
    s = 0.60
    Wd = (240.0, 330.0)  # 文具店
    Xm = (Wd[0] - 100 * s, Wd[1] - 173.205 * s)  # 小明家
    Sd = (Wd[0] + 300 * math.cos(math.radians(40)) * s, Wd[1] - 300 * math.sin(math.radians(40)) * s)  # 书店
    Hd = (Sd[0] + 160 * s, Sd[1])  # 花店
    Xh = (Hd[0] + 360 * math.sin(math.radians(40)) * s, Hd[1] + 360 * math.cos(math.radians(40)) * s)  # 小红家
    b = []
    b.append(pline([Xm, Wd, Sd, Hd, Xh], 2.8))
    # 虚线参考
    b.append(line(Xm[0], Xm[1], Xm[0] + 78, Xm[1], 1.6, "6 5"))
    b.append(line(Wd[0], Wd[1], Wd[0] + 70, Wd[1], 1.6, "6 5"))
    b.append(line(Sd[0], Sd[1], Sd[0] - 72, Sd[1], 1.6, "6 5"))
    b.append(line(Hd[0], Hd[1], Hd[0], Hd[1] + 58, 1.6, "6 5"))
    b.append(line(Xh[0], Xh[1], Xh[0], Xh[1] - 58, 1.6, "6 5"))
    # 角度
    a_ming = math.degrees(math.atan2(Wd[1] - Xm[1], Wd[0] - Xm[0]))   # 60°
    b.append(arc(Xm[0], Xm[1], 36, 0, a_ming, 2.0))
    b.append(txt(Xm[0] + 32, Xm[1] + 38, "60°", 18))
    a_wen_sd = math.degrees(math.atan2(Sd[1] - Wd[1], Sd[0] - Wd[0]))  # -40°
    b.append(arc(Wd[0], Wd[1], 46, a_wen_sd, 0, 2.0))
    b.append(txt(Wd[0] + 54, Wd[1] - 12, "40°", 18))
    a_sd_wen = math.degrees(math.atan2(Wd[1] - Sd[1], Wd[0] - Sd[0]))  # 140°
    b.append(arc(Sd[0], Sd[1], 34, a_sd_wen, 180, 2.0))
    b.append(txt(Sd[0] - 60, Sd[1] + 22, "40°", 18))
    a_hd_xh = math.degrees(math.atan2(Xh[1] - Hd[1], Xh[0] - Hd[0]))   # 50°
    b.append(arc(Hd[0], Hd[1], 40, a_hd_xh, 90, 2.0))
    b.append(txt(Hd[0] + 12, Hd[1] + 60, "40°", 18))
    a_xh_hd = math.degrees(math.atan2(Hd[1] - Xh[1], Hd[0] - Xh[0]))   # -130°
    b.append(arc(Xh[0], Xh[1], 38, a_xh_hd, -90, 2.0))
    b.append(txt(Xh[0] - 40, Xh[1] - 44, "40°", 18))
    # 点与地名
    for pt in (Xm, Wd, Sd, Hd, Xh):
        b.append(dot(*pt, 4.5))
    b.append(txt(Xm[0] - 30, Xm[1] - 18, "小明家", 20, weight=700))
    b.append(txt(Wd[0] - 18, Wd[1] + 36, "文具店", 20, weight=700))
    b.append(txt(Sd[0] - 8, Sd[1] - 22, "书店", 20, weight=700))
    b.append(txt(Hd[0] + 14, Hd[1] - 10, "花店", 20, weight=700))
    b.append(txt(Xh[0] + 4, Xh[1] + 28, "小红家", 20, weight=700))
    # 距离
    b.append(txt(150, 290, "200 m", 18, fill="#374151"))
    b.append(txt(228, 274, "300 m", 18, fill="#374151"))
    b.append(txt(402, 238, "160 m", 18, fill="#374151"))
    b.append(txt(505, 330, "360 m", 18, fill="#374151"))
    b.append(north_arrow(770, 82, 52))
    save("u5-route-meet.svg", svg(820, 470, "\n".join(b), "小明、小红两家到书店的路线图"))


# 5. S05-18 画路线图的空白底图
def fig_route_blank():
    b = [f'  <rect x="40" y="46" width="640" height="260" fill="#ffffff" stroke="{INK}" stroke-width="2.2"/>']
    x, y = 160, 170
    b.append(line(x - 14, y, x + 14, y, 1.6, "5 4"))
    b.append(line(x, y - 45, x, y + 45, 1.6, "5 4"))
    b.append(dot(x, y, 4.5))
    b.append(txt(x + 10, y + 28, "小明家", 20, weight=700))
    # 方向标
    cx, cy = 590, 100
    b.append(arrow(cx, cy, cx, cy - 40, 2.2, 8))
    b.append(txt(cx - 10, cy - 48, "北", 18, weight=700))
    b.append(arrow(cx, cy, cx + 42, cy, 2.2, 8))
    b.append(txt(cx + 48, cy + 5, "东", 18, weight=700))
    b.append(line(cx, cy - 40, cx, cy + 12, 2.0))
    b.append(line(cx - 12, cy, cx + 42, cy, 2.0))
    # 比例尺 100m = 60px
    sx, sy = 520, 262
    b.append(line(sx, sy, sx + 60, sy, 2.2))
    b.append(line(sx, sy - 6, sx, sy + 6, 2.2))
    b.append(line(sx + 60, sy - 6, sx + 60, sy + 6, 2.2))
    b.append(txt(sx + 12, sy - 10, "100 m", 17))
    save("u5-route-blank.svg", svg(720, 340, "\n".join(b), "空白路线图：小明家位置、方向标和100米比例尺"))


# 6. S06-17 无人机航线
def fig_drone_route():
    k = 60.0
    Lao = (220.0, 326.0)
    Xiao = (Lao[0] - 3 * k * math.sin(math.radians(30)), Lao[1] - 3 * k * math.cos(math.radians(30)))  # 东偏南60°的反向
    # 东偏南60°：从笋岗到老街，向东 3k*cos60，向南 3k*sin60
    Xiao = (Lao[0] - 3 * k * math.cos(math.radians(60)), Lao[1] - 3 * k * math.sin(math.radians(60)))
    Jin = (Lao[0] + 3 * k, Lao[1])
    Jing = (Jin[0] + 2 * k * math.sin(math.radians(50)), Jin[1] - 2 * k * math.cos(math.radians(50)))
    b = [pline([Xiao, Lao, Jin], 2.8)]
    b.append(arrow(Jin[0], Jin[1], Jing[0], Jing[1], 2.8, 10))
    b.append(ticks(*Xiao, *Lao, 3)); b.append(ticks(*Lao, *Jin, 3)); b.append(ticks(*Jin, *Jing, 2))
    # 笋岗：水平正东与南偏下的航线夹60°
    b.append(line(Xiao[0], Xiao[1], Xiao[0] + 92, Xiao[1], 1.6, "6 5"))
    b.append(arc(Xiao[0], Xiao[1], 46, 0, 60, 2.0))
    b.append(txt(Xiao[0] + 36, Xiao[1] + 38, "60°", 18))
    # 锦星：正北虚线与航线夹50°
    b.append(line(Jin[0], Jin[1], Jin[0], Jin[1] - 88, 1.6, "6 5"))
    jing_ang = math.degrees(math.atan2(Jing[1] - Jin[1], Jing[0] - Jin[0]))
    b.append(arc(Jin[0], Jin[1], 40, -90, jing_ang, 2.0))
    b.append(txt(Jin[0] + 16, Jin[1] - 54, "50°", 18))
    for pt in (Xiao, Lao, Jin, Jing):
        b.append(dot(*pt, 4.5))
    b.append(txt(Xiao[0] - 34, Xiao[1] - 16, "笋岗站", 20, weight=700))
    b.append(txt(Lao[0] - 32, Lao[1] + 32, "老街站", 20, weight=700))
    b.append(txt(Jin[0] - 26, Jin[1] + 32, "锦星站", 20, weight=700))
    b.append(txt(Jing[0] + 4, Jing[1] - 14, "靖轩站", 20, weight=700))
    # 比例尺
    sx, sy = 90, 374
    b.append(line(sx, sy, sx + k, sy, 2.2))
    b.append(line(sx, sy - 6, sx, sy + 6, 2.2)); b.append(line(sx + k, sy - 6, sx + k, sy + 6, 2.2))
    b.append(txt(sx + 16, sy - 10, "1 km", 17))
    # 方向标
    cx, cy = 640, 100
    b.append(arrow(cx, cy, cx, cy - 48, 2.2, 8)); b.append(arrow(cx, cy, cx + 46, cy, 2.2, 8))
    b.append(line(cx, cy - 48, cx, cy + 14, 2.0)); b.append(line(cx - 12, cy, cx + 46, cy, 2.0))
    b.append(txt(cx - 10, cy - 56, "北", 18, weight=700)); b.append(txt(cx + 52, cy + 5, "东", 18, weight=700))
    save("u5-drone-route.svg", svg(760, 420, "\n".join(b), "无人机航线图：笋岗站、老街站、锦星站、靖轩站，每段1km"))


# 7. S09-02 雷达图
def fig_radar():
    cx, cy = 240.0, 235.0
    b = []
    # 同心圆：每圈5km；最外圈25km
    for i, r in enumerate((30, 60, 90, 120, 150), 1):
        fill = "#d1d5db" if i == 1 else ("#e5e7eb" if i == 2 else "none")
        b.append(circle(cx, cy, r, 2.0, INK, fill))
    # 12条30°虚线
    for deg in range(0, 360, 30):
        a = math.radians(deg)
        b.append(line(cx + 64 * math.cos(a), cy + 64 * math.sin(a),
                      cx + 164 * math.cos(a), cy + 164 * math.sin(a), 1.5, "6 5", MUTED))
    # 十字方向轴
    for dx, dy in ((0, -1), (0, 1), (-1, 0), (1, 0)):
        b.append(arrow(cx + dx * 55, cy + dy * 55, cx + dx * 180, cy + dy * 180, 2.2, 10))
    b.append(txt(cx + 10, cy - 166, "北", 19, weight=700))
    # 点：bearing 从正北顺时针
    def pt(bearing, km):
        r = km * 6.0  # 5km=30px
        return cx + r * math.sin(math.radians(bearing)), cy - r * math.cos(math.radians(bearing))
    pts = {
        "A": (pt(150, 20), (12, 22)),
        "B": (pt(240, 10), (-26, 12)),
        "C": (pt(300, 25), (-22, -6)),
        "D": (pt(30, 15), (-14, 22)),
        "E": (pt(60, 20), (10, 8)),
    }
    for name, ((x, y), (dx, dy)) in pts.items():
        b.append(dot(x, y, 4.5))
        b.append(txt(x + dx, y + dy, name, 20, weight=700))
    b.append(line(cx + 7, cy + 7, cx + 120, cy + 98, 1.8))
    b.append(txt(cx + 126, cy + 104, "飞机场", 19, weight=700))
    save("u5-radar.svg", svg(480, 460, "\n".join(b), "雷达屏幕：以飞机场为中心，5个同心圆和每30°虚线，标有A到E五点"))


# 8. S09-10 货船起点与第一段
def fig_cargo_start():
    ox, oy, k = 110.0, 282.0, 40.0
    bearing = 30.0
    ex = ox + 6 * k * math.sin(math.radians(bearing))
    ey = oy - 6 * k * math.cos(math.radians(bearing))
    b = [line(ox, oy, ex, ey, 2.8)]
    b.append(ticks(ox, oy, ex, ey, 6))
    b.append(dot(ox, oy, 4.5)); b.append(dot(ex, ey, 4.5))
    for dx, dy in ((0, -58), (0, 58), (-52, 0), (52, 0)):
        b.append(arrow(ox, oy, ox + dx, oy + dy, 2.0, 8))
    ang = math.degrees(math.atan2(ey - oy, ex - ox))  # -60
    b.append(arc(ox, oy, 44, -90, ang, 2.0))
    b.append(txt(ox - 58, oy - 58, "30°", 18))
    b.append(txt(ex + 12, ey - 8, "货船", 20, weight=700))
    b.append(txt(ox - 70, oy + 28, "起点", 20, weight=700))
    b.append(north_arrow(390, 76, 52))
    sx, sy = 340, 300
    b.append(line(sx, sy, sx + k, sy, 2.2))
    b.append(line(sx, sy - 6, sx, sy + 6, 2.2)); b.append(line(sx + k, sy - 6, sx + k, sy + 6, 2.2))
    b.append(txt(sx + 2, sy - 10, "12 km", 17))
    save("u5-cargo-start.svg", svg(520, 350, "\n".join(b), "货船航线起点示意：北偏东30°，第一段6格，每格12km"))


# 9. S10-02 直角三角形方位互推
def fig_direction_triangle():
    O = (80.0, 285.0); N = (480.0, 285.0)
    ON = 400.0
    OM = ON * math.cos(math.radians(50))
    M = (O[0] + OM * math.sin(math.radians(40)), O[1] - OM * math.cos(math.radians(40)))
    b = [pline([O, M, N], 2.8, close=True)]
    b.append(right_angle(M[0], M[1], O[0], O[1], N[0], N[1], 13))
    b.append(arrow(O[0], O[1] - 45, O[0], O[1] - 105, 1.8, 8, "6 5"))
    b.append(txt(O[0] - 8, O[1] - 114, "北", 18, weight=700))
    a_m = math.degrees(math.atan2(M[1] - O[1], M[0] - O[0]))
    b.append(arc(O[0], O[1], 44, -90, a_m, 2.0))
    b.append(txt(O[0] + 40, O[1] - 54, "40°", 18, weight=700))
    for pt in (O, N, M):
        b.append(dot(*pt, 4.5))
    b.append(txt(O[0] - 22, O[1] + 30, "O", 20, weight=700))
    b.append(txt(N[0] - 8, N[1] + 30, "N", 20, weight=700))
    b.append(txt(M[0] + 8, M[1] - 12, "M", 20, weight=700))
    save("u5-direction-triangle.svg", svg(560, 350, "\n".join(b), "点M在点O北偏东40°，在N处看M的方向"))


# 10. S10-12 出租车路线
def fig_taxi_route():
    k = 40.0  # 500m
    YY = (70.0, 286.0); SC = (YY[0] + 4 * k, YY[1])
    YJ = (SC[0] + 3 * k * math.sin(math.radians(50)), SC[1] - 3 * k * math.cos(math.radians(50)))
    SN = (YJ[0] + 4 * k * math.sin(math.radians(60)), YJ[1] + 4 * k * math.cos(math.radians(60)))
    b = [pline([YY, SC, YJ, SN], 2.8)]
    b.append(ticks(*YY, *SC, 4)); b.append(ticks(*SC, *YJ, 3)); b.append(ticks(*YJ, *SN, 4))
    # 商场处正北虚线
    b.append(line(SC[0], SC[1], SC[0], SC[1] - 100, 1.6, "6 5"))
    a_sc_yj = math.degrees(math.atan2(YJ[1] - SC[1], YJ[0] - SC[0]))  # -40
    b.append(arc(SC[0], SC[1], 42, -90, a_sc_yj, 2.0))
    b.append(txt(SC[0] + 20, SC[1] - 56, "50°", 18))
    # 邮局处正南虚线
    b.append(line(YJ[0], YJ[1], YJ[0], YJ[1] + 72, 1.6, "6 5"))
    a_yj_sn = math.degrees(math.atan2(SN[1] - YJ[1], SN[0] - YJ[0]))  # 30
    b.append(arc(YJ[0], YJ[1], 38, a_yj_sn, 90, 2.0))
    b.append(txt(YJ[0] + 24, YJ[1] + 46, "60°", 18))
    for pt in (YY, SC, YJ, SN):
        b.append(dot(*pt, 4.5))
    b.append(txt(YY[0] - 12, YY[1] + 30, "园园家", 20, weight=700))
    b.append(txt(SC[0] - 24, SC[1] + 30, "商场", 20, weight=700))
    b.append(txt(YJ[0] + 4, YJ[1] - 14, "邮局", 20, weight=700))
    b.append(txt(SN[0] - 14, SN[1] + 30, "少年宫", 20, weight=700))
    b.append(north_arrow(590, 80, 52))
    sx, sy = 84, 344
    b.append(line(sx, sy, sx + k, sy, 2.2))
    b.append(line(sx, sy - 6, sx, sy + 6, 2.2)); b.append(line(sx + k, sy - 6, sx + k, sy + 6, 2.2))
    b.append(txt(sx + k + 10, sy + 2, "每段 500 m", 17))
    save("u5-taxi-route.svg", svg(660, 390, "\n".join(b), "出租车路线图：园园家—商场—邮局—少年宫，每段500m"))


# 11. S10-04 无人机 3-4-5 图
def fig_drone_345():
    k = 40.0  # 200m
    O = (90.0, 52.0); A = (90.0, 52.0 + 3 * k); B = (90.0 + 4 * k, A[1])
    b = [pline([O, A, B], 2.8, close=True)]
    b.append(right_angle(A[0], A[1], O[0], O[1], B[0], B[1], 12))
    b.append(ticks(*O, *A, 3)); b.append(ticks(*B, *A, 4)); b.append(ticks(*O, *B, 5))
    b.append(line(B[0], B[1], B[0], B[1] - 82, 1.6, "6 5"))
    bo_ang = math.degrees(math.atan2(O[1] - B[1], O[0] - B[0]))  # -143
    b.append(arc(B[0], B[1], 42, bo_ang, -90, 2.0))
    b.append(txt(B[0] - 58, B[1] - 60, "53°", 18))
    for pt in (O, A, B):
        b.append(dot(*pt, 4.5))
    b.append(txt(O[0] - 24, O[1] + 6, "O", 20, weight=700))
    b.append(txt(A[0] - 24, A[1] + 8, "A", 20, weight=700))
    b.append(txt(B[0] - 6, B[1] + 30, "B", 20, weight=700))
    b.append(north_arrow(440, 76, 52))
    sx, sy = 330, 258
    b.append(line(sx, sy, sx + k, sy, 2.2))
    b.append(line(sx, sy - 6, sx, sy + 6, 2.2)); b.append(line(sx + k, sy - 6, sx + k, sy + 6, 2.2))
    b.append(txt(sx + 2, sy - 10, "200 m", 17))
    save("u5-drone-345.svg", svg(520, 305, "\n".join(b), "无人机从O向正南到A再向正东到B，图上每段200m，OB长5段"))


# 12. S10-05 字母卡片阵列
def fig_letter_grid():
    cell = 58
    x0, y0 = 78, 42
    rows = [["3", "7", "8", "1", "A", "R"],
            ["K", "6", "2", "W", "N", "C"],
            ["U", "Y", "9", "J", "T", "4"],
            ["5", "0", "B", "L", "Q", "P"]]
    b = []
    for r in range(5):
        b.append(line(x0, y0 + r * cell, x0 + 6 * cell, y0 + r * cell, 2.0))
    for c in range(7):
        b.append(line(x0 + c * cell, y0, x0 + c * cell, y0 + 4 * cell, 2.0))
    for r, row in enumerate(rows):
        b.append(txt(x0 - 22, y0 + r * cell + cell / 2 + 7, str(4 - r), 20, anchor="middle"))
        for c, ch in enumerate(row):
            b.append(txt(x0 + c * cell + cell / 2, y0 + r * cell + cell / 2 + 8, ch, 23, anchor="middle", weight=700))
    for c in range(6):
        b.append(txt(x0 + c * cell + cell / 2, y0 + 4 * cell + 28, str(c + 1), 20, anchor="middle"))
    b.append(txt(x0 - 6, 30, "（行）", 18))
    b.append(txt(x0 + 6 * cell + 8, y0 + 4 * cell + 30, "（列）", 18))
    save("u5-letter-grid.svg", svg(520, 320, "\n".join(b), "4行6列字母卡片阵列，第3列第2行是数字9"))


# 13. S12-04 等腰三角形与方位
def fig_isosceles():
    C = (360.0, 282.0); L = 180.0; B = (C[0] - L, C[1])
    A = (C[0] + L * math.sin(math.radians(10)), C[1] - L * math.cos(math.radians(10)))
    b = [pline([A, B, C], 2.8, close=True)]
    # 等边标记
    b.append(ticks(*A, *C, 2, 6)); b.append(ticks(*B, *C, 2, 6))
    # C点方向十字
    b.append(arrow(C[0], C[1], C[0], C[1] - 205, 1.8, 9, "7 5"))
    b.append(arrow(C[0], C[1], C[0], C[1] + 42, 1.8, 8))
    b.append(arrow(C[0], C[1], C[0] - 205, C[1], 1.8, 9))
    b.append(arrow(C[0], C[1], C[0] + 78, C[1], 1.8, 9))
    b.append(txt(C[0] - 10, C[1] - 212, "北", 19, weight=700))
    a_b = math.degrees(math.atan2(A[1] - B[1], A[0] - B[0]))  # -40
    b.append(arc(B[0], B[1], 44, a_b, 0, 2.0))
    b.append(txt(B[0] + 48, B[1] - 18, "∠2=40°", 18, weight=700))
    for pt in (A, B, C):
        b.append(dot(*pt, 4.5))
    b.append(txt(A[0] + 8, A[1] - 4, "A", 21, weight=700))
    b.append(txt(B[0] - 22, B[1] + 10, "B", 21, weight=700))
    b.append(txt(C[0] + 10, C[1] + 26, "C", 21, weight=700))
    save("u5-isosceles-bearing.svg", svg(560, 360, "\n".join(b), "等腰三角形ABC，AC=BC，∠2=40°，在C点标出正北方向"))


# 14. S13-04 古民宅平面图
def fig_house_grid():
    cell = 52.0
    x0, y0 = 72.0, 372.0  # (0,0)
    b = []
    for i in range(8):
        b.append(line(x0 + i * cell, y0, x0 + i * cell, y0 - 6 * cell, 1.8))
    for j in range(7):
        b.append(line(x0, y0 - j * cell, x0 + 7 * cell, y0 - j * cell, 1.8))
    for i in range(8):
        b.append(txt(x0 + i * cell, y0 + 24, str(i), 17, anchor="middle"))
    for j in range(7):
        b.append(txt(x0 - 16, y0 - j * cell + 6, str(j), 17, anchor="end"))

    def pt(x, y):
        return x0 + x * cell, y0 - y * cell
    pts = [("正门", (3, 0), (-20, -12), "middle"), ("偏厅", (1, 4), (10, 6), "start"), ("前厅", (7, 2), (-8, 6), "end")]
    for name, (gx, gy), (dx, dy), anchor in pts:
        x, y = pt(gx, gy)
        b.append(dot(x, y, 5))
        b.append(txt(x + dx, y + dy, name, 19, anchor=anchor, weight=700))
    # 比例尺 10 m
    sx, sy = x0, 30
    b.append(line(sx, sy, sx + cell, sy, 2.2))
    b.append(line(sx, sy - 5, sx, sy + 5, 2.2)); b.append(line(sx + cell, sy - 5, sx + cell, sy + 5, 2.2))
    b.append(txt(sx + cell / 2 - 22, sy - 8, "10 m", 17))
    b.append(north_arrow(520, 110, 54))
    save("u5-house-grid.svg", svg(620, 450, "\n".join(b), "古代民宅平面图：7列6行方格，每格10m，标有正门、偏厅、前厅"))


# 15. 6A-05-02 空白方格图（不预画答案）
def fig_diagonal_grid():
    x0, y0, cell, n = 58, 48, 44, 10
    b = []
    for i in range(n + 1):
        color = "#9ca3af" if i in (0, n) else "#d1d5db"
        sw = 1.8 if i in (0, n) else 1.2
        b.append(line(x0 + i * cell, y0, x0 + i * cell, y0 + n * cell, sw, color=color))
        b.append(line(x0, y0 + i * cell, x0 + n * cell, y0 + i * cell, sw, color=color))
        b.append(txt(x0 + i * cell, y0 + n * cell + 22, str(i), 14, "middle", 500, "#374151"))
        b.append(txt(x0 - 12, y0 + n * cell - i * cell + 5, str(i), 14, "end", 500, "#374151"))
    b.append(txt(x0 - 8, y0 - 16, "行", 17,  "start", 700))
    b.append(txt(x0 + n * cell + 10, y0 + n * cell + 42, "列", 17, "start", 700))
    b.append(txt(x0, y0 + n * cell + 62, "每小格的对角线长 10 m", 18, "start", 600))
    save("u5-diagonal-grid.svg", svg(600, 590, "\n".join(b), "空白方格图：横轴为列、纵轴为行，标有0到10，每小格的对角线长10米"))


for f in (fig_coord_xyz, fig_options_cave, fig_big_dipper, fig_route_meet, fig_route_blank,
          fig_drone_route, fig_radar, fig_cargo_start, fig_direction_triangle, fig_taxi_route,
          fig_drone_345, fig_letter_grid, fig_isosceles, fig_house_grid, fig_diagonal_grid):
    f()