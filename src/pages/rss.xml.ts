import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { textos } from '../textos';
export async function GET(ctx: APIContext) {
  return rss({
    title: 'Yan Gonçalves',
    description: 'Assuntos diversos de tecnologia, do código à carreira.',
    site: ctx.site!,
    items: (await textos()).map((t) => ({ title: t.data.titulo, description: t.data.resumo, pubDate: t.data.data, link: `/blog/${t.id}/` })),
  });
}
