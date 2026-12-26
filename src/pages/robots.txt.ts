import type { APIContext } from 'astro';
import { link } from '../lib/links';

export const GET = ({ site }: APIContext) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(link('/sitemap.xml'), site)}\n`);
