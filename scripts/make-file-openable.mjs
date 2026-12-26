// Makes URLs in dist/ relative so its pages also work when opened straight from disk.
// Skipped when building for a real address, as the deploy workflow does.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

if (process.env.SITE_URL || process.env.BASE_PATH) process.exit(0);

const root = path.resolve('dist');
const files = await readdir(root, { recursive: true });

for (const file of files.filter((name) => /\.(html|css)$/.test(name))) {
  const filePath = path.join(root, file);
  const prefix = path.relative(path.dirname(filePath), root).split(path.sep).join('/') || '.';

  // "/articles/#top" becomes "./articles/index.html#top": there is no server to find the index page.
  const relative = (url) => {
    const [, pathname, suffix] = url.match(/^([^?#]*)(.*)$/);
    return `${prefix}${pathname.endsWith('/') ? `${pathname}index.html` : pathname}${suffix}`;
  };

  const content = await readFile(filePath, 'utf8');
  const adjusted = content
    .replace(/(\s(?:href|src)=")(\/(?!\/)[^"]*)/g, (_, start, url) => start + relative(url))
    .replace(
      /(\ssrcset=")([^"]*)/g,
      (_, start, set) =>
        start + set.replace(/(^|,\s*)(\/(?!\/)[^\s,]*)/g, (_, gap, url) => gap + relative(url)),
    )
    .replace(/(url\(["']?)(\/(?!\/)[^"')]*)/g, (_, start, url) => start + relative(url));

  if (adjusted !== content) await writeFile(filePath, adjusted);
}
