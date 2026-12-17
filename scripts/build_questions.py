#!/usr/bin/env python3
"""Merge frozen source JSON into src/data/questions.json (267 entries)."""
import json, re, os, pathlib

BASE = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(r"C:\Users\65451\Desktop\Obsidian\Education\小学\上课\数学\六上\重构设计")

liushang = json.loads((SRC / "liushang77.json").read_text(encoding="utf-8"))
s13 = json.loads((SRC / "s1_13_177.json").read_text(encoding="utf-8"))

def extract_answer(sol: str) -> str:
    m = re.search(r"\*\*答[：:]\s*(.*?)\*\*", sol)
    if m:
        return m.group(1).strip()
    m = re.search(r"^\*\*(.*?)\*\*$", sol.splitlines()[0]) if sol else None
    return m.group(1) if m else ""

UNIT_RULES = [
    ("03", ["圆", "扇形", "涂色", "半圆", "直径", "半径", "周长", "阴影", "滚动", "弧长", "弧", "环形", "叶形", "弓形", "圆中", "外方内圆", "起跑线", "跑道", "牛栏", "披萨", "日晷", "铜钱", "太极", "窗花"]),
    ("05", ["方向", "位置", "数对", "路线", "观测", "雷达", "灯塔", "货船", "无人机", "搜救", "坐标", "航行", "台站", "医院", "公园", "广场", "偏"]),
    ("06", ["鸽巢", "抽屉", "花色", "保证", "至少", "方阵", "同色", "颜色", "月份", "生日", "摸出", "扑克", "张牌", "编号", "盒子", "袜子", "血型"]),
    ("02", ["工程", "合作", "效率", "修路", "加工", "师傅", "徒弟", "车间", "打字", "单独做", "单独完成", "队", "工期", "工作总量", "搬", "种树"]),
    ("07", ["负数", "数轴", "时差", "温度", "海拔", "正数", "相反"]),
    ("04", ["百分", "折", "利润", "利率", "达标率", "合格率", "成活率", "涨", "降", "成数", "税率", "成本", "售价", "原价", "便宜", "亏", "赚", "含糖", "浓度", "存款", "国债", "定价", "提价", "百分比", "转来", "男生占", "女生", "优秀率", "出勤率", "折扣"]),
]

def guess_unit(title: str) -> str:
    for u, kws in UNIT_RULES:
        if any(k in title for k in kws):
            return u
    return "01"

out = []

# 1) 六上 77 (full detailed)
for i, x in enumerate(liushang, 1):
    ans = extract_answer(x["solution"])
    out.append({
        "id": x["id"], "title": x["title"].rstrip("，,、；;：:（(—- "), "unit": x["unit"],
        "source": x["source"], "level": x["level"],
        "tags": [x["file"].replace(".md", "")],
        "answer": ans, "clue": x.get("clue", ""),
        "stem": x["stem"], "solution": x["solution"],
        "status": "published", "animModel": "", "variantOf": "",
        "order": i,
    })

