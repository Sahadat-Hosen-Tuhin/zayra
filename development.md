# Development Notes

## Frontend structure

The landing page is composed in layers:

- `frontend/src/App.tsx` mounts the selected page and stays intentionally small.
- `frontend/src/pages/LandingPage.tsx` arranges the existing `Header`, the page's
  sections, and the existing `Footer`.
- `frontend/src/pages/AboutUsPage.tsx` owns the public `/about-us` page, its
  brand/product overview, honest policy/contact status, and one-time scroll
  reveals. Its links are wired from the header and footer.
- `frontend/src/pages/FAQPage.tsx` owns the searchable `/faq` page, popular
  questions, topic navigation, single-open accessible accordions, and FAQPage
  JSON-LD. It reports unconfirmed store policies and contact channels instead
  of inventing details.
- `frontend/src/pages/ContactPage.tsx` owns the responsive `/contact` page and
  sends validated enquiries to the backend contact endpoint. Direct contact
  links and public contact details remain marked unpublished until verified.
- `frontend/src/pages/PrivacyPolicyPage.tsx` documents the current contact-form,
  admin-cookie, image-provider, database, and checkout behavior in a responsive
  privacy-policy page.
- `frontend/src/pages/HelpCenterPage.tsx`, `SupportTeamPage.tsx`, and
  `CommunityPage.tsx` provide the public help hub, support information, and
  community/style page. They link to confirmed FAQ/contact/storefront
  functionality without inventing team members or social channels.
- `frontend/src/pages/CompanyPage.tsx`, `LeadershipPage.tsx`, `PressPage.tsx`,
  and `CareersPage.tsx` provide company information, leadership status, press
  facts, and current hiring status without inventing legal details, people,
  media contacts, or job openings.
- `frontend/src/pages/BlogPage.tsx` and `BlogPostPage.tsx` provide the public
  `/blog` index and `/blog/:slug` article view. They read published posts from
  the backend and render article text as escaped paragraphs, not raw HTML.
- `frontend/src/components/admin/AdminBlogForm.tsx` and `AdminBlogList.tsx`
  provide authenticated draft/publish and edit workflows in the admin
  dashboard. Blog content is plain text; cover images are optional.
- `frontend/src/components/hero-section.tsx` owns only the landing-page hero.
- `frontend/src/components/category-section.tsx` owns the category cards below
  the hero.
- `frontend/src/components/product-section.tsx` displays up to six latest active
  products in a responsive card grid, using the public products API.
- `frontend/src/components/collection-banner.tsx` displays the plaid collection
  banner directly below the landing-page products, with separate desktop and
  mobile image assets and a centered promotional message and shop link.
- `frontend/src/components/featured-collections.tsx` owns the five-card featured
  collection mosaic after the plaid collection banner, including the tall center
  image.
- `frontend/src/components/SeoHead.tsx` manages browser metadata for public
  routes. `frontend/src/lib/seo.ts` resolves the canonical storefront origin.
- `frontend/src/pages/ProductPage.tsx` displays active product details at
  `/product/:slug`, including its image gallery, variant availability, pricing,
  and care information. The details column stays sticky beside the gallery on
  desktop, and `YouMayLikeSection.tsx` shows up to three other active products.
  Product links use the public products API.
- `frontend/src/pages/ProductsPage.tsx` owns the public `/products` storefront
  catalog. It provides search, audience-section and sale/new-arrival filters,
  sorting, loading/error/empty states, and responsive product cards. The catalog
  search bar shows live product suggestions after a short debounce; choosing a
  suggestion searches for that product name and updates the URL query state.
- `frontend/src/App.tsx` mounts `/products` alongside `/product/:slug`; both routes
  share the public product API and the existing Header/Footer shell.
- `frontend/src/components/hero-section.css` contains the hero layout and its
  scoped entrance keyframes. Use Tailwind for ordinary component styling; keep
  CSS files scoped to a component when keyframes or motion preferences need them.
- `frontend/src/components/Header.tsx` and `Footer.tsx` remain the owners of their
  respective shared site sections. The header uses a centered text wordmark,
  utility links, a retained search/category row, and a menu drawer that reuses
  the footer's navigation and social-link data from
  `frontend/src/lib/site-navigation.ts`. The category/navigation row includes a
  direct `Products` entry and links section/tag pages to `/products` URL query
  parameters. Footer menu entries for Men, Women, Children, and Popular use the
  same `/products` routing.

## Current hero implementation

The hero follows the supplied desktop reference: a text and review card beside a
rounded fashion image, with the headline, supporting copy, shop action, and review
count. The Shop Now action navigates to `/products`. It uses
`frontend/src/assets/hero-section-image.webp` as its image.

