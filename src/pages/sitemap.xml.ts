import type { APIContext } from 'astro';
import { getArticles, getTestimonials } from '../lib/content';
import { isoDate } from '../lib/dates';
import { link } from '../lib/links';

// Written by hand because @astrojs/sitemap would also list the empty collection pages.
export async function GET({ site }: APIContext) {
  const articles = await getArticles();
  const testimonials = await getTestimonials();

  const pages: { path: string; date?: Date }[] = [{ path: '/' }];
  if (articles.length > 0) {
    pages.push({ path: '/articles/' });
    pages.push(...articles.map(({ id, data }) => ({ path: `/articles/${id}/`, date: data.date })));
  }
  if (testimonials.length > 0) pages.push({ path: '/testimonials/' });

  const urls = pages.map(({ path, date }) => {
    const lastmod = date ? `<lastmod>${isoDate(date)}</lastmod>` : '';
    return `<url><loc>${new URL(link(path), site)}</loc>${lastmod}</url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
