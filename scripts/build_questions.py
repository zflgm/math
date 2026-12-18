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
    ans = x.get("answer") or extract_answer(x["solution"])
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
for override_name in ("unit01_overrides.json", "unit02_overrides.json", "unit03_overrides.json", "unit04_overrides.json", "unit05_overrides.json", "unit06_overrides.json"):
    override_file = BASE / "src/data" / override_name
    if override_file.exists():
        raw_override = json.loads(override_file.read_text(encoding="utf-8"))
        by_id = {x["id"]: x for x in out}
        for item in raw_override.get("new", []):
            if item["id"] not in by_id:
                out.append(item)
                by_id[item["id"]] = item
        ov = raw_override.get("ids", {})
        for qid, patch in ov.items():
            if qid in by_id:
                by_id[qid].update(patch)
        print(f"applied {override_name}:", len(ov), "new:", len(raw_override.get("new", [])))

# 第 05 单元旧稿的配图原先只写了 Obsidian 本地图片名，网页上会露出 ![](文件名)。
# 这里改为 public 下的正式图片字段，并把题干里的本地图片占位符去掉。
UNIT05_IMAGE = {
    "6A-05-01": "/images/questions/u5-grid-robot.png",
    "6A-05-02": "/images/questions/u5-diagonal-grid.svg",
    "6A-05-04": "/images/questions/u5-route-map.png",
    "6A-05-05": "/images/questions/u5-venue-map.png",
    "6A-05-06": "/images/questions/u5-school-xiaoming.png",
}
for x in out:
    if x["id"] in UNIT05_IMAGE:
        x["stemImage"] = UNIT05_IMAGE[x["id"]]
        x["stem"] = re.sub(r"!\[[^\]]*\]\([^)]*\)\s*", "", x["stem"]).strip()

# ---- 第 01 单元逐题复盘后的分拣（2026-12-17） ----
# 26 道整理中题目按知识归属回到对应单元；01-11 也移去 04
MOVE_TO = {
    "6A-01-11": "04",
    "S07-13": "04", "S08-23": "04",
    "S11-11": "02",
    "S03-03": "03", "S03-04": "03", "S03-11": "03", "S03-17": "03",
    "S04-16": "03", "S04-18": "03", "S04-12": "03", "S04-19": "03",
    "S10-15": "03",
    "S07-07": "04", "S07-10": "04", "S07-14": "04", "S08-24": "04", "S08-19": "04",
    "S15-04": "04", "S15-06": "04", "S16-06": "04",
    "S01-17": "05", "S12-04": "05",
    "S16-13": "07",
}

# 第 04 单元定稿后，这两道题的题干/精讲由 unit04_overrides.json 统一提供。
MOVE_PATCH = {}

