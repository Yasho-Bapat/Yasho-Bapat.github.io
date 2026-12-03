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

- **Photos:** drop an image in `src/assets/photos/` (e.g. `beach.jpg`) and use it anywhere:

  ```astro
  <Halftone name="beach" alt="What's in the photo" caption="Newspaper-style caption." />
  ```

  It's converted to a newsprint halftone at build time (`src/lib/halftone.ts`). Dot size, contrast and brightness are set in `HALFTONE`; crop or re-tune a single photo via `PHOTO_OPTIONS`.

  This repo is public, so anything in `src/assets/photos/` can be downloaded as-is. Blur other people's faces in the file itself before adding it.

- **Styling:** `src/styles/global.css` (colour tokens at the top).

Age, volume number (age in Roman numerals) and issue number (days since birth) are computed from the birthday in `profile.ts` and refreshed in the reader's browser, so they never go stale.

Pushing to `main` deploys automatically via `.github/workflows/deploy.yml`.
