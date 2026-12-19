# 代码与模型

分享 IT 与 AI 技术和工具的中文静态博客。Astro + Markdown 内容集合，界面遵循 oil-ui 的视觉规则。

```bash
npm install
npm run dev       # 本地预览
npm run build     # 生成 dist/
npm run contrast  # 校验两套主题的 WCAG AA 对比度
```

新文章：在 `src/content/posts/` 新增 `.md`，frontmatter 需要 `title`、`description`、`date`，可选 `tags`、`draft`。
`astro.config.mjs` 里的 `site` 是占位域名，上线前替换。
