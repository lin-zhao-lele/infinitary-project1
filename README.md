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
- `astro.config.mjs` 里的 `site` 是占位域名，上线前替换。
