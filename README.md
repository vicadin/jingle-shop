# Jingle Shop 🎄

Jingle Shop is a demo online store for Christmas gifts and decorations, built as a team project for Rolling Scopes School.

**[Live demo — Gift catalog](https://vicadin.github.io/jingle-shop/gifts.html)** · [Homepage](https://vicadin.github.io/jingle-shop/)

## Features

- Browse ornaments, candles, gift sets, and holiday décor. Search the catalog, filter by category or price, and sort the results.
- Add gifts to the cart, change quantities, and remove items. The cart is saved in the browser and restored when you reload the page.
- Review your order total, apply a promo code, and try the demo checkout.
- Explore the homepage and see the New Year countdown.

## Tech stack

TypeScript, Pug, CSS, Vite, Vituum, and Vitest. GitHub Actions runs the project checks and deploys the production build to GitHub Pages.

## Run locally

Use Node.js 22 with npm.

```bash
git clone https://github.com/vicadin/jingle-shop.git
cd jingle-shop
npm ci
npm run dev
```

Open `http://localhost:3000/` to view the homepage.

| Command             | Purpose                        |
| ------------------- | ------------------------------ |
| `npm run typecheck` | Check TypeScript types         |
| `npm run lint`      | Run ESLint                     |
| `npm run format`    | Check formatting with Prettier |
| `npm run build`     | Build the site into `dist/`    |

## Team

- **[vicadin](https://github.com/vicadin)** built the product catalog with search, filters, and sorting. They implemented the cart drawer and cart page, including quantity controls, promo codes, and order totals, and set up GitHub Pages deployment.
- **[evoly](https://github.com/evoly)** built the homepage, shared header and footer, mobile navigation, and New Year countdown. They integrated and styled the catalog and developed the featured gifts section in [PR #8](https://github.com/vicadin/jingle-shop/pull/8).
