# 六年级 · 培优题库（数学 / 英语）

面向课堂投影与备课的六年级培优站点。首页按「学科 → 学段 → 单元 → 题目」组织；题目页按「题目 → 破题关键（部分题带默认折叠的读题定位）→ 思路图 → 分步动画 → 分步解答 / 规范解答 → 易错提醒 → 同型变式」呈现，按题型需要显示对应板块。

> 维护前请先阅读 [项目注意事项](./项目注意事项.md)，里面记录了题库、页面、动画和上线流程的经验与避坑要求。

## 当前状态

- **学科**：数学（已上线）、英语（六年级上册第 1 单元已上线；六下、小升初筹备中）。
- **数学**：六年级上册已上线 —— 7 个单元、191 道题全部已精讲，其中 24 道题配分步动画；六年级下册、小升初筹备中。
- **英语**：六年级上册按教材六单元推进，**第 1 单元 Amazing places 已上线**（`/en/g6a/unit-01/`）；其余五单元在首页与学段页标为“筹备中”。Unit 1 **取消独立单元首页**，`/en/g6a/unit-01/` 直接是核心词汇页；顶部导航按主攻顺序排 **核心词汇 → 写作 → 作业 → 语法（选讲）→ 课文（选讲）**（旧 `/en/g6a/unit-01/words/` 保留一个无索引的静态跳转壳自动跳到新词汇页，`public/_redirects` 也保留同名 301 规则供支持的托管优先使用）。核心词汇（无外框单元标题 + 轻量 tab 导航；必默写 18 为主、认读 8 与课文地名 6 降权；扁平分隔线列表一行一个词，去掉页码小标签，三组分别标序号 1–18 / 1–8 / 1–6；中文释义与备注一行，例句另起浅竖线区块、英文例句与中文译文分两行；顶部“全部显示 / 遮中文 / 遮英文”三态 + 每行小按钮“中 / 英”单独遮挡，课堂听写双向可测，打印永远显示全部）、写作（直接复用 W1《我的旅行》完整讲义）、作业（新增轻量提醒页 `/en/g6a/unit-01/homework/`：本单元作业只有两张纸质试卷 + 写作，语法课文选讲不占作业）、语法（够用版：was/were、-ed 四类、12 个不规则动词、时间标志词、3 个问句，只用 Colin p8 五句评论做单篇示范，不搬长课件）、课文（本单元 8 篇教材原文全部整理：Let's talk 2 + Read and write 2 + Reading time 4，共 68 句，全部要求背诵；每句配折叠解析——逐句翻译 + 2~4 条带标签考点，支持单句 / 本篇 / 全页展开收起，另有整篇参考译文折叠）。不教音标，不设单独“易错提醒”板块，不做“短语与句型”“过关清单”独立页，套卷只作纸质作业，不在网站重复出题。
- **首页**：数学 / 英语 / 学习方法论 三个 tab；英语 tab 已从占位切换为学段与六单元索引（U1 可进，U2–U6 筹备中）；学习方法论目前收录「数学 · 大题与难题 · 四轮学习法」。
- **读题定位**：`src/data/read-guides.json` 为 72 道重点题（坑题、需整理思路的难题）提供六项结构化读题提示，在题目页「破题关键 · 读题定位」卡片中默认折叠展示；其余题保留原一句话破题关键。
- **家庭作业打印**：按难点专题把 191 道题拆成 17 套（每套 8～13 题），`/g6a/homework/` 为索引；每套一张作业单，只含题干与题图，可打印或另存为 PDF。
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
  data/en/unit01.ts       英语六上 Unit 1 页面内容（词表+例句、语法够用版与 Colin 示范、8 篇课文 68 句逐句解析）
  data/en/writing01.ts    W1 写作讲义自动转换出的 HTML（由 scripts/convert_obsidian_writing.py 生成）
  data/questions.json     191 道在册题目（唯一数据源）
  data/read-guides.json   72 道重点题的“读题定位”六项提示（独立文件，不被 build_questions.py 覆盖）
  data/homework.ts        17 套家庭作业专题卷（套名、归属单元、题序）
  data/archive.json       88 条资料归档
  data/archive_content.json 归档题补录内容
  data/diagrams.ts        思路图数据
  content.config.ts       题库 schema（Zod）
  layouts/BaseLayout.astro
  components/             顶栏 / 页脚 / 题目卡 / 分步动画组件
  components/EnUnitShell.astro 英语单元页壳：无外框单元标题 + 轻量 tab 导航（主攻在前，语法/课文用“选讲”小字）+ 底部文字翻页
  styles/en.css           英语单元页 / 模块页专用样式
  lib/render.ts           Markdown-lite + KaTeX 渲染
  pages/
    index.astro           首页（学科 tab + 学段、单元索引，不展示题量统计）
    g6a/index.astro       六上全部题目（按难度筛选，含“作业打印”入口）
    g6a/unit-[unit].astro 单元页
    g6a/homework/index.astro 作业打印索引（17 套，按单元分组）
    g6a/homework/[set].astro 单套作业单（A4 可打印，带打印/导出 PDF 按钮）
    g6a/q/[id].astro      题目详情页
    search.astro          站内搜索（纯前端索引）
    en/index.astro        英语学段索引（六上 / 六下 / 小升初）
    en/g6a/index.astro    英语六上六单元总览（已上线 / 筹备中）
    en/g6a/unit-01/index.astro     核心词汇（直接作为单元入口：主攻必默写，列表 + 双向遮挡）
    en/g6a/unit-01/writing.astro   写作（复用 W1 完整讲义）
    en/g6a/unit-01/homework.astro  作业提醒（本单元两张纸质试卷 + 写作，轻量提醒页）
    en/g6a/unit-01/grammar.astro   语法够用版（选讲：规则速览 + Colin 单篇示范）
    en/g6a/unit-01/passages.astro  课文（选讲：8 篇全背，68 句逐句折叠解析 + 整篇译文）
    en/g6a/unit-01/words.astro     旧词汇地址的静态跳转壳（noindex + meta refresh → index）
    archive/index.astro   资料归档（归档题目 + 旧站快照入口）
    sitemap.xml.ts        站点地图
