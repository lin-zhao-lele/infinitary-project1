import { defineConfig } from 'astro/config';

// 部署域名未定（部署不在范围内）；site 仅用于生成 RSS 的绝对链接，上线前改成真实域名。
export default defineConfig({
  site: 'https://example.com',
  // 纯文本代码块：配色由主题令牌控制，避免高亮配色在深浅主题下对比度不足。
  markdown: { syntaxHighlight: false },
});
