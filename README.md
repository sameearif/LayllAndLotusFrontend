# Hoodies Store — Frontend

Next.js 16 storefront for the Hoodies Store. Handles product browsing, cart, guest and authenticated checkout, and order confirmation.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui |
| Icons | Lucide React |
| Payments | Stripe.js + React Stripe Elements |
| Phone input | libphonenumber-js |
| Package manager | pnpm |

---

## Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- The backend API running on port 4000 (see `HoodieStoreBackend`)

---

## Getting Started

### 1. Install dependencies

```bash
cd HoodieStoreFrontend
pnpm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
# URL of the backend API — used server-side by Next.js rewrites
NEXT_PUBLIC_API_URL=http://localhost:4000

# Stripe publishable key (starts with pk_test_ for development)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

All `/api/*` requests from the browser are transparently proxied to the backend via Next.js rewrites, so no CORS issues arise in any environment.

### 3. Run the development server

```bash
pnpm dev
```

The app is available at **http://localhost:3000**.

---

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server with hot reload |
| `pnpm build` | Create an optimised production build |
| `pnpm start` | Serve the production build (run `build` first) |
| `pnpm lint` | Run ESLint across the codebase |

---

## Project Structure

```
app/
  page.tsx                              Homepage
  layout.tsx                            Root layout — wraps all pages with providers
  globals.css                           CSS variables, brand utilities, base styles
  error.tsx                             Global error boundary (client component)
  not-found.tsx                         Custom 404 page

  auth/
    login/page.tsx                      Login form
    register/page.tsx                   Registration form

  cart/page.tsx                         Shopping cart
  checkout/page.tsx                     Guest details + Stripe payment form
  order-confirmation/[orderId]/         Order success page with full order details
  products/[slug]/page.tsx              Product detail page
  collections/[slug]/                   Collection listing with search + filters
  search/page.tsx                       Global search results
  technical-specs/page.tsx              Static brand / specs page

components/
  nav.tsx                               Sticky top navigation
  mobile-nav.tsx                        Fixed bottom bar (mobile only)
  hero.tsx                              Homepage hero section
  trending-carousel.tsx                 Horizontal scroll carousel
  limited-edition.tsx                   Homepage limited-edition callout
  footer.tsx                            Site footer
  product-card.tsx                      Card used in grids and carousels
  product-add-to-cart.tsx               Size selector + add-to-cart button (client)
  cart-content.tsx                      Full cart UI with quantity controls
  checkout-form.tsx                     Stripe Payment Element wrapper
  phone-input.tsx                       Country-code picker + phone number validation
  search-modal.tsx                      Fullscreen search overlay (Cmd+K)
  collections-dropdown.tsx              Nav collections dropdown

context/
  auth-context.tsx                      Auth state — user object, login, logout
  cart-context.tsx                      Cart state — items, add, remove, update

lib/
  api.ts                                Typed fetch client for all backend API calls
  data.ts                               Static product/collection data (dev seed mirror)
  utils.ts                              Tailwind class merging utility (cn)
```

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/products/[slug]` | Product detail page |
| `/collections/[slug]` | Collection listing (search, price filter, pagination) |
| `/search?q=...` | Search results |
| `/cart` | Shopping cart |
| `/checkout` | Guest details then Stripe payment |
| `/order-confirmation/[orderId]` | Post-payment order confirmation |
| `/auth/login` | Login |
| `/auth/register` | Register |
| `/technical-specs` | Static info page |

---

## Key Features

- **Reverse proxy** — Next.js rewrites transparently proxy all `/api/*` calls to the backend server-side; the browser never makes a cross-origin request.
- **Auth** — JWT access token stored in `localStorage`; refresh token in an `HttpOnly` cookie. Any `401` from the API clears local state and dispatches an `auth-expired` event that the auth context listens for.
- **Cart** — Backed by the API (cookie-based session for guests, user account for logged-in users). Cart count is reflected in the nav in real time.
- **Checkout** — Guests enter their name, email, and an optional phone number (country-code dropdown with E.164 validation). Logged-in users skip straight to the Stripe payment step.
- **Payments** — Stripe Payment Element handles card input. Backend creates the PaymentIntent; frontend confirms it. Order status is updated via Stripe webhook.
- **Order confirmation** — Shows order number, customer details, all items, total, and a tentative delivery date range (5–10 business days).
- **Search** — Global Cmd+K modal routes to `/search`. Collection pages have debounced, URL-synced search and price-range filtering.

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Backend base URL — `http://localhost:4000` locally |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Yes | Stripe publishable key for the payment UI |

---

## Production Deployment

```bash
pnpm build
pnpm start
```

Set both environment variables on your hosting platform. Ensure `NEXT_PUBLIC_API_URL` points to your deployed backend and that the backend's `FRONTEND_URL` is set to your frontend's public URL (required for CORS and cookie handling).

For Vercel, add both variables in the project settings and deploy — no further configuration needed.
