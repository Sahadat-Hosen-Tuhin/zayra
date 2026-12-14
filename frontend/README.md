# Zayra Frontend

This directory contains the React, TypeScript, and Vite storefront for Zayra.

## Development

```powershell
npm install
npm run dev
```

The development server normally runs at `http://localhost:5173`. Configure the
backend API with `VITE_API_BASE_URL` and the public origin with `VITE_SITE_URL`.

## Public pages

- `/` — landing page
- `/products` — searchable, filterable storefront catalog
- `/product/:slug` — product details
- `/blog` and `/blog/:slug` — journal index and articles
- `/about-us`, `/contact`, `/faq`, and the public company/help pages
- `/admin/login` and `/admin/*` — admin authentication and dashboard

The `/products` search supports live product suggestions, while URL query
parameters retain active search, section, tag, and sorting choices.

## Commands

- `npm run dev` — start Vite with hot reload.
- `npm run build` — type-check and create the production build.
- `npm run lint` — run ESLint.
- `npm run preview` — preview the production build locally.