The section uses semantic HTML (`main`, `section`, headings, and a labelled image)
for a clear document structure. CSS Grid creates the two-column desktop layout;
the mobile breakpoint stacks the content and image. `minmax(0, 1fr)` allows both
columns to shrink without overflowing. The image is imported from `src/assets`
so Vite includes and fingerprints it in the frontend build.

The supplied WebP is a square portrait of a seated model, while the reference
shows a standing model in a plaid overshirt. The implementation uses the supplied
file rather than substituting a different image; the surrounding layout and crop
are responsive.

The hero displays `frontend/src/components/hero-sec-shimmer-ui.tsx` until its
image loads. Once loaded, the text panel and image enter with a subtle staggered
animation. The motion is CSS-based and disabled for users who prefer reduced
motion.

The category section uses the three supplied category WebP assets in portrait
cards with centered labels and item counts. Images are lazy-loaded. On first
entry into the viewport, the heading and cards animate once; scrolling away and
back does not replay the animation. Category shimmer-on-scroll was intentionally
removed to avoid the image → shimmer → image flash.

The product section loads up to six active products from the public API.
`frontend/src/components/product-sec-shimmer-ui.tsx` supplies the card-shaped
placeholder while that request is pending. When the section first enters the
viewport, its heading animates in; product cards stagger in once data is ready.
The reveal is not re-triggered by scrolling back.

The plaid collection banner uses
`frontend/src/components/collection-banner-shimmer-ui.tsx` while its responsive
desktop/mobile image loads. Once the image is loaded and the banner has entered
the viewport, the banner, image, and promotional copy animate in once.

The featured-collections section follows the plaid collection banner and uses
five supplied WebP images in a responsive mosaic. On desktop, two stacked cards
flank a portrait center card; smaller screens stack the cards and preserve the
center image's portrait crop. Each tile uses
`frontend/src/components/featured-collections-shimmer-ui.tsx` while its image
loads. The section heading animates on first entry; each card animates once when
it enters the viewport and its image is loaded. Scrolling back does not replay
these animations.

The landing page order is Hero → Category → Our Products → Collection Banner →
Featured Collections → Footer. Keep section-specific shimmer and animation
behavior inside the section component; do not add a page-wide loading overlay.

## SEO behavior and deployment

- `frontend/index.html` contains the default storefront title, description,
  favicon, and social metadata.
- `frontend/src/components/SeoHead.tsx` updates title, description, robots,
  canonical URL, Open Graph, and Twitter metadata for the active route. The
  landing page adds WebSite structured data; the product page adds Product/Offer
  JSON-LD from its loaded product data. Admin routes are marked `noindex`.
- `backend/src/routes/seo.routes.ts` serves `/sitemap.xml` with the homepage,
  `/about-us`, `/help-center`, `/support-team`, `/community`, `/contact`,
  `/faq`, `/privacy-policy`, `/blog`, published blog slugs, and active product
  slugs (including legacy `product-<id>` slugs) and image URLs. `/robots.txt`
  disallows admin/API paths and references the sitemap. Drafts are excluded.
- `backend/src/routes/public-blogs.routes.ts` exposes published blog posts only.
  `backend/src/routes/admin-blogs.routes.ts` protects admin list/create/update
  operations, validates the post fields and slug, and stores the optional cover
  image in Cloudinary's `zayra/blog` folder. Article content is plain text and
  is never interpreted as HTML.
- `backend/src/routes/contact.routes.ts` validates and rate-limits contact
  messages, rejects submissions with the honeypot field filled, and emails
  accepted messages using the configured SMTP service. The endpoint returns an
  explicit unavailable/error response rather than reporting false success when
  delivery is not configured or fails.
- The About page uses existing fashion assets and avoids inventing a founder
  story, team profiles, suppliers, delivery promises, return terms, payment
  methods, or contact/social URLs. Replace its transparent pending-details copy
  when verified brand information is available.
- The FAQ answers are based on storefront capabilities and currently published
  product details. Delivery, payment, returns, refunds, and official support
  channels remain marked as unpublished until verified information is provided.
- The privacy-policy page describes the current implementation rather than
  claiming compliance with a particular privacy law. Revisit its text when
  checkout, analytics, providers, or retention settings change.
- The Vite development server proxies `/sitemap.xml` and `/robots.txt` to the
  backend. For production, set backend `FRONTEND_URL` and frontend
  `VITE_SITE_URL` to the public storefront origin, then route the storefront's
  `/sitemap.xml` request to the backend. The frontend build emits `robots.txt`
  with the configured sitemap URL.
- The frontend is a client-rendered SPA. Product-specific metadata is applied
  after product data loads, so crawlers or social preview bots that do not run
  JavaScript may see only the generic metadata in `index.html`. SSR or
  prerendering is needed for universal product-page previews.

## Admin dashboard

