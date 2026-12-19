export const site = {
  title: '代码与模型',
  description: '分享 IT 与 AI 技术、工具和实践笔记。',
  author: '博主',
};

// 站内链接统一经此函数，才能带上 astro.config 的 base（项目站部署在子路径下）。
export const withBase = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;

export const nav = [
  { href: withBase('/posts/'), label: '文章' },
  { href: withBase('/tags/'), label: '标签' },
  { href: withBase('/search/'), label: '搜索' },
  { href: withBase('/tools/'), label: '工具' },
  { href: withBase('/about/'), label: '关于' },
];

export const tools = [
  { name: 'Claude Code', url: 'https://www.anthropic.com/claude-code', kind: 'AI 编码', note: '终端里的编码代理，读代码、改文件、跑测试，适合中大型改动。' },
  { name: 'Astro', url: 'https://astro.build', kind: '前端框架', note: '内容优先的静态站框架，默认零客户端 JavaScript，本站即用它构建。' },
  { name: 'Model Context Protocol', url: 'https://modelcontextprotocol.io', kind: '协议', note: '让模型以统一方式连接外部工具和数据源的开放协议。' },
  { name: 'ripgrep', url: 'https://github.com/BurntSushi/ripgrep', kind: '命令行', note: '速度很快的递归搜索，代码库检索的日常工具。' },
  { name: 'Ollama', url: 'https://ollama.com', kind: '本地模型', note: '在本机拉取并运行开源模型，离线实验和隐私场景都好用。' },
  { name: 'Mermaid', url: 'https://mermaid.js.org', kind: '文档', note: '用文本描述流程图和时序图，随 Markdown 一起版本化。' },
];
