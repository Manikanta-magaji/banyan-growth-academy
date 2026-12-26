import { getArticles, getTestimonials } from './content';

/** Prefixes a site path with the configured base path. */
export function link(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export async function getNavigation() {
  const items = [
    { label: 'Services', href: link('/#services') },
    { label: 'How it works', href: link('/#how-it-works') },
    { label: 'About', href: link('/#about') },
    { label: 'Questions', href: link('/#questions') },
  ];
  if ((await getArticles()).length > 0) items.push({ label: 'Articles', href: link('/articles/') });
  if ((await getTestimonials()).length > 0) {
    items.push({ label: 'Testimonials', href: link('/testimonials/') });
  }
  return items;
}
