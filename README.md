# zoran.pecic.dev

Personal portfolio. Nuxt 4, static generation, no runtime server. `motion-v` is the only UI dependency (the nav underline).

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Test

```bash
npm test           # builds the site, then checks it and the loading screen
```

## Build and deploy

```bash
npm run generate   # static site in dist/
```

Deployment is manual: run the "Manual Nuxt SSG Build and Deploy" workflow in GitHub Actions. It generates the site, gzips it and copies `dist/` to the VPS.

## Where things live

- `app/components/sections/` one component per page section, content inline in each
- `app/assets/css/main.css` font, tokens, buttons and base styles
- `app/loading/loading-screen.js` the loading screen: one of three at random, never the same twice in a row. Inlined into the HTML by `app/pages/index.vue`
- `app/components/LogoMark.vue` the logo; the same shapes are in `public/images/logo.svg` (favicon) and the loading screen
- `public/fonts/` Archivo, self-hosted (SIL Open Font License)
- `public/images/` portrait, favicon and project screenshots
