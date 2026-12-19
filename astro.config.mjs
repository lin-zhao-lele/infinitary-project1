import { defineConfig } from 'astro/config';

// 部署域名未定（部署不在范围内）；site 仅用于生成 RSS 的绝对链接，上线前改成真实域名。
export default defineConfig({
  site: 'https://example.com',
  // 代码块在两套主题下都用同一块深色面，只用一套深色高亮配色；其对比度由 scripts/contrast.mjs 校验。
  markdown: { syntaxHighlight: 'shiki', shikiConfig: { theme: 'github-dark-default' } },
});
