import { readFileSync } from 'node:fs';

// 从 global.css 读取令牌，按 WCAG 2.x 公式计算对比度。
const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const grab = (block) => Object.fromEntries([...block.matchAll(/--([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
const light = grab(css.match(/:root \{([^}]*)\}/)[1]);
const dark = { ...light, ...grab(css.match(/:root\[data-theme="dark"\] \{([^}]*)\}/)[1]) };
// 系统深色（无手动选择）的令牌单独写在媒体查询里，必须与手动深色一致。
const systemDark = { ...light, ...grab(css.match(/:root:not\(\[data-theme="light"\]\) \{([^}]*)\}/)[1]) };
let fail = 0;
for (const k of Object.keys(dark)) if (dark[k] !== systemDark[k]) { fail++; console.log(`MISMATCH --${k}: data-theme dark ${dark[k]} vs system dark ${systemDark[k]}`); }

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [前景, 背景, 最低比值]：正文与链接 4.5，按钮文字 4.5。
const pairs = [
  ['fg', 'bg', 4.5], ['fg', 'block', 4.5], ['fg', 'block-2', 4.5],
  ['fg-2', 'bg', 4.5], ['fg-2', 'block', 4.5], ['fg-2', 'block-2', 4.5],
  ['accent-ink', 'bg', 4.5], ['accent-ink', 'block', 4.5], ['accent-ink', 'block-2', 4.5],
  ['on-accent', 'accent', 4.5], ['code-fg', 'code-bg', 4.5],
];
// 代码块高亮配色（github-dark-default）：代码面在两套主题下相同。
const tokens = { keyword: '#FF7B72', string: '#A5D6FF', constant: '#79C0FF', function: '#D2A8FF', variable: '#FFA657', tag: '#7EE787', comment: '#8B949E' };
for (const [name, c] of Object.entries(tokens)) {
  const r = ratio(c, light['code-bg']);
  const ok = r >= 4.5; if (!ok) fail++;
  console.log(`code  ${name.padEnd(10)} on code-bg  ${r.toFixed(2).padStart(6)}  need 4.5  ${ok ? 'ok' : 'FAIL'}`);
}
for (const [name, t] of [['light', light], ['dark', dark], ['sysdk', systemDark]]) {
  for (const [f, b, min] of pairs) {
    const r = ratio(t[f], t[b]);
    const ok = r >= min; if (!ok) fail++;
    console.log(`${name.padEnd(5)} ${f.padEnd(10)} on ${b.padEnd(8)} ${r.toFixed(2).padStart(6)}  need ${min}  ${ok ? 'ok' : 'FAIL'}`);
  }
}
process.exit(fail ? 1 : 0);
