# 六年级 · 培优题库（数学 / 英语）

面向课堂投影与备课的六年级培优站点。首页按「学科 → 学段 → 单元 → 题目」组织；题目页按「题目 → 破题关键（部分题带默认折叠的读题定位）→ 思路图 → 分步动画 → 分步解答 / 规范解答 → 易错提醒 → 同型变式」呈现，按题型需要显示对应板块。

> 维护前请先阅读 [项目注意事项](./项目注意事项.md)，里面记录了题库、页面、动画和上线流程的经验与避坑要求。

## 当前状态

- **学科**：数学（已上线）、英语（六年级上册第 1 单元已上线；六下、小升初筹备中）。
- **数学**：六年级上册已上线 —— 7 个单元、191 道题全部已精讲，其中 24 道题配分步动画；六年级下册、小升初筹备中。
- **英语**：六年级上册按教材六单元推进，**第 1 单元 Amazing places 已上线**（`/en/g6a/unit-01/`）；其余五单元在首页与学段页标为“筹备中”。Unit 1 拆成**单元首页 + 六个模块子页**：单元首页只放导语与六块入口；核心词汇（必默写 18 / 认读 8 + 课文地名 6）、短语与句型（6 组问答 + 8 条教材原句）、语法速览（was/were、四类拼写、12 个不规则动词、5 个句型）、必背篇目（Let's talk ① + Colin review，折叠译文）、写作抓手（W1 七句骨架）、过关清单（6 项可勾选）各自独立成页。不收录音标，不设单独“易错提醒”板块，套卷只作纸质作业，不在网站重复出题。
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
  data/en/unit01.ts       英语六上 Unit 1 页面内容（词表、问答、语法、必背、写作、清单）
  data/questions.json     191 道在册题目（唯一数据源）
  data/read-guides.json   72 道重点题的“读题定位”六项提示（独立文件，不被 build_questions.py 覆盖）
  data/homework.ts        17 套家庭作业专题卷（套名、归属单元、题序）
  data/archive.json       88 条资料归档
  data/archive_content.json 归档题补录内容
  data/diagrams.ts        思路图数据
  content.config.ts       题库 schema（Zod）
  layouts/BaseLayout.astro
  components/             顶栏 / 页脚 / 题目卡 / 分步动画组件
  components/EnUnitShell.astro 英语单元页壳：单元顶栏 + 七块导航 + 上一块/下一块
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
    en/g6a/unit-01/index.astro     英语 Unit 1 单元首页（只做导语 + 六块入口）
    en/g6a/unit-01/words.astro     核心词汇（独立页）
    en/g6a/unit-01/phrases.astro   短语与句型（独立页）
    en/g6a/unit-01/grammar.astro   语法速览（独立页）
    en/g6a/unit-01/passages.astro  必背篇目（独立页）
    en/g6a/unit-01/writing.astro   写作抓手（独立页）
    en/g6a/unit-01/checklist.astro 过关清单（独立页）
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

- `npm run build` 生成 230 个静态页面
- `python scripts/audit_site.py` PASS（254 个 HTML，仅保留历史 5 条归档 WARN）
- 桌面 1440×900：首页一屏内看完、无横向溢出；学科 tab 切换正常
- `src/data/homework.ts` 的 191 个题目 id 不重不漏；打印预览（A4）只留作业单，不含按钮、对照表与站点页头页脚，页脚印“第 X 页 / 共 Y 页”
- 重点题详情页「破题关键 · 读题定位」默认收起，点开后六项齐全、无答案泄露；普通题仍显示原一句话破题关键
- 英语 Unit 1：单元首页只做导语与六块入口（约 1.3 屏）；六个模块各自独立成页，每页只放一块内容；桌面 1440×900 与手机 390 宽无横向溢出、手机端七块 tab 换行后全部可见；折叠译文、打印按钮（打印时自动展开 details）、过关清单本地勾选正常；全页无音标
- 动画、搜索、打印抽查正常