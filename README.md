# habib-here.github.io

Source for Habib Ahmed's site, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Run it

```
npm ci
npm run dev      # local server
npm run check    # copy check: no em or en dashes, no stock phrases
npm run build    # static site in dist/
```

## Add things

1. **A project:** add a Markdown file to `src/content/projects/`. Copy an existing one for the front matter. It gets its own page at `/projects/<file-name>/` and shows up on the Projects page in its group (`kind`).
2. **A post:** add a Markdown file to `src/content/writing/`. It goes on the Writing page and in `rss.xml`.
3. **Client work:** add a file to `src/content/work/`.
4. **A service:** add a file to `src/content/services/`. It gets its own page at `/services/<file-name>/`. `proof` lists project file names and `work` lists client jobs. Leave `price` out and the page says it's priced after a look. Monthly care prices live in `CARE` in `src/data/site.ts`.
   Prices must match the Upwork catalog and vulnfox.com.
5. **Videos:** put `<name>.mp4`, `<name>.vtt` and a `<name>.jpg` poster in `public/media/`, then name them under `videos` in the project file.

## Enquiries

The contact page builds an email in the visitor's own mail app. Nothing is sent, stored or tracked. Every subject starts with `[site]`, so searching the mailbox for `[site]` counts the enquiries and shows what each one was about. A link such as `/contact/?about=networks-vpn` picks the topic.

## Motion

Lenis handles smooth scrolling, and a small Canvas 2D script (`src/scripts/hero-net.ts`) draws the home page network. Both are off under `prefers-reduced-motion`, and the network pauses when it's off screen. Project and service drawings are inline SVG built at build time, with no script except an overflow check.

After `npm run build`, run `npm run verify` to check links, anchors, headings, metadata, sitemap, RSS and favicons in `dist/`.

## Deploying

Pages must be set to deploy from **GitHub Actions** (Settings, Pages, Source). Every push to `main` then builds and deploys.
