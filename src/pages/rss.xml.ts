import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts } from '../data/content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const all = await posts();
  return rss({
    title: `${SITE.name} · Writing`,
    description: 'Notes from the lab on networking, Linux servers and failover.',
    site: context.site ?? SITE.url,
    items: all.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/writing/${p.id}/` })),
  });
}
