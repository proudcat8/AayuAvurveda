# Aayu Avurveda — website

The static storefront and herb library behind **Aayu Avurveda**. No framework, no build step, no server — just HTML, CSS, JavaScript and a JSON catalogue.

## Pages

- `index.html` — storefront home, featured shelf and the three-part ritual
- `shop.html` — the full apothecary with category, search and sort
- `product.html?p=…` — product detail, ingredients, safety and related formulas
- `checkout.html` — customer details, live shipping, optional donation and direct UPI payment
- `learn.html` — herb library, daily rhythm and dosha quiz
- `policies.html` — shipping, returns, UPI, privacy and the wellness disclaimer
- `404.html` — friendly not-found page

The unlisted staff studio is intentionally absent from navigation, the sitemap and this document. It is marked `noindex` and protected by a local password gate; publishing is protected by a GitHub token that never enters this repository.

## The catalogue

`data/shop.json` is the single source of truth for products, prices, stock, shipping zones, UPI settings and donation presets. The homepage, shop, product pages, checkout and Android app all read it with `cache: "no-store"`, so publishing a change updates every surface within a minute.

Product images live in `assets/products/`. The QR generator in `assets/vendor/` is MIT licensed.

## Local preview

From this folder:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deploy

The site is deployed to **GitHub Pages** by the workflow in
[`.github/workflows/pages.yml`](../.github/workflows/pages.yml), which publishes the
contents of this `web/` folder on every push to `main`:

<https://proudcat8.github.io/AayuAvurveda/>

No build step is required. `.nojekyll` keeps every asset exactly where it is.
