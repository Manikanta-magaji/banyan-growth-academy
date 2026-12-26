import { defineConfig } from 'astro/config';
import { questions } from './src/data/home';

const unanswered = questions.filter(({ answer }) => answer.startsWith('TODO')).length;
if (unanswered > 0) {
  console.warn(`\n[before launch] ${unanswered} parents' questions still say TODO. Answer them in src/data/home.ts.\n`);
}

// The deploy workflow fills these in from the repository's GitHub Pages settings.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
});