# 2) 13 sets 177 (catalog + 3 flagship)
flagship = {
    "S07-16": {
        "title": "蓝牙耳机先卖 60% 再打折",
        "stem": "某商店购进一批蓝牙耳机，按期望获得 50% 的利润定价。卖出这批蓝牙耳机的 60% 后，为回笼资金，该商店将剩下的蓝牙耳机打折销售。全部卖完后，该商店实际获得的总利润是原期望利润的 70%。剩下的蓝牙耳机是按定价的百分之多少销售的？",
        "answer": "75%（七五折）",
        "clue": "设成本为 100、总件数为 100 份；先算前 60 件的利润，再看剩下 40 件要补多少利润。",
        "solution": "**设数**　设每件成本 100 元，一共 100 件。\n\n**定价与原期望**　按 50% 利润定价：售价 100×(1＋50%)＝150 元。原期望总利润：100×50＝5000 元。\n\n**实际总利润**　是原期望的 70%：5000×70%＝3500 元。\n\n**先卖的 60 件**　每件赚 150－100＝50 元，共赚 60×50＝3000 元。\n\n**剩下的 40 件**　还要赚 3500－3000＝500 元，平均每件赚 500÷40＝12.5 元。所以折后售价是 100＋12.5＝112.5 元。\n\n**折扣**　112.5÷150＝0.75，即按定价的 75%，也就是七五折。\n\n**答：75%（七五折）。**",
        "animModel": "pct-discount", "variantOf": "pct-sell-discount",
    },
    "S12-22": {
        "title": "商品先卖 70% 再打折",
        "stem": "一批商品，按照 50% 的利润率来定价，结果只卖出了 70% 的商品。为尽早卖掉剩下的商品，商店决定按定价打折出售，卖完后所获得的全部利润是原定利润的 82%。商店按定价打了多少折扣？",
        "answer": "八折（80%）",
        "clue": "和 7-16 同一个模型：先卖的那部分按原利润算，剩下的部分补足总利润。",
        "solution": "**设数**　设每件成本 100 元，一共 100 件。\n\n**定价与原定利润**　售价 100×(1＋50%)＝150 元；原定总利润 100×50＝5000 元。\n\n**实际利润**　5000×82%＝4100 元。\n\n**先卖的 70 件**　赚 70×50＝3500 元。\n\n**剩下的 30 件**　还要赚 4100－3500＝600 元，每件赚 600÷30＝20 元，折后售价 100＋20＝120 元。\n\n**折扣**　120÷150＝0.8，即八折。\n\n**答：打八折。**",
        "animModel": "pct-discount", "variantOf": "pct-sell-discount",
    },
    "S13-22": {
        "title": "衣服先卖一部分再打七折",
        "stem": "商店购进了一批衣服，每件衣服的进价为 50 元，以 60% 的利润率定价，卖出一部分后打七折促销，最终总利润为原定利润的 88%。请问这批衣服在卖出总量的百分之多少后开始打折？",
        "answer": "85%",
        "clue": "这回已知折扣反求卖出的比例；把总件数设为 100 件最省事。",
        "solution": "**设数**　每件进价 50 元，一共 100 件。\n\n**定价**　50×(1＋60%)＝80 元，每件原定利润 80－50＝30 元。\n\n**七折价**　80×70%＝56 元，每件利润 56－50＝6 元。\n\n**设未知数**　设打折前卖出 x 件，则打折后卖出 100－x 件。\n\n**列式**　30x＋6(100－x)＝30×100×88%。\n\n**解**　30x＋600－6x＝2640；24x＝2040；x＝85。\n\n**答：卖出总量的 85% 后开始打折。**",
        "animModel": "pct-discount", "variantOf": "pct-sell-discount",
    },
}

for i, x in enumerate(s13, 1):
    qid = x["id"]
    ov = flagship.get(qid)
    title = ov["title"] if ov else x["title"].rstrip("，,、；;：:（(—- ")
    out.append({
        "id": qid, "title": title, "unit": "04" if ov else guess_unit(title),
        "source": f"新收录第{x['set']:02d}套·第{x['q']}题", "level": x["level"],
        "tags": [], "answer": ov["answer"] if ov else "",
        "clue": ov["clue"] if ov else "",
        "stem": ov["stem"] if ov else "",
        "solution": ov["solution"] if ov else "",
        "status": "published" if ov else "catalog",
        "animModel": ov["animModel"] if ov else "",
        "variantOf": ov["variantOf"] if ov else "",
        "order": 1000 + i,
    })

