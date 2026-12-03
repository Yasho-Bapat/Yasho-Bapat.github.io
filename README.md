# The Daily Yasho

My portfolio, laid out like a newspaper. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Editing

- **Front page, careers, leisure, links:** `src/data/profile.ts`
- **Blog posts:** add a Markdown file to `src/content/blog/`:

  ```md
  ---
  title: "Headline"
  dek: "One-line summary shown under the headline."
  date: 2026-12-03
  status: published   # or `planned` to show a "Coming Soon" teaser with no page
  ---

  Your post here.
  ```

- **Styling:** `src/styles/global.css` (colour tokens at the top; dark mode is the "night edition").

Age, volume number (age in Roman numerals) and issue number (days since birth) are computed from the birthday in `profile.ts` and refreshed in the reader's browser, so they never go stale.

Pushing to `main` deploys automatically via `.github/workflows/deploy.yml`.
