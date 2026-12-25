# 六年级 · 培优题库（数学 / 英语）

面向课堂投影与备课的六年级培优站点。首页按「学科 → 学段 → 单元 → 题目」组织；题目页按「题目 → 破题关键（部分题带默认折叠的读题定位）→ 思路图 → 分步动画 → 分步解答 / 规范解答 → 易错提醒 → 同型变式」呈现，按题型需要显示对应板块。

> [项目注意事项](./项目注意事项.md) 是全仓**唯一的开发手册**，维护前先读。**每次改动（页面、入口、样式、数据、脚本、动画、部署）收尾都必须同步更新该手册与本 README**；手册里的规范是经验基线，需求变了就直接改旧条目，不要留下两套矛盾口径。

## 当前状态

- **学科**：数学（已上线）、英语（六年级上册六个单元主线已上线；六下、小升初筹备中）。
- **数学**：六年级上册已上线 —— 7 个单元、207 道题全部已精讲，其中 36 道题配分步动画（第 3 单元「割补与面积转化」14 题 **14/14 全部配动画**：第 35 题按用户要求只保留图（4）、答案 35 cm²，其余 10 题新增割补/容斥/同加空白差不变/补长方形等真实图形运动动画，详见手册 3.8、3.9）。六年级下册基础课（寒假入门课）已上线：前三单元共 14 课，每课教案 + 交互动画，入口 `/g6b/basic/`；六下题库与网页精讲待后续按单元补充。小升初筹备中。
- **英语**：六年级上册按教材六单元全部上线（`/en/g6a/unit-01/`–`/en/g6a/unit-06/`），首页与学段页六个单元均可进入。六单元统一取消独立单元首页，入口直接是核心词汇页；U2–U6 顶部导航为主攻顺序 **核心词汇 → 写作 → 作业**，U1 另保留 **语法（选讲）→ 课文（选讲）**。各单元主线内容：核心词汇（无外框单元标题 + 轻量 tab；必默写为主、认读与课文专名/短语降权；扁平分隔线一行一个词，去掉页码小标签，每组分别从 1 开始编号；中文释义与备注一行，例句带浅竖线区块、英文例句与中文译文分两行；顶部“全部显示 / 遮中文 / 遮英文”三态 + 每行“中 / 英”单独遮挡，打印自动显示全部）、写作（直接复用 W1–W6 完整讲义）、作业（轻量清单：两张纸质试卷 + 写作链接，无引导语和脚注，语法课文不占作业）。U2–U6 每单元三组词数：U2 12/13/6（31 词，必默写含不规则动词过去式）、U3 13/7/6（26 词，必默写含 6 个带 * 的二级词）、U4 11/6/6（23 词）、U5 12/17/8（37 词，含太阳系天体）、U6 10/17/6（33 词）。U1 的旧 `/en/g6a/unit-01/words/` 保留无索引静态跳转壳（`public/_redirects` 也保留同名 301 规则）；U1 语法为够用版（was/were、-ed 四类、12 个不规则动词、时间标志词、3 个问句 + Colin p8 单篇示范），U1 课文 8 篇共 68 句逐句折叠解析。不教音标，不设单独“易错提醒”板块，不做“短语与句型”“过关清单”独立页，套卷只作纸质作业，不在网站重复出题。
- **首页与导航（2026-12-25 改版）**：数学 / 英语 / 学习方法论 三个 tab；学段卡只列单元行、**点第几单元直接进第几单元**，不再放学段底部大按钮。`/g6a/`、`/g6b/bank/` 退为按难度 / 按目录找题的工具页（折叠块带「进入单元 →」），从单元页底部进入；单元页顶部统一放「本单元作业打印」「本单元二级结论」入口；面包屑统一 `首页 / 第 X 单元`。学习方法论目前收录「数学 · 大题与难题 · 四轮学习法」。页面文案按手册 2.2.1 全站去旁白：只留标题、控件、必要标签与实质内容，不写用法段、操作引导、打印说明和站点介绍。按钮按手册 2.2.2 全站统一为两级体系：同一视觉组内全部同级，操作按钮统一蓝底白字（含三个打印按钮、播放器四个控制按钮），导航翻页组统一白底深描边，无透明无边框按钮。
- **读题定位**：`src/data/read-guides.json` 为 72 道重点题（坑题、需整理思路的难题）提供六项结构化读题提示，在题目页「破题关键 · 读题定位」卡片中默认折叠展示；其余题保留原一句话破题关键。
- **家庭作业打印**：按难点专题把 207 道题拆成 17 套（多数 8～13 题，第 03 套工程问题扩为 24 题）；每个单元有独立作业页 `/g6a/unit-XX/homework/`（从单元页顶部「本单元作业打印」进入），只列本单元作业卷；`/g6a/homework/` 为整册索引（按单元分组列出 17 套，供跨单元备课）。每套一张作业单，卷内按本单元 `order` 重排并直接使用课堂讲课序号（本单元第 N 题）；题目、参考答案与解析同页，可分别打印题目 / 答案与解析 / 题目+答案；题图在构建时内嵌为 data URI，打印前等待字体与图片就绪，避免网络不稳导致缺图。
- **二级结论速查**：28 条结论（C01–C28），按 6 个单元组组织，每条配 3～4 道例题（共 94 道：现题库 75、归档 3、自编变式 16），答案与思路默认折叠；每个单元有独立结论页 `/g6a/unit-XX/conclusions/`（从单元页顶部「本单元二级结论」进入），只渲染本单元结论与例题（01/02 共用「分数与工程」组）；整册页 `/g6a/conclusions/` 仍可跨单元筛选、搜索与打印，挂载题页底部有指向本单元结论页的轻量回链。视图组件在 `src/components/ConclusionsView.astro`。
- **资料归档**：88 条（同题重复 / 同型归档 / 计算·概念·综合），旧站快照在 `/legacy/`。
- 其他年级暂不收录。

