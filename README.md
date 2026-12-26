# Banyan Growth Academy website

A static website built with [Astro](https://astro.build). It has a landing page, articles and testimonials.

## Before launch

- [ ] Answer the five parents' questions in `src/data/home.ts`. They say TODO on the page until you do.

Each build prints a reminder while any answer is missing.

## Run it on your computer

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Open the address it prints. Pages update as you save. Draft articles are visible here, marked "Draft", but never on the live site.

`npm run build` checks the code and builds the live site into `dist/`. `npm run preview` shows that build. You can also open `dist/index.html` directly in a browser.

The same commands are available through `make`: `make install`, `make dev`, `make build` and `make preview`. Run `make` to list them all.

## Change the text

| What | Where |
| --- | --- |
| Name, city, email, mobile number and WhatsApp message | `src/config.ts` |
| Landing page text and parents' questions | `src/data/home.ts` |
| Section headings | `src/pages/index.astro` |
| Colours and fonts | top of `src/styles/global.css` |

### Email, mobile and WhatsApp

The email and mobile number are in `src/config.ts`, split into pieces. Edit the pieces and keep the commas and quotes. Use digits only for the number, starting with the country code.

WhatsApp uses the mobile number. If it needs a different one, replace `mobileParts` in the `whatsappParts` line, for example with `['91', '00000', '00000']`.

These details are encoded in the built pages and shown only when a visitor clicks. This stops simple crawlers, not a determined one. Avoid typing them into articles, the parents' questions or this README, where they would be plain text.

If the academy's name or headline changes, `public/og.png` needs replacing too. It is the 1200 × 630 image shown when someone shares a link.

## Logo and icons

To change the logo, replace these files and keep the names:

- `src/assets/logo.webp`: the complete logo, in the footer
- `src/assets/logo-tree.webp`: the tree only, in the header beside the academy's name
- `public/favicon.png`: 96 × 96, the tree only, for browser tabs
- `public/apple-touch-icon.png`: 180 × 180, phone home screen
- `public/og.png`: 1200 × 630, link previews

Use transparent backgrounds for the first three, with no empty space around the artwork.

## Photos

**Founder:** the photo is `src/assets/photos/founder.png`. To change it, replace that file (`.jpg`, `.jpeg` and `.webp` also work, but keep only one). A portrait shape, 4:5, fits best.

**Photos section:** put the images in `src/assets/photos/`, then list them in `src/data/photos.ts`:

```ts
export const photos: Photo[] = [
  { file: 'session.jpg', alt: 'Two students writing in notebooks' },
];
```

`alt` describes the photo for people who cannot see it. The section is hidden while the list is empty. Get permission before publishing a photo of anyone, and a parent's permission for a child.

## Articles

Add a Markdown file to `src/content/articles/`. The file name becomes the address: `exam-stress.md` appears at `/articles/exam-stress/`.

```md
---
title: Your title
summary: One or two sentences for the list and search results.
date: 2026-01-31
draft: true
---

Write the article here.
```

Change `draft` to `false` to publish. The Articles link appears in the menu once one article is published.

## Testimonials

Copy `src/content/testimonials/template.md`, give the copy a new name, and fill it in. Use the person's own words.

Set `approved: true` only after they have agreed to publication. The landing page then shows the three newest, and the Testimonials link appears in the menu.

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push this folder to the `main` branch.

After that, every push to `main` updates the site.

The web address and base path come from your Pages settings, including a custom domain if you add one. To override them, add repository variables named `SITE_URL` (such as `https://example.com`) and `BASE_PATH` (such as `/academy`) under **Settings > Secrets and variables > Actions > Variables**.

To build for a particular address yourself:

```sh
SITE_URL=https://example.github.io BASE_PATH=/academy npm run build
```
# banyan-grawth-academy
