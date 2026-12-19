import { getCollection, type CollectionEntry } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// 中文约 400 字/分钟，英文约 200 词/分钟；代码块不计入。
export function readingMinutes(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, '');
  const han = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(han / 400 + words / 200));
}

export const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);

const countBy = (keys: string[]) => {
  const m = new Map<string, number>();
  for (const k of keys) m.set(k, (m.get(k) ?? 0) + 1);
  return [...m].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
};
export const tagCounts = (posts: Post[]) => countBy(posts.flatMap((p) => p.data.tags));
export const categoryCounts = (posts: Post[]) => countBy(posts.flatMap((p) => (p.data.category ? [p.data.category] : [])));
export const tagHref = (t: string) => `${base}/tags/${encodeURIComponent(t)}/`;
export const categoryHref = (c: string) => `${base}/categories/${encodeURIComponent(c)}/`;
