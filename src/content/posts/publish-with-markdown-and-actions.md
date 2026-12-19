---
title: 用 Markdown 写文章，push 后自动发布
description: 这篇文章本身就是发布流程的验收样例：本地写 Markdown，推送到 GitHub，由 Actions 自动构建并上线。
date: 2026-12-19
tags: [博客, GitHub Actions]
category: 工具
---
这个博客的发布流程只有三步：在本地写一个 Markdown 文件，提交并推送到 GitHub，剩下的交给 GitHub Actions。

## 流程

1. 在 `src/content/posts/` 新建 `.md` 文件，写好 frontmatter 和正文。
2. 本地 `npm run build` 确认能通过构建。
3. `git push` 到 `main`，工作流自动构建并部署到 GitHub Pages。

## 为什么用这种方式

- 文章就是普通文本文件，可以用任何编辑器写，也有完整的 git 历史。
- 构建在干净的云端环境里进行，不依赖本机状态。
- 推送即发布，不需要手动上传文件。

你现在能读到这一篇，就说明整条流程已经跑通。
