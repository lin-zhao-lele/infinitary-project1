# 代码与模型

分享 IT 与 AI 技术和工具的中文静态博客。Astro + Markdown 内容集合，界面遵循 oil-ui 的视觉规则。

```bash
npm install
npm run dev       # 本地预览
npm run build     # 生成 dist/
npm run contrast  # 校验两套主题的 WCAG AA 对比度
```

## 写作

在 `src/content/posts/` 新增 `.md` 文件即是一篇文章，文件名即网址（`/posts/文件名/`）。frontmatter：

```yaml
---
title: 标题            # 必填
description: 一句话摘要  # 必填
date: 2026-12-19       # 必填
tags: [MCP, AI 工具]   # 可选，每个标签自动生成 /tags/标签/ 页面
category: AI 工具      # 可选，一篇一个分类，自动生成 /categories/分类/ 页面
draft: true            # 可选，true 时不发布
---
```

- 主题：首次访问默认浅色，用页头按钮切换并记住选择，不跟随系统。
- 搜索：`npm run build` 会在构建后用 Pagefind 生成静态索引（`dist/pagefind/`），支持中文。开发服务器（`npm run dev`）没有索引，要试搜索请先 `npm run build` 再 `npm run preview`。
- 新增样式颜色后运行 `npm run contrast` 校验对比度。
- `astro.config.mjs` 里 `site`（`https://lin-zhao-lele.github.io`）与 `base`（`/infinitary-project1`）决定线上地址；站内链接都经 `src/data/site.ts` 的 `withBase()` 生成，新增链接请照此写，不要写以 `/` 开头的裸路径。Markdown 文章里无法调用该函数，文章之间互相链接请用相对路径（如 `../另一篇文件名/`）。

## 发布到 GitHub Pages

推送到 `main` 后，`.github/workflows/deploy.yml` 用 Node 22 执行 `npm ci`、`npm run build`，并把 `dist/` 部署到 GitHub Pages。只需做一次的准备：

1. 在 GitHub 创建**公开**仓库 `lin-zhao-lele/infinitary-project1`（免费账号的私有仓库不能用 Pages），并且保持为空：不要勾选 README、.gitignore、许可证，否则第 2 步推送会被拒。
2. 本地关联并推送：
   ```bash
   git remote add origin git@github.com:lin-zhao-lele/infinitary-project1.git
   git push -u origin main
   ```
3. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。
4. 在 **Actions** 页等 “Deploy to GitHub Pages” 变绿（也可手动 Run workflow）；之后访问 <https://lin-zhao-lele.github.io/infinitary-project1/>。

日常写作：在 `src/content/posts/` 新增或修改 Markdown，提交并 `git push`，几分钟内自动上线。若 Pages 源没选 GitHub Actions，部署任务会失败。仓库改名或换自定义域名时，同步修改 `astro.config.mjs` 的 `site` 和 `base`。