public/
  legacy/                 旧站页面快照（/legacy/）
  images/questions/       题图
  CNAME / _headers / _redirects
scripts/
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

- `npm run build` 生成 229 个静态页面
- `python scripts/audit_site.py` PASS（253 个 HTML，仅保留历史 5 条归档 WARN）
- 桌面 1440×900：首页一屏内看完、无横向溢出；学科 tab 切换正常
- `src/data/homework.ts` 的 191 个题目 id 不重不漏；打印预览（A4）只留作业单，不含按钮、对照表与站点页头页脚，页脚印“第 X 页 / 共 Y 页”
- 重点题详情页「破题关键 · 读题定位」默认收起，点开后六项齐全、无答案泄露；普通题仍显示原一句话破题关键
- 英语 Unit 1：布局精简为无外框单元标题 + 浅 tab，内容区只保留一张白卡（无渐变顶栏、kicker、书页徽章、页面大标题导语、分组快捷胶囊与嵌套边框）；`/en/g6a/unit-01/` 直接是核心词汇页（无独立单元首页），导航顺序为核心词汇 → 写作 → 作业 → 语法（选讲）→ 课文（选讲）；桌面 1440×900 与手机 390 宽无横向溢出、手机端五块 tab 全部可见；词汇页 32 条初始全部显示，已去掉页码标签，必默写 / 认读 / 课文地名分别编号 1–18 / 1–8 / 1–6；右侧释义、例句英文、例句译文分层显示（不再挤在一行），“全部显示 / 遮中文 / 遮英文”三态正常，每行小按钮“中 / 英”可单独遮挡且再次点击恢复该行，混合状态可继续单独调整，打印时（即使屏幕处于遮挡状态）自动全部显示（4 页 A4）；作业提醒页为简洁三行清单（2 张纸质试卷 + 写作链接）手机与打印均为 1 页 A4；课文 8 篇共 68 句逐句解析（默认折叠；单句、本篇、全页展开/收起与“已展开 X / 68 句”计数正常）、8 处整篇译文折叠、写作 8 个易错折叠块正常；打印默认只展开译文与写作易错块（逐句解析不自动展开，课文页 5 页），先展开全部解析再打印可连解析一起印（12 页），打印后恢复收起；全页无音标
- 动画、搜索、打印抽查正常