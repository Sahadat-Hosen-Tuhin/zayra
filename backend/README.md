# Backend

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and configure MongoDB, Cloudinary, and the admin
   credentials. `ADMIN_PASSWORD` must contain at least 12 characters, and
   `JWT_SECRET` must contain at least 32 characters.
3. Start MongoDB locally or provide a hosted MongoDB connection string.
4. Set `FRONTEND_URL` to the frontend origin (default: `http://localhost:5173`).

## Commands

- `npm run dev` starts the API with watch mode.
- `npm run build` type-checks and compiles into `dist/`.
- `npm start` runs the compiled API.

The API health endpoint is `GET /api/health`.
`GET /api/products` lists active products for the public `/products` catalog.
It accepts `q` for case-insensitive name, brand, and type search, `section` and
`type` for exact filters, `tag` for `new-arrival` or `sale`, and `sort` with
`newest`, `oldest`, `price-low`, `price-high`, or `name` values.
The public storefront endpoint `GET /api/products/latest` returns up to six
recent active products and excludes admin-only cost data.
`GET /api/products/:slug` returns public details for one active product. New
and edited products receive a URL-safe slug based on their name and SKU; legacy
products without a slug can be reached with `product-<id>`.
`GET /api/products/:slug/recommended` returns up to three other active products
for the product detail page.
`GET /api/blogs` lists published blog posts and `GET /api/blogs/:slug` returns
one published post. Draft posts are never exposed by the public endpoints.
`GET /sitemap.xml` lists the storefront, the public `/company`, `/leadership`,
`/press`, `/careers`, `/about-us`, `/contact`, `/help-center`, `/support-team`,
`/community`, `/faq`, `/privacy-policy`, and `/blog` pages, published blog
articles, and active product pages, including image URLs.
`GET /robots.txt` disallows admin and API paths and points crawlers to the
sitemap. Both use `FRONTEND_URL` for the public storefront origin.
`POST /api/contact` sends validated storefront enquiries to the configured
support mailbox.

To enable message delivery, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`,
`SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, and `CONTACT_EMAIL` in the backend
environment. Without these values, the endpoint responds that email delivery
is unavailable and the frontend does not show a success message.

## Admin API

The admin signs in at the frontend's `/admin/login` page using `ADMIN_EMAIL` and
`ADMIN_PASSWORD`. The backend stores the session in an HTTP-only cookie and
protects profile and product endpoints; credentials and Cloudinary API secrets
must remain in the backend environment.

- `POST /api/admin/auth/login` — authenticate and create the session.
- `GET /api/admin/auth/me` — read the admin profile.
- `PATCH /api/admin/auth/profile` — save the admin display name.
- `POST /api/admin/auth/avatar` — upload the profile image (`image` form field).
- `POST /api/admin/auth/logout` — clear the session.
- `GET /api/admin/products` — list products (authenticated).
- `POST /api/admin/products` — create a product (authenticated; multipart form
  with a JSON `data` field, one to five `images` fields, and an optional
  `sizeChartImage` field).
- `PATCH /api/admin/products/:productId` — update an existing product. Existing
  gallery and size-chart images are retained unless replacement files are
  submitted.
- `GET /api/admin/blogs` — list all blog posts, including drafts.
- `POST /api/admin/blogs` — create a draft or published post (multipart form
  with a JSON `data` field and an optional `coverImage` field).
- `PATCH /api/admin/blogs/:blogId` — edit a post; existing cover images are
  retained unless a replacement is uploaded.

Profile and product images are uploaded by the API to Cloudinary. The original
upload is retained there; the returned delivery URL requests automatic format
and quality (`f_auto,q_auto`) and uses a role-appropriate crop/size. JPEG, PNG,
and WebP files are accepted up to 8 MB each. Product records include separate
audience sections and product type, SKU and brand, pricing and sale metadata,
size/color variants with per-variant stock, gallery images, and optional care
and size-chart details.
Blog posts store plain-text content, a unique URL slug, summary, publishing
status and timestamps in MongoDB. Optional covers are stored in Cloudinary under
`zayra/blog`. Public article pages render content as text, never raw HTML.