## 技术栈

- Astro 6（静态输出，部署到 GitHub Pages）
- TypeScript + Content Collections（`file()` loader 读取 `src/data/questions.json`）
- KaTeX 渲染题干与解答中的 LaTeX 公式
- 原生 CSS + 原生 JS（无前端框架运行时）

## 本地开发

需要 Node.js 22（`>=22.0.0`）。

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
npm run preview  # 本地预览 dist/
```

## 目录结构

```
src/
  data/subjects.ts        学科 → 学段 → 单元总目录（首页、页脚由它生成）
  data/units.ts           数学六上 7 个单元元数据
  data/en/units.ts        英语六上 6 个单元元数据（标题、页码、大问题、已核对语法与写作对应）
  data/en/unitTypes.ts    英语单元内容类型（词汇组 / 写作）
  data/en/unit01.ts–unit06.ts 英语六上各单元词汇与页面内容（U1 另含语法、8 篇课文 68 句）
  data/en/unitPages.ts    单元 slug → 页面内容映射（供动态路由取用）
  data/en/writing01.ts–writing06.ts W1–W6 写作讲义自动转换出的 HTML（由 scripts/convert_obsidian_writing.py 生成）
  data/questions.json     207 道在册题目（唯一数据源）
  data/read-guides.json   72 道重点题的“读题定位”六项提示（独立文件，不被 build_questions.py 覆盖）
  data/homework.ts        17 套家庭作业专题卷（套名、归属单元、题序）
  data/conclusions.ts     28 条二级结论、6 个单元组与 94 道配套例题
  data/archive.json       88 条资料归档
  data/archive_content.json 归档题补录内容
  data/diagrams.ts        思路图数据
  content.config.ts       题库 schema（Zod）
  layouts/BaseLayout.astro
  components/             顶栏 / 页脚 / 题目卡 / 分步动画组件
  components/EnUnitShell.astro 英语单元页壳：无外框单元标题 + 轻量 tab 导航（U1 五块含语法/课文选讲，U2–U6 三块主线）+ 底部文字翻页
  components/en/         英语通用内容组件（EnVocabPage / EnWritingPage / EnHomeworkPage）
  styles/en.css           英语单元页 / 模块页专用样式
  lib/render.ts           Markdown-lite + KaTeX 渲染
  pages/
    index.astro           首页（学科 tab + 学段、单元索引，不展示题量统计）
    g6a/index.astro       六上按难度找题工具页（折叠块带「进入单元 →」）
    g6a/unit-[unit].astro 单元页
    g6a/unit-[unit]/homework.astro 单元专属作业打印页（只列本单元卷）
    g6a/unit-[unit]/conclusions.astro 单元专属二级结论页（只列本单元结论）
    components/ConclusionsView.astro 结论视图组件（传 unitId 则单元独立页，否则整册页）
    g6a/homework/index.astro 作业打印整册索引（17 套，按单元分组）
    g6a/conclusions/index.astro 二级结论整册页（28 条、94 道例题，可筛选/搜索/折叠）
    g6a/homework/[set].astro 单套作业单（A4 可打印，带打印/导出 PDF 按钮）
    g6a/q/[id].astro      题目详情页
    search.astro          站内搜索（纯前端索引）
    en/index.astro        英语学段索引（六上 / 六下 / 小升初）
    en/g6a/index.astro    英语六上六单元总览（六个单元均已上线）
    en/g6a/unit-01/       核心词汇入口 + writing / homework / grammar / passages + words 跳转壳
    en/g6a/[unit]/index.astro     核心词汇（U2–U6 动态路由，getStaticPaths 生成 unit-02–unit-06）
    en/g6a/[unit]/writing.astro   写作（U2–U6 动态路由）
    en/g6a/[unit]/homework.astro  作业提醒（U2–U6 动态路由）
    archive/index.astro   资料归档（归档题目 + 旧站快照入口）
    sitemap.xml.ts        站点地图
