# -*- coding: utf-8 -*-
"""
U2《扇形统计图》逐题质检后的措辞修补（答案全部复算无误，仅打磨 3 处）：
1. U2-04：1.92 小时 = 1 小时 55 分 12 秒，原写法“1 小时 55.2 分”不规范；
2. U2-07：题干“陆地领土面积”改为教材用语“陆地面积”；
3. U2-18：题干删去与图标题重复的纵轴/每格说明，让题图成为数据源。
运行：python scripts/fix_g6b_u2_qa.py
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, "src", "data", "g6b-questions.json")

qs = json.load(open(PATH, encoding="utf-8"))
by = {q["id"]: q for q in qs}

q4 = by["U2-04"]
old = "即 1 小时 55.2 分（约 1 小时 55 分）"
assert old in q4["answerHtml"]
q4["answerHtml"] = q4["answerHtml"].replace(old, "即 1 小时 55 分 12 秒（约 1 小时 55 分）")
old2 = " 小时 55.2 分。</p>"
assert old2 in q4["steps"][1]["bodyHtml"]
q4["steps"][1]["bodyHtml"] = q4["steps"][1]["bodyHtml"].replace(old2, " 小时 55 分 12 秒。</p>")

q7 = by["U2-07"]
assert "陆地领土面积" in q7["stemHtml"]
q7["stemHtml"] = q7["stemHtml"].replace("陆地领土面积", "陆地面积")

q18 = by["U2-18"]
q18["stemHtml"] = (
    "<p>小明一至六年级的身高用折线统计图表示如下（图 A、图 B 都画了小明一至六年级的身高，"
    "两幅图都画了 8 格，图幅大小相同）：<br>(1) 六年中小明身高一共增长了多少厘米？"
    "<br>(2) 图 A 和图 B 中，折线看起来的“陡”的程度一样吗？为什么？"
    "<br>(3) 要反映小明身高的变化情况，哪幅图更合适？说说你的理由。</p>"
)
q18["stemImageAlt"] = "图A纵轴从0 cm开始、每格20 cm，图B纵轴从120 cm开始、每格5 cm，两幅折线图都画了小明一至六年级的身高125、129、135、140、150、157 cm"

with open(PATH, "w", encoding="utf-8", newline="\n") as f:
    json.dump(qs, f, ensure_ascii=False, indent=1)
print("U2 QA wording fixes applied")