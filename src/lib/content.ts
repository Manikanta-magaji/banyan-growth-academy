import { getCollection } from 'astro:content';

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

/** Drafts are visible only while running `npm run dev`. */
export async function getArticles() {
  const articles = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return articles.sort(newestFirst);
}

export async function getTestimonials() {
  const testimonials = await getCollection('testimonials', ({ data }) => data.approved);
  return testimonials.sort(newestFirst);
}