public/
  legacy/                 旧站页面快照（/legacy/）
  images/questions/       题图
  g6b/basic/              六下基础课静态页（总目录、3 个单元页、14 个动画、14 份教案 HTML，由构建脚本生成）
  CNAME / _headers / _redirects
scripts/
  build_g6b_basic.mjs     从 ../g6b-math 生成 public/g6b/basic/（改六下基础课后运行）
  build_questions.py      从单元 overrides 重建 questions.json / archive.json
  make_unit0*.py          各单元数据构建脚本
  make_archive_content.py 归档题补录生成
  audit_site.py           全站收口质检（断链、断图、计数、内部编号等）
```

## 数据更新

```bash
python scripts/make_unit0X.py      # 生成对应单元 overrides
python scripts/build_questions.py  # 合并为 src/data/questions.json
npm run build
python scripts/audit_site.py       # 必须 PASS（允许保留历史 5 条 WARN）
```

## 部署

`main` 分支推送后，GitHub Actions 自动执行 `npm ci && npm run build` 并把 `dist/` 发布到 GitHub Pages；自定义域名为 `edu.654519996.xyz`。

## 上线前检查

- `npm run build` 生成 407 个静态页面（另含 `public/g6b/basic/` 的 32 个静态页）
- `python scripts/audit_site.py` PASS（301 个 HTML，仅保留历史 5 条归档 WARN）
- 桌面 1440×900：首页一屏内看完、无横向溢出；学科 tab 切换正常；点单元行直达单元页，单元页工具条直达本单元独立作业页与结论页（不含别的单元内容）
- `src/data/homework.ts` 的 207 个题目 id 不重不漏；打印预览（A4）只留作业单，不含按钮、对照表与站点页头页脚，页脚印“第 X 页 / 共 Y 页”
- 重点题详情页「破题关键 · 读题定位」默认收起，点开后六项齐全、无答案泄露；普通题仍显示原一句话破题关键
- 英语六上：六单元主线全部上线。U1 五块 tab（核心词汇 → 写作 → 作业 → 语法选讲 → 课文选讲），桌面与手机无溢出；U2–U6 三块 tab（核心词汇 → 写作 → 作业），词汇每组独立编号、无 `.vw-page` 页码标签，三态遮挡与行内“中/英”按钮正常，遮英文保留中文与序号；写作正文与折叠块正常，作业 3 项且写作链接正确；页面无操作引导与脚注旁白，单元元数据与链接正确。U2–U6 词汇页打印 4 页 A4（U2 实测）、作业页 1 页 A4；U1 打印基线不变。首页英语 tab 与 `/en/g6a/` 六个单元全部可进入。
- 二级结论速查：28 卡 / 94 例题 / 6 组数量 9·8·4·4·2·1；28 个挂载题回链、75 条现题库链接有效；桌面与手机无溢出，答案与思路默认折叠，筛选、搜索、空状态正常；打印隐藏例题并保留结论主体（A4 14 页，卡片不跨页）。
- 动画、搜索、打印抽查正常