# 小学数学 · 培优（六年级上册）

面向课堂投影与备课的六年级上册数学培优站点。按“年级 → 学期 → 教材单元”组织，题目按“题目 → 圈条件 → 分步动画 → 规范解答 → 易错提醒 → 同型变式”六段呈现。

> 维护前请先阅读 [项目注意事项](./项目注意事项.md)，里面记录了题库、页面、动画和上线流程的经验与避坑要求。

## 技术栈

- Astro 6（静态输出，部署到 Cloudflare Pages）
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
  data/questions.json     229 道六上培优题库（当前题表，唯一数据源）
  data/archive.json       38 道资料归档（未进入当前题表的题目）
  data/units.ts           7 个单元元数据
  content.config.ts       题库 schema（Zod）
  layouts/BaseLayout.astro
  components/             Header / Footer / LevelBadge / QuestionCard / PercentDiscountPlayer
  lib/render.ts           Markdown-lite + KaTeX 渲染
  pages/
    index.astro           首页
    g6a/index.astro       六上全部题目（可按等级筛选）
    g6a/unit-[unit].astro 单元页
    g6a/q/[id].astro      题目详情页
    search.astro          站内搜索（纯前端索引）
    archive/index.astro   资料归档（归档题目 + 旧站快照入口）
    sitemap.xml.ts        站点地图
public/
  legacy/                 旧站页面快照（/legacy/）
  CNAME                   edu.654519996.xyz
  _headers / _redirects   Cloudflare Pages 配置
scripts/
  build_questions.py      从 Obsidian 数据源重建 questions.json
```

## 题库状态

- 当前题表 **229** 道：🔴 135 / 🟡 82 / 🟢 12；其中 01 单元 **24 道全部已精讲**，02 单元 **10 道全部已精讲**。
- **86 道已上线完整详解**；**143 道为目录卡**：已录入题号、标题、等级、来源与关键词；完整题干与详解待补录。目录卡在列表与详情页均明确标注“目录卡”，不会伪装成已上线内容。
- **资料归档 38 道**：同题重复 12 / 同型归档 14 / 计算·概念·综合 12，统一在 `/archive/` 公开展示，38 道均有完整题干与答案；旧站快照仍在 `/legacy/`。

## 数据更新

题库数据由 `scripts/build_questions.py` 从 Obsidian `重构设计/` 下的 `liushang77.json` 与 `s1_13_177.json` 合并生成：

```bash
python scripts/build_questions.py
npm run build
```

编辑 Obsidian 目录后重新运行脚本即可；新增已上线题目时，同步补充 `stem`、`clue`、`solution` 并将 `status` 改为 `published`。

## 部署

### GitHub Pages（当前生产链路）

`main` 分支推送后由 `.github/workflows/deploy.yml` 自动执行 `npm ci && npm run build`，把 `dist/` 发布到 GitHub Pages；`public/CNAME` 会随构建产物一起输出，自定义域名为 `edu.654519996.xyz`。

首次启用需在仓库 Settings → Pages 把 Source 设为 **GitHub Actions**。

### Cloudflare Pages（可选/镜像）

- 连接仓库：`zflgm/math`
- 生产分支：`main`
- 构建命令：`npm run build`
- 输出目录：`dist`
- 环境变量：`NODE_VERSION=22`

## 部署验证清单

- `npm run build` 生成 278 个静态页面
- 桌面 1440px / 移动 390px 无横向溢出
- 动画：6 步切换、100 格模型（已卖/剩下）、利润条、上一题/下一题/重置正常
- 搜索：题号、关键词、单元、等级组合筛选正常
- 打印：隐藏导航/侧栏/控制器，保留题干与解答