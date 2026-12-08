# Vibes — Curated shopping storefront

A responsive React + Vite storefront concept with product discovery, search, category filters, sorting, quick views, saved items, and a local shopping bag.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Product data and Amazon links

The initial catalog is a curated presentation layer. Product names are used to create Amazon search links so shoppers can verify the exact listing, current price, seller, specifications, and availability on Amazon.

**Live Amazon catalog data is not enabled by default.** As of December 2026, Amazon's Product Advertising API 5.0 has been deprecated in favor of the Creators API. Live catalog data requires an eligible Amazon Associates account, marketplace access, and server-side API credentials. Do not expose API secrets in browser code.

Official documentation: https://affiliate-program.amazon.com/creatorsapi/docs/

Product photography currently uses illustrative Unsplash imagery; it is not represented as Amazon product photography. Replace these with approved catalog image URLs when Creators API access is configured.

## Notes

- The shopping bag and saved list are front-end interaction demos and are not persisted or connected to checkout.
- Product prices are intentionally fetched/confirmed on Amazon rather than invented.
- Newsletter form is a UI demo and does not submit to a mailing-list provider.
- Amazon is an external destination; Vibes is not affiliated with or endorsed by Amazon.
