# QB Hotness Rankings 2026

Rank all 32 projected 2026 NFL starting quarterbacks by dragging them into
order, then reveal how your Top 16 compares with The Seven's published Top 16
from The Ringer Fantasy Football Show.

**Live:** https://stormblesser4335.github.io/qbranker/

## Stack

React 19 + Vite, Tailwind CSS v4, and `@dnd-kit` for the sortable list. No
backend: rankings persist to `localStorage`.

## Data

`src/data/quarterbacks.js` holds the 32 projected starters. Team, colours and
depth-chart position come from ESPN's 2026 depth chart API, pulled 2026-08-04.
Headshots are ESPN CDN PNGs, uniformly cropped, keyed on ESPN athlete id.

`src/data/theSeven.js` holds The Seven's Top 16. The show revealed it four at a
time across four episodes and never published it in text, so entries are
transcribed from the audio. Any slot still set to `name: null` is rendered as
unconfirmed and excluded from the comparison; fill in the name and ESPN id and
the reveal screen picks it up with no other changes.

## Local development

```sh
npm install
npm run dev
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to GitHub Pages. `base` in `vite.config.js` must match the repo name.
