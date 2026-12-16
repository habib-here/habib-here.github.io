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
4. **A service:** add a file to `src/content/services/`. `proof` lists project file names.
5. **Videos:** put `<name>.mp4`, `<name>.vtt` and a `<name>.jpg` poster in `public/media/`, then name them under `videos` in the project file.

## Motion

GSAP and ScrollTrigger handle reveals and page transitions, Lenis handles smooth scrolling, and Vanta NET draws the home page background. All of it is off under `prefers-reduced-motion`. Vanta only loads on wider screens with enough memory and cores, and pauses when it's off screen.

## Deploying

Pages must be set to deploy from **GitHub Actions** (Settings, Pages, Source). Every push to `main` then builds and deploys.
