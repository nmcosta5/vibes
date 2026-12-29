# Vibes Tech

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

A React + Vite tech storefront focused on PC hardware, gaming peripherals, storage, networking and desk accessories.

## Run locally

```bash
npm install
npm run dev
```

Production build: `npm run build`.

## Product data — API-free collection

The catalog is a dated static snapshot assembled from publicly viewable Amazon best-seller listing data indexed by ParseShelf on **8 December 2026**. Product titles, ASINs, observed prices, ratings and review counts are stored in `src/App.jsx`. Product cards link directly to Amazon detail pages using the collected ASINs.

Sources:
- [Amazon Best Sellers — Computer Accessories & Peripherals](https://parseshelf.com/best-sellers/pc/172456-computer-accessories-and-peripherals/)
- [Amazon Best Sellers — Computer Components](https://parseshelf.com/best-sellers/pc/193870011-computer-components/)

No Amazon API is used. The project does not bypass Amazon anti-bot controls or access restrictions. Prices, ratings and review counts are historical observations, **not live values**. Listings can change or become unavailable; shoppers should confirm the current offer, seller, specifications and stock on Amazon.

Where available, catalog cards use product image URLs surfaced by the public listing index. Hero and editorial imagery is illustrative.

## Features

- Tech-only catalog: Gaming, Accessories, Storage, Networking and PC Setup
- Search by product, brand, category and specifications
- Sort by price, rating and review count
- Product detail modal with listing snapshot and direct Amazon link
- Persistent shortlist and saved products using localStorage
- Responsive desktop, tablet and mobile layout

## Scope

Vibes is a product discovery front end. The shortlist is not a checkout cart and Vibes does not process payments. There is no live inventory sync, affiliate attribution or backend.