# 33 道不进入当前题表，移入资料归档数据库（页面 /archive/）
ARCHIVE_META = {
    # 同题重复（已精讲副本）
    "6A-01-14": ("duplicate", "同题重复", "与 01-04「故事书原价」同题，仅少问“现价”；01-04 题干更完整。", "6a-01-04"),
    "6A-01-15": ("duplicate", "同题重复", "与 01-05「美术组人数」同题，只改文字写法。", "6a-01-05"),
    "6A-01-16": ("duplicate", "同题重复", "与 01-06「列车速度」同题。", "6a-01-06"),
    "6A-01-17": ("duplicate", "同题重复", "与 01-07「电缆」同题。", "6a-01-07"),
    "6A-01-18": ("duplicate", "同题重复", "与 01-08「苹果」同题。", "6a-01-08"),
    "6A-01-19": ("duplicate", "同题重复", "与 01-09「男女生人数」同题。", "6a-01-09"),
    "6A-01-20": ("duplicate", "同题重复", "与 01-10「做衣服的布料」同题。", "6a-01-10"),
    "6A-01-21": ("duplicate", "同题重复", "与 01-11「公交与地铁」同题；01-11 已移去第 04 单元。", "6a-01-11"),
    # 第 02 单元同题重复（4 道）
    "6A-02-05": ("duplicate", "同题重复", "与第 02 单元「还剩 100 个零件」同题，仅个别措辞不同；保留 6A-02-01。", "6a-02-01"),
    "6A-02-06": ("duplicate", "同题重复", "与第 02 单元「机器提速」同题，仅个别措辞不同；保留 6A-02-02。", "6a-02-02"),
    "6A-02-07": ("duplicate", "同题重复", "与第 02 单元「工期缩短」同题，仅个别措辞不同；保留 6A-02-03。", "6a-02-03"),
    "6A-02-08": ("duplicate", "同题重复", "与第 02 单元「操场追及」同题；保留 6A-02-04。", "6a-02-04"),
    # 同型过多或过易
    "S01-05": ("same-model", "同型归档", "一步分数乘法（2.4×5/6、6/7×5/6），过于基础，不足以占培优题位。", ""),
    "S02-03": ("same-model", "同型归档", "一步“量÷率”，与 01-04 同型且更简单，已有 01-04 作代表。", ""),
    "S05-02": ("same-model", "同型归档", "连续取用/连续乘分率；正向连续已留 S01-12 作代表。", ""),
    "S05-19": ("same-model", "同型归档", "两个单位“1”连续关系；01-05、01-06 已占满 2 道代表位。", ""),
    "S06-03": ("same-model", "同型归档", "连续取剩余，与 S01-12 同型，留一道代表即可；原题横线后未印单位，按长度作答为 4/7 m（占原来的 2/7）。", ""),
    "S09-04": ("same-model", "同型归档", "分率 vs 具体量同型组；已留 S02-05（纯辨析）+ S05-20（综合应用）。", ""),
    "S11-12": ("same-model", "同型归档", "连续取剩余·正向具体量；与 S01-12 同型，留 S01-12 作代表。", ""),
    "S11-10": ("same-model", "同型归档", "连续两个分率正向连乘；01-05、01-06 已占该模型 2 道代表位。", ""),
    "S11-13": ("same-model", "同型归档", "一步分数乘法 + 相遇，较简单；行程分率已有 01-03。", ""),
    "S12-02": ("same-model", "同型归档", "基础填空辨析，难度不足；且混入 25% 百分数，归属较杂。", ""),
    "S13-03": ("same-model", "同型归档", "分率 vs 具体量同型组；已有 S02-05、S05-20 两道代表。", ""),
    "S13-19": ("same-model", "同型归档", "连续两个分率正向连乘；01-05、01-06 已占该模型 2 道代表位。", ""),
    # 第 02 单元同型归档（2 道）
    "S01-18": ("same-model", "同型归档", "连续求一个数的几分之几；第 01 单元 6A-01-05「美术组人数」已是同型代表，且第 01 单元已冻结，归档留存。", ""),
    "S06-04": ("same-model", "同型归档", "行程外衣、结构与 6A-02-01「还剩 100 个零件」相同：先求已完成的 7/8，再由剩余 1/8 对应 60 km 反推全程；同型留一道代表即可。", "6a-02-01"),
    # 计算 / 概念 / 综合，不属于当前单元主线
    "S01-04": ("calc-concept", "计算·概念·综合", "分数比较/等式性质，不是分数应用题；与 S11-04 同型，归档留存。", ""),
    "S01-16": ("calc-concept", "计算·概念·综合", "分数四则运算，非应用题，且较基础。", ""),
    "S01-21": ("calc-concept", "计算·概念·综合", "分数简算/奥数内容，非应用。", ""),
    "S02-01": ("calc-concept", "计算·概念·综合", "倒数概念题，非应用。", ""),
    "S02-06": ("calc-concept", "计算·概念·综合", "几何展开图 + 倒数概念，非分数应用；原题配正方体展开图，归档页未附原图。", ""),
    "S02-09": ("calc-concept", "计算·概念·综合", "运算律简算，非应用。", ""),
    "S02-19": ("calc-concept", "计算·概念·综合", "归一/间隔问题（楼层数−1），分数只是计算外壳。", ""),
    "S11-17": ("calc-concept", "计算·概念·综合", "分数除法计算/方程类，非应用题。", ""),
    "S11-04": ("calc-concept", "计算·概念·综合", "分数比较，非应用；与 S01-04 同型。", ""),
    "S11-14": ("calc-concept", "计算·概念·综合", "倒数与运算说理，非应用。", ""),
    "S11-09": ("calc-concept", "计算·概念·综合", "统计表读取 + 单位换算，非分数应用。", ""),
    "S16-02": ("calc-concept", "计算·概念·综合", "程序框图读数与分数计算，非应用；原卷照片未留存，题干按原题摘要还原，未与原卷逐字核对。", ""),
    # 第 03 单元同题重复（8 道）
    "6A-03-11": ("duplicate", "同题重复", "与 6A-03-02「半圆里藏等腰直角三角形」同题重复；保留题干更完整、已精讲的一道。", "6a-03-02"),
    "6A-03-12": ("duplicate", "同题重复", "与 6A-03-03「正方形里的叶形」同题重复；保留题干更完整、已精讲的一道。", "6a-03-03"),
    "6A-03-13": ("duplicate", "同题重复", "与 6A-03-04「圆中方」同题重复；保留题干更完整、已精讲的一道。", "6a-03-04"),
    "6A-03-14": ("duplicate", "同题重复", "与 6A-03-05「已知正方形求圆」同题重复；保留题干更完整、已精讲的一道。", "6a-03-05"),
    "6A-03-15": ("duplicate", "同题重复", "与 6A-03-07「两枚同样大的硬币」同题重复；保留题干更完整、已精讲的一道。", "6a-03-07"),
    "6A-03-16": ("duplicate", "同题重复", "与 6A-03-08「小圆绕大圆」同题重复；保留题干更完整、已精讲的一道。", "6a-03-08"),
    "6A-03-17": ("duplicate", "同题重复", "与 6A-03-09「花瓣门洞」同题重复；保留题干更完整、已精讲的一道。", "6a-03-09"),
    "6A-03-18": ("duplicate", "同题重复", "与 6A-03-10「阴影反推」同题重复；保留题干更完整、已精讲的一道。", "6a-03-10"),
    # 第 03 单元同型归档（4 道）
    "S03-15": ("same-model", "同型归档", "直接使用圆面积公式，过于基础；保留为归档记录，不占本单元题位。", ""),
    "S03-20": ("same-model", "同型归档", "四圆重叠的涂色题；参考答案册给 25.12 cm²，但图形重叠关系与算式存疑，核清前不放进题表。", ""),
    "S06-07": ("same-model", "同型归档", "圆内方、方内圆的说法判断，与 6A-03-04/05/06 的图形关系重复。", ""),
    "S13-23": ("same-model", "同型归档", "附加题：等腰直角三角形＋半圆中点，条件复杂，超出本单元主线；题干完整留档。", ""),
    # 第 03 单元跨单元 / 概念过易 / 无原卷（10 道）
    "S05-05": ("calc-concept", "计算·概念·综合", "圆锥展开图（立体图形），属六年级下册内容，跨单元归档。", ""),
    "S07-03": ("calc-concept", "计算·概念·综合", "百分数/数形结合，不属于圆主线。", ""),
    "S11-02": ("calc-concept", "计算·概念·综合", "分数意义辨析，不属于圆主线。", ""),
    "S10-06": ("calc-concept", "计算·概念·综合", "测未标圆心圆的直径的依据，概念过易。", ""),
    "S10-07": ("calc-concept", "计算·概念·综合", "轴对称图形辨析，概念过易，不是本单元核心。", ""),
    "S14-08": ("calc-concept", "计算·概念·综合", "无原卷，仅旧题库摘要；模型可取，待原卷补齐再定。", ""),
    "S14-10": ("calc-concept", "计算·概念·综合", "无原卷，仅旧题库摘要；与 S04-16 扇环同型。", ""),
    "S14-21": ("calc-concept", "计算·概念·综合", "无原卷，仅旧题库摘要；题意与图不明。", ""),
    "S15-11": ("calc-concept", "计算·概念·综合", "无原卷，仅旧题库摘要；条件表述需核实。", ""),
    "S16-22": ("calc-concept", "计算·概念·综合", "无原卷，仅旧题库摘要；题意不完整。", ""),
    # 全量逐句质检发现的旧稿同题重复（11 道，2026-12-18）
    # 第 04 单元：课后作业与讲义正文重复
    "6A-04-04": ("duplicate", "同题重复", "与 6A-04-01「下载进度」同题；旧条目 answer/clue 为空，已按精讲完整副本补齐后归档。", "6a-04-01"),
    "6A-04-05": ("duplicate", "同题重复", "与 6A-04-02「六个不合格」同题；旧条目 answer/clue 为空，已按精讲完整副本补齐后归档。", "6a-04-02"),
    "6A-04-06": ("duplicate", "同题重复", "与 6A-04-03「补条件」同题；旧条目缺选项和 answer/clue，已按完整副本补齐后归档。", "6a-04-03"),
    "6A-04-11": ("duplicate", "同题重复", "与 6A-04-07「哪个商场更省」同题；已按精讲完整副本补齐后归档。", "6a-04-07"),
    "6A-04-12": ("duplicate", "同题重复", "与 6A-04-08「国债还是存银行」同题；已按精讲完整副本补齐后归档。", "6a-04-08"),
    "6A-04-13": ("duplicate", "同题重复", "与 6A-04-09「洗衣机定价」同题；已按精讲完整副本补齐后归档。", "6a-04-09"),
    # 第 05 单元：课后作业与讲义正文重复，旧条目题干被截断
    "6A-05-07": ("duplicate", "同题重复", "与 6A-05-01「机器人送快递」同题；旧条目题干缺子问，已补全题干和配图后归档。", "6a-05-01"),
    "6A-05-08": ("duplicate", "同题重复", "与 6A-05-02「45° 是几格」同题；旧条目题干缺子问，已补全题干和配图后归档。", "6a-05-02"),
    "6A-05-09": ("duplicate", "同题重复", "与 6A-05-03「一艘渔船」同题；旧条目题干缺第（2）问，已补全题干后归档。", "6a-05-03"),
    "6A-05-10": ("duplicate", "同题重复", "与 6A-05-04「读路线图」同题；旧条目题干缺子问和配图，已补全题干后归档。", "6a-05-04"),
    "6A-05-11": ("duplicate", "同题重复", "与 6A-05-05「商场在谁的那边」同题；旧条目只剩比例尺，已补全题干和配图后归档。", "6a-05-05"),
    # 第 05 单元目录卡跨套重复（2 道，2026-12-18）
    "S06-05": ("duplicate", "同题重复", "与 S13-04「古民宅平面图」同一幅图、同一组数据，只换了场所名称；保留情境更完整的古民宅版。", "s13-04"),
    "S13-18": ("duplicate", "同题重复", "与 S06-17「无人机航线」同一航线图、同一组数据，仅把 3 km 写成 3000 m；保留 S06-17。", "s06-17"),
    # 第 06 单元：属百分数应用，且整数边界有歧义（2026-12-18）
    "S12-05": ("calc-concept", "计算·概念·综合", "树苗成活率 70%～80% 的百分数最值题，不是鸽巢主线；且严格按整数棵数，栽 999 棵时成活率不低于 70% 也必活至少 700 棵，与参考答案 1000 棵存在边界歧义，归档留存。", ""),
}

