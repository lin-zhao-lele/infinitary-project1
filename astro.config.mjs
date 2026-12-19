import { defineConfig } from 'astro/config';

// GitHub Pages 项目站：地址为 site + base。改仓库名或换成自定义域名时，两项要一起改。
export default defineConfig({
  site: 'https://lin-zhao-lele.github.io',
  base: '/infinitary-project1',
  // 代码块在两套主题下都用同一块深色面，只用一套深色高亮配色；其对比度由 scripts/contrast.mjs 校验。
  markdown: { syntaxHighlight: 'shiki', shikiConfig: { theme: 'github-dark-default' } },
});
