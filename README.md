# WholesaleHub — Frontend

React (Vite) frontend for the WholesaleHub API. Talks to your Spring Boot backend at `http://localhost:8080`.

## Setup

1. Make sure your **backend is running** first (`http://localhost:8080`) — the frontend calls it directly.
2. Install Node.js if you don't have it: https://nodejs.org (LTS version).
3. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
4. Open the URL it prints — usually `http://localhost:5173`.

## What's built so far

- **Signup / Login** — creates a real user via `/api/auth/signup` and `/api/auth/login`, stores the JWT in `localStorage`, attaches it to every API call automatically.
- **Browse** — public product catalog (`GET /api/products`), with search.
- **Product detail + inquiry form** — buyers can send an RFQ (`POST /api/inquiries`) directly from a product page.

## Not built yet (next passes)

- My Inquiries / My Orders pages (buyer)
- Seller dashboard: manage company, products, respond to inquiries with quotes, manage order status
- A `GET /api/products/{id}` endpoint would clean up the product detail page (it currently fetches the full list and filters client-side — fine for now, wasteful at scale)

## Design notes

Color and type tokens live in `tailwind.config.js`. The `.stamp` class (in `src/index.css`) is the signature "rubber stamp" badge used for status and verification — reused via the `<StampBadge>` component.