# 3) new 3 sets 13 selected (catalog)
new13 = [
    ("S14-08", "14", "扫地机器人扫不到的墙角", "🔴", "扫地机器人在 4 m×2 m 房间，半径 20 cm；四周墙角扫不到的面积", "用 4 个“边长＝半径的小正方形减去四分之一圆”求四角盲区：(4－π)r²≈344 cm²。"),
    ("S14-10", "14", "扇子两面贴纸", "🔴", "扇形 120°、AB＝28 cm、BD＝18 cm，扇面两面都贴纸", "内半径 28－18＝10；一面 π/3(28²－10²)＝228π；两面×2＝456π。"),
    ("S14-21", "14", "圆内三个正方形", "🔴", "圆内三个涂色正方形甲、乙、丙边长 3、2、1 cm，求圆面积", "把三个正方形沿圆的对角线方向拼成 6×6 的大正方形，圆直径＝大正方形对角线。"),
    ("S15-04", "15", "高跟鞋与身材比例", "🟡", "下半身∶身高≈0.6，妈妈 163 cm、下半身 96 cm，穿多高高跟鞋", "设鞋跟 x：(96＋x)/(163＋x)＝0.6，解得 x＝4.5 cm。"),
    ("S15-06", "15", "游客人数增长率", "🟡", "去年 2.5 万、今年 3 万的统计表，求增长率并预测明年", "(3－2.5)÷2.5＝20%；3×(1＋20%)＝3.6 万。"),
    ("S15-11", "15", "轮胎油漆印迹求周长", "🔴", "前轮胎油漆印迹：416 cm 跨 2 个间隔，130 cm 为间隔空隙，求周长", "相邻印迹间距＝轮胎周长；416÷2＝208 cm。"),
    ("S15-14", "15", "三色球保证不同色", "🔴", "红、蓝、黄球各 30 个，保证摸出两个不同颜色，至少摸几个", "最坏情况先摸完一种颜色 30 个，再摸 1 个必不同色：30＋1＝31 个。"),
    ("S15-21", "15", "4×17 方格两列同色", "🔴", "4 行 17 列方格每格涂绿或黄，证明至少两列颜色完全相同", "每列有 2⁴＝16 种涂法，17 列＞16 种，抽屉原理必有两列相同。"),
    ("S16-02", "16", "分数程序框图", "🟢", "输入 5/7，判断是否小于 1/2，走分数乘除流程后输出", "5/7＞1/2，走“×2/5，再÷4/3”：5/7×2/5÷4/3＝3/14。"),
    ("S16-06", "16", "医疗费报销逆推", "🟡", "超过 1500 元部分报销 45%，共报销 3510 元，反推总费用", "1500＋3510÷45%＝1500＋7800＝9300 元。"),
    ("S16-10", "16", "海平面上升后的负数", "🔴", "2070 年海平面比现在高 50 cm，现陆地海拔 +30 cm，以新海平面为 0 记作多少", "新零点升高 50：30－50＝－20 cm。"),
    ("S16-13", "16", "一天的最大温差", "🟡", "气温 －1℃～5℃，判断最大温差是 4℃", "温差＝5－(－1)＝6℃，不是 4℃。"),
    ("S16-22", "16", "两块正方形并排的草地", "🟡", "大、小正方形边长 50 m、40 m 并排，求涂色草地面积", "½×90×50－¼π×50²＝2250－625π≈286.5 m²。"),
]
for i, (qid, s, title, level, summary, sol) in enumerate(new13, 1):
    out.append({
        "id": qid, "title": title, "unit": guess_unit(title),
        "source": f"新收录第{s}套·第{int(qid.split('-')[1])}题", "level": level,
        "tags": [], "answer": "", "clue": summary,
        "stem": "", "solution": sol,
        "status": "catalog", "animModel": "", "variantOf": "",
        "order": 2000 + i,
    })

assert len(out) == 267, len(out)
# unique ids
assert len({x["id"] for x in out}) == 267

# apply hand-polished overrides if present (e.g. unit01_overrides.json)
override_file = BASE / "src/data/unit01_overrides.json"
if override_file.exists():
    ov = json.loads(override_file.read_text(encoding="utf-8")).get("ids", {})
    by_id = {x["id"]: x for x in out}
    for qid, patch in ov.items():
        if qid in by_id:
            by_id[qid].update(patch)
    print("applied overrides:", len(ov))

(BASE / "src/data/questions.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
from collections import Counter
print("total", len(out), Counter(x["unit"] for x in out), Counter(x["status"] for x in out), Counter(x["level"] for x in out))