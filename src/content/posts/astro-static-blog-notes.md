---
title: 用 Astro 搭一个零 JavaScript 的静态博客
description: 内容集合、Markdown 和 RSS：一个纯静态博客需要的最小组合。
date: 2026-12-04
tags: [Astro, 前端]
---
个人博客的需求很朴素：写 Markdown、生成静态页面、能订阅。Astro 的内容集合刚好覆盖这些。

## 内容集合

在 `src/content.config.ts` 里为文章声明字段类型，构建时就会校验 frontmatter，缺字段会直接报错，而不是等上线后才发现。

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({ title: z.string(), description: z.string(), date: z.coerce.date() }),
});

export const collections = { posts };
```

## 路由与目录

文章页用动态路由生成，标题列表由 `render()` 返回的 `headings` 提供，目录无需额外插件。

### 为什么不要客户端框架

页面内容固定，交互只有主题切换和复制按钮，几行原生脚本就够了。

## 页面产物对照

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `/` | 最新文章的三列卡片 |
| 文章详情 | `/posts/文件名/` | 正文加目录 |
| 订阅 | `/rss.xml` | 全部非草稿文章 |

## 小结

少即是多：没有运行时框架，页面加载快，也几乎没有需要维护的东西。
