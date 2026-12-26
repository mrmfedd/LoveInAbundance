# Love In Abundance, Inc. website

A plain static site with no dependencies.

- `pages/` holds the words of each page.
- `site.css` holds the look. `art.mjs` draws the heart and family.
- `build.mjs` adds the header and footer and writes `dist/`.

Run `node build.mjs`, then open `dist/`. Vercel runs the same command on each push.

Before launch, set `LAUNCHED = true` in `build.mjs`. Until then, search engines are asked not to list the site.

Student names and photos are shown because written permission was confirmed on December 26, 2026. Confirm it again for any student you add.