# 新归档的重复题按保留副本补齐完整题干、答案和配图。
ARCHIVE_COPY_FROM = {
    "6A-04-04": "6A-04-01", "6A-04-05": "6A-04-02", "6A-04-06": "6A-04-03",
    "6A-04-11": "6A-04-07", "6A-04-12": "6A-04-08", "6A-04-13": "6A-04-09",
    "6A-05-07": "6A-05-01", "6A-05-08": "6A-05-02", "6A-05-09": "6A-05-03",
    "6A-05-10": "6A-05-04", "6A-05-11": "6A-05-05",
    "S06-05": "S13-04", "S13-18": "S06-17",
}
BY_ID = {x["id"]: x for x in out}

archive_content_file = BASE / "src/data/archive_content.json"
archive_content = json.loads(archive_content_file.read_text(encoding="utf-8")) if archive_content_file.exists() else {}

active, archived = [], []
for x in out:
    qid = x["id"]
    if qid in ARCHIVE_META:
        cat, label, note, canonical = ARCHIVE_META[qid]
        item = {
            **x,
            "archiveCategory": cat,
            "archiveLabel": label,
            "archiveNote": note,
            "archiveCanonical": canonical,
            "archivedFrom": x.get("unit", "01"),
            "archivedOn": "2026-12-18" if qid in ("S06-05", "S13-18", "S12-05") else "2026-12-17",
        }
        if qid in ARCHIVE_COPY_FROM:
            src = BY_ID[ARCHIVE_COPY_FROM[qid]]
            for key in ("title", "stem", "stemImage", "answer", "clue"):
                if key in src:
                    item[key] = src[key]
        if qid in archive_content:
            item.update(archive_content[qid])
        archived.append(item)
    else:
        if qid in MOVE_TO:
            x["unit"] = MOVE_TO[qid]
        if qid in MOVE_PATCH:
            x.update(MOVE_PATCH[qid])
        active.append(x)

assert len(archived) == 74, len(archived)
assert len(active) == 205, len(active)
assert not (set(ARCHIVE_META) & set(MOVE_TO)), "同一题不能既归档又移动"

(BASE / "src/data/questions.json").write_text(json.dumps(active, ensure_ascii=False, indent=1), encoding="utf-8")
(BASE / "src/data/archive.json").write_text(json.dumps(archived, ensure_ascii=False, indent=1), encoding="utf-8")
from collections import Counter
print("active", len(active), Counter(x["unit"] for x in active), Counter(x["status"] for x in active), Counter(x["level"] for x in active))
assert sum(1 for x in active if x["status"] == "published") == 181
assert sum(1 for x in active if x["status"] == "catalog") == 24
assert sum(1 for x in active if x["unit"] == "04" and x["status"] == "published") == 37
assert sum(1 for x in active if x["unit"] == "05" and x["status"] == "published") == 24
assert sum(1 for x in active if x["unit"] == "06" and x["status"] == "published") == 24
print("archive", len(archived), Counter(x["archiveCategory"] for x in archived))