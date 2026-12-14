# Zayra

Zayra is a fashion e-commerce project with a React storefront and an Express API.
The storefront includes a landing page with hero, category, product, and
collection sections, public About/help/company/blog pages, a searchable
`/products` catalog, individual product pages, and an admin area for profiles,
products, and blog posts using MongoDB and Cloudinary.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, TypeScript, Mongoose
- **Data and media:** MongoDB and Cloudinary
- **Admin authentication:** Environment-configured credentials and an HTTP-only
  JWT session cookie

## Requirements

- Node.js 22.12 or newer
- npm
- A MongoDB instance (local or hosted)
- A Cloudinary account

## Getting Started

Install dependencies and configure the backend before starting either
development server.

### 1. Configure the backend

In PowerShell:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` and set the required values:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `ADMIN_EMAIL` | Email used to sign in to the admin area |
| `ADMIN_PASSWORD` | Admin password; use at least 12 characters |
| `JWT_SECRET` | A private random secret; use at least 32 characters |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

`PORT` defaults to `5000`, and `FRONTEND_URL` defaults to
`http://localhost:5173`. Set `FRONTEND_URL` to the origin serving the frontend
if you use a different port or host. Keep `.env` private and never put backend
credentials or Cloudinary secrets in frontend code.

### 2. Start the backend

From the `backend` directory:

```powershell
npm run dev
```

The API starts on port `5000` by default. Check that it is responding at
`http://localhost:5000/api/health`.

### 3. Start the frontend

Open a second terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).
Visit `/products` for the storefront catalog, `/about-us` to read about the brand,
`/faq` for storefront questions, `/contact` to send a message, or
`/privacy-policy` to review data practices.
The `/products` page supports URL-based section/tag filters, sorting, search,
and live product suggestions. Select a suggested product to search for that
product name and update the catalog results.
The Help Center, Support Team, and Community pages are available from the
header menu and footer. Company, Leadership, Press, and Careers pages are also
available from the footer.
Use the account icon on the right side of the header or visit `/admin/login`
to sign in.

The frontend API base URL defaults to `http://localhost:5000/api`. To change it,
set `VITE_API_BASE_URL` in a frontend environment file, for example:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
```

When changing the frontend origin, update the backend's `FRONTEND_URL` to match.

## SEO and production routing

The storefront has default metadata plus route-specific titles, descriptions,
canonical URLs, Open Graph/Twitter tags, and structured data for products and
FAQs and published blog articles. Admin routes are marked `noindex`. The
backend serves a live `/sitemap.xml` containing the homepage, Company,
Leadership, Press, Careers, About, Help Center, Support Team, Community,
Contact, FAQ, and Privacy Policy pages, the blog index and published articles,
plus active products.
`/robots.txt` disallows admin and API paths. Product sitemap entries include
their image URLs.

For production, set `FRONTEND_URL` in the backend environment and
`VITE_SITE_URL` in the frontend build environment to the public storefront
origin. Configure the web host or reverse proxy to send the storefront's
`/sitemap.xml` request to the backend; the frontend build generates
`robots.txt` with the configured sitemap URL. The Vite development server
proxies both SEO endpoints to the backend.

The storefront is a client-rendered SPA: product-specific metadata is applied
after the product loads in the browser. Crawlers and social preview bots that
do not execute JavaScript will see the generic metadata from `index.html`;
server rendering or prerendering would be needed for universal per-product
social previews.

## Production deployment

The current production services are:

| Service | Provider | URL |
| --- | --- | --- |
| Frontend | Vercel | `https://zayra-iota.vercel.app` |
| Backend API | Render | `https://zayra-nvrn.onrender.com` |

### Render backend settings

Use the following service settings:

| Setting | Value |
| --- | --- |
| Root Directory | `backend` |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

Configure these Render environment variables:

```dotenv
NODE_ENV=production
FRONTEND_URL=https://zayra-iota.vercel.app
MONGODB_URI=your-mongodb-atlas-uri
ADMIN_EMAIL=your-admin-email
ADMIN_PASSWORD=your-admin-password
JWT_SECRET=your-random-secret-at-least-32-characters
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

Do not commit the real values or the `backend/.env` file. Render provides
`PORT` automatically, so no `PORT` environment variable is required.

The deployed backend health endpoint is:

```text
https://zayra-nvrn.onrender.com/api/health
```

### Vercel frontend settings

Configure these Vercel environment variables for Production:

```dotenv
VITE_API_BASE_URL=https://zayra-nvrn.onrender.com/api
VITE_SITE_URL=https://zayra-iota.vercel.app
```

Redeploy the frontend after changing environment variables. Keep the origins
without a trailing `/` in `FRONTEND_URL`, `VITE_SITE_URL`, and
`VITE_API_BASE_URL`. The backend CORS configuration accepts requests only from
the exact origin configured in `FRONTEND_URL`.

## Admin Features

- Sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- Set the admin display name and profile image after the first sign-in.
- Create and edit products with a unique SKU, brand, audience sections, product type,
  description, product flags, regular and optional sale pricing, cost price,
  and active/draft status.
- Configure size types (alphabetical, numeric, kids' age, free size, or custom),
  colors, and stock/extra price for each size-color combination. Custom types
  and brands become available for later products.
- Upload up to five gallery images, choose the main image, optionally associate
  images with colors, and add size-chart images for stitched clothing.
- Add fabric, fit, care instructions, model height/size, kids' age range, and
  homepage featured status.
- Create or edit plain-text blog posts, save drafts, publish articles, and add
  optional cover images.
- Product and admin profile records are stored in MongoDB.
- Images are uploaded by the backend to Cloudinary under `zayra/admin`,
  `zayra/products`, or `zayra/blog`. Delivery URLs request automatic format and
  quality (`f_auto,q_auto`). JPEG, PNG, and WebP uploads are limited to 8 MB per
  image.

The backend exposes the following admin endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/admin/auth/login` | Sign in and create a session |
| `GET` | `/api/admin/auth/me` | Read the current admin profile |
| `PATCH` | `/api/admin/auth/profile` | Save the admin display name |
| `POST` | `/api/admin/auth/avatar` | Upload the profile image |
| `POST` | `/api/admin/auth/logout` | End the admin session |
| `GET` | `/api/admin/products` | List products (authenticated) |
| `POST` | `/api/admin/products` | Create a product (authenticated multipart upload) |
| `PATCH` | `/api/admin/products/:productId` | Update a product (authenticated multipart upload) |
| `GET` | `/api/admin/blogs` | List blog posts (authenticated) |
| `POST` | `/api/admin/blogs` | Create a blog post (authenticated multipart upload) |
| `PATCH` | `/api/admin/blogs/:blogId` | Update a blog post (authenticated multipart upload) |

Product creation sends a JSON `data` field, one to five `images` fields, and an
optional `sizeChartImage` field. The `data` object includes product details,
sections, tags, prices, size options, colors, and a stock entry for every
size-color combination.

Blog writes send a JSON `data` field with title, URL slug, excerpt, plain-text
content, and draft/published status, plus an optional `coverImage` file.
Published posts are available at `/blog/:slug`; only published articles are
returned by `GET /api/blogs` and included in the sitemap.

The public storefront endpoint `GET /api/products` lists active products and
supports `q`, `section`, `type`, `tag`, and `sort` query parameters. It powers
the `/products` catalog, including search and live suggestions. `tag` accepts
`new-arrival` or `sale`, while `sort` accepts `newest`, `oldest`, `price-low`,
`price-high`, or `name`.

`GET /api/products/latest` returns up to six recently added active products for
the landing-page product section. Selecting a product opens `/product/:slug`,
which loads its public details from `GET /api/products/:slug`. New and edited
products receive a URL-safe slug from their name and SKU; older products without
a slug remain available using a `product-<id>` fallback. The detail page also
loads up to three suggestions from `GET /api/products/:slug/recommended`.
Products saved as drafts are only visible in the admin area.

## Useful Commands

Run these commands from their respective package directories:

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run build` | Type-check and create a production build |
| `frontend` | `npm run lint` | Run ESLint |
| `frontend` | `npm run preview` | Preview the production build |
| `backend` | `npm run build` | Type-check and compile to `backend/dist` |
| `backend` | `npm start` | Run the compiled API |

## Project Structure

```text
backend/
  src/
    config/       Environment, database, and Cloudinary configuration
    middleware/   Admin authentication and image-upload handling
    models/       MongoDB models
    routes/       Health, admin auth, product API, and SEO routes
    services/     Cloudinary image upload service
frontend/
  src/
    components/   Shared, SEO, and page-section components
    pages/        Landing page and admin pages
    lib/          Admin API client
development.md   Development conventions and implementation notes
```

For component ownership, styling rules, and implementation notes, see
[development.md](./development.md). Backend-specific setup and endpoint details
are also documented in [backend/README.md](./backend/README.md).