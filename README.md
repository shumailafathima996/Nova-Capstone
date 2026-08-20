# Nova — Capstone E-Commerce Catalog

A modular, client-side product catalog built with vanilla HTML, CSS, and JavaScript (ES modules) — no framework, no build step. Live product data comes from the free [Fake Store API](https://fakestoreapi.com/).

**Capstone requirements covered:**

- **Modular architecture** — code is split by responsibility: `api.js` (network), `store.js` (cart state + persistence), `router.js` (navigation), `components/` (reusable UI), `pages/` (route views).
- **Client-side routing** — a small History API router (`router.js`) intercepts `[data-link]` clicks and swaps page content without a full reload. Routes: `/`, `/product/:id`, `/cart`.
- **Optimized assets** — no build tooling or bundler needed (plain ES modules load natively); images use `loading="lazy"` and `decoding="async"`; a single stylesheet; API responses are cached in memory to avoid duplicate requests.
- **Deployed live** — see deployment steps below. Includes `_redirects` (Netlify) and `vercel.json` (Vercel) so deep links like `/cart` or `/product/3` work on refresh, not just via in-app navigation.

## Features

- Product catalog with category filtering and live search (debounced)
- Product detail pages with quantity selector
- Persistent cart (localStorage) with a live badge count in the header
- Cart page with quantity adjustment, removal, and an order summary
- Loading and error states on every network call
- Fully responsive, keyboard-accessible

## Run it locally

No build step required — just serve the folder (ES modules require `http://`, not `file://`):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy it live

This is a static site, so deployment is just "upload the folder." Pick one:

### Netlify (drag-and-drop, easiest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the whole `ecom-capstone` folder onto the page
3. Netlify assigns a live URL immediately. The included `_redirects` file makes client-side routes work on refresh automatically.

### Vercel (CLI)
```bash
npm install -g vercel
cd ecom-capstone
vercel --prod
```
The included `vercel.json` handles the SPA rewrite.

### Render (static site)
1. Push this folder to a GitHub repo
2. In Render, create a new **Static Site**, connect the repo
3. Build command: (leave blank) · Publish directory: `.`
4. Under **Redirects/Rewrites**, add a rule: source `/*` → destination `/index.html`, type `Rewrite`

## Project structure

```
index.html              SPA shell (header, footer, #app mount point)
css/style.css            All styling
js/
  main.js                Entry point — wires router, pages, navbar
  router.js               History API router
  store.js                 Cart state + localStorage persistence
  api.js                    Fetch Store API calls, in-memory cache
  utils.js                  formatPrice, debounce, loading/error helpers
  components/
    navbar.js                Cart badge sync
    productCard.js            Product card DOM builder
  pages/
    home.js                   Catalog grid, filters, search
    product.js                 Product detail page
    cart.js                     Cart page
    notFound.js                  404 page
_redirects                Netlify SPA fallback
vercel.json              Vercel SPA fallback
```