- `frontend/src/pages/AdminLoginPage.tsx` handles the admin sign-in screen.
- `frontend/src/pages/AdminDashboardPage.tsx` owns the authenticated dashboard
  shell, greeting/avatar, responsive product-card grid, product edit navigation,
  blog management, and tab navigation.
- `frontend/src/components/admin/ProfileSetupModal.tsx` requests the admin name
  and profile image after the first login when either is missing.
- `frontend/src/components/admin/AdminProductForm.tsx` submits validated product
  details, size/color stock variants, and a product-image gallery as multipart
  form data for product creation and editing. Existing images are retained when
  an edit does not upload replacements. The form supports custom product types
  and sizes, sale metadata, status/featured flags, and optional size-chart and
  care details.
- `frontend/src/lib/admin-api.ts` centralizes the API base URL, cookie-enabled
  requests, and API error messages.
- Backend auth and product routes live in
  `backend/src/routes/admin-auth.routes.ts` and
  `backend/src/routes/admin-products.routes.ts`. Credentials are read from
  backend environment variables, and protected routes use the HTTP-only session
  cookie. Keep admin credentials and Cloudinary secrets out of frontend code.
- Blog documents are defined in `backend/src/models/blog.model.ts`; the
  public list and detail endpoints are `GET /api/blogs` and
  `GET /api/blogs/:slug`. Authenticated admin endpoints are
  `GET /api/admin/blogs`, `POST /api/admin/blogs`, and
  `PATCH /api/admin/blogs/:blogId`. Admin writes use multipart form data with a
  JSON `data` field and an optional `coverImage`. Drafts stay private;
  publishing sets `publishedAt`, and only published posts are returned publicly
  or added to the sitemap.
- `backend/src/models/product.model.ts` stores audience sections separately
  from product type, unique SKU/brand, price and sale fields, images, and
  size/color variants. Variant stock is tracked per size-color combination;
  the legacy `category`, `stock`, and primary `imageUrl` fields remain available
  for existing admin product-list data.
- `backend/src/routes/public-products.routes.ts` returns a limited projection of
  the newest active products and public details by slug to the storefront
  without exposing admin-only cost data, including up to three recommendations
  excluding the current product. New and edited products use a name-and-SKU
  slug; legacy products without one use a `product-<id>` fallback.
- The public `/api/products` catalog endpoint returns all active products and
  supports `q`, `section`, `type`, `tag`, and `sort` query parameters. Search
  matches product name, brand, or type without case sensitivity; section/type
  filters use exact stored values; `tag` supports `sale` and `new-arrival`.
  Sorting supports newest, oldest, ascending/descending price, and name order.
  `/api/products/latest` remains the landing-page endpoint and limits results to
  six newest active products.
- `backend/src/services/cloudinary-image.service.ts` uploads images server-side
  and requests Cloudinary's automatic delivery format and quality. MongoDB
  stores the admin profile and product metadata; the browser never receives
  Cloudinary API credentials.
- Configure `ADMIN_EMAIL`, `ADMIN_PASSWORD` (at least 12 characters),
  `JWT_SECRET` (at least 32 characters), `MONGODB_URI`, all three Cloudinary
  values, and `FRONTEND_URL` in `backend/.env`; see `backend/.env.example`.

## File ownership and change rules

1. Read the current file and its callers before editing. Treat uncommitted changes
   and user-reverted edits as authoritative; do not reapply changes that were
   undone.
2. Keep page composition in `pages/LandingPage.tsx`. Keep a hero implementation
   in its own `components/hero-section.tsx` component.
3. Do not rewrite or restyle `Header.tsx`, `Footer.tsx`, global CSS, or unrelated
   components while implementing a page section. Change those only when the user
   explicitly requests it or when a required integration cannot be done otherwise.
4. Keep `App.tsx` as the application entry/composition point; do not put a full
   landing page or section implementation directly in it.
5. Use Tailwind utility classes for all new or changed frontend styling,
   including layout, spacing, colors, typography, and responsive states. Use
   component-scoped CSS only for requirements Tailwind does not express cleanly,
   such as keyframe sequences; include reduced-motion behavior for animations.
6. Use assets already provided for the requested design. If an asset's subject
   differs from the reference, state the mismatch and do not silently replace it.
7. Preserve existing naming, formatting, dependencies, and visual conventions.
   Avoid adding abstractions or packages unless the task needs them.
8. Validate relevant frontend changes with `npm run build` and `npm run lint`
   from `frontend/`. For visual work, also check the target desktop size and a
   narrow mobile viewport. Scroll-triggered reveals should run once, not replay
   when the user scrolls away and back.
9. Keep admin UI styling in Tailwind utilities and admin API/authentication,
   MongoDB access, and Cloudinary uploads in their respective existing layers.
