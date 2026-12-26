import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../config';
import { getArticles } from '../lib/content';
import { link } from '../lib/links';

export async function GET(context: APIContext) {
  return rss({
    title: `${site.name} articles`,
    description: 'Articles for students and parents.',
    site: new URL(link('/'), context.site),
    items: (await getArticles()).map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: link(`/articles/${id}/`),
    })),
  });
}
