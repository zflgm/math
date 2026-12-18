# 六年级 · 培优题库（数学 / 英语）

面向课堂投影与备课的六年级培优站点。首页按「学科 → 学段 → 单元 → 题目」组织；题目页按「题目 → 破题关键 → 思路图 → 分步动画 → 分步解答 / 规范解答 → 易错提醒 → 同型变式」呈现，按题型需要显示对应板块。

> 维护前请先阅读 [项目注意事项](./项目注意事项.md)，里面记录了题库、页面、动画和上线流程的经验与避坑要求。

## 当前状态

- **学科**：数学（已上线）、英语（筹备中）。
- **数学**：六年级上册已上线 —— 7 个单元、191 道题全部已精讲，其中 24 道题配分步动画；六年级下册、小升初筹备中。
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
  data/questions.json     191 道在册题目（唯一数据源）
  data/archive.json       88 条资料归档
  data/archive_content.json 归档题补录内容
  data/diagrams.ts        思路图数据
  content.config.ts       题库 schema（Zod）
  layouts/BaseLayout.astro
  components/             顶栏 / 页脚 / 题目卡 / 分步动画组件
  lib/render.ts           Markdown-lite + KaTeX 渲染
  pages/
    index.astro           首页（学科 tab + 学段、单元索引，不展示题量统计）
    g6a/index.astro       六上全部题目（按难度筛选）
    g6a/unit-[unit].astro 单元页
    g6a/q/[id].astro      题目详情页
    search.astro          站内搜索（纯前端索引）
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

- `npm run build` 生成 203 个静态页面
- `python scripts/audit_site.py` PASS（仅保留历史 5 条归档 WARN）
- 桌面 1440×900：首页一屏内看完、无横向溢出；学科 tab 切换正常
- 动画、搜索、打印抽查正常