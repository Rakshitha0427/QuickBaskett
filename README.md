# QuickBasket

QuickBasket is an original quick-commerce demo for neighbourhood groceries and everyday essentials. It includes a React customer storefront, Express REST API, MongoDB persistence, and protected admin and delivery views. Demo checkout does not collect payment credentials.

## Requirements

- Node.js 20 or newer and npm
- MongoDB 6+ running as a replica set (transactions are used to keep stock and orders consistent)

## Get started

1. Copy `.env.example` to `.env` and set a long, private `JWT_SECRET`. Change both demo staff passwords before using the app beyond a local demo.
2. Start MongoDB. A local single-node replica set can be used for development; initialize it once with `rs.initiate()` in `mongosh`.
3. Install packages and seed clearly synthetic example products and staff accounts:

   ```sh
   npm install
   npm run seed --workspace backend
   ```

4. Start API and web app together:

   ```sh
   npm run dev
   ```

   Or in separate terminals: `npm run dev:api` and `npm run dev:web`.
5. Open http://localhost:5173. The API health endpoint is http://localhost:4000/api/health.

On Windows PowerShell, use `npm.cmd` in those commands if the machine blocks the `npm.ps1` script (for example, `npm.cmd install` and `npm.cmd run dev`).

The seeder creates 30 synthetic products across 10 categories, plus these local-only accounts (override via `.env`):

- Admin: `admin@quickbasket.local` / `ChangeMe123!`
- Delivery: `delivery@quickbasket.local` / `ChangeMe123!`
- Customer: register in the app

## Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | API port | `4000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/quickbasket` |
| `JWT_SECRET` | Signing key for session tokens | Development fallback; replace it |
| `CLIENT_URL` | Allowed browser origin | `http://localhost:5173` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Seeded admin credentials | Local demo values |
| `DELIVERY_EMAIL`, `DELIVERY_PASSWORD` | Seeded delivery credentials | Local demo values |
| `DELIVERY_PINCODES` | Comma-separated six-digit delivery zones | A small Bengaluru demo list |
| `VITE_API_URL` | Browser API base URL | `http://localhost:4000/api` |

## Features

- Customer registration, login, logout, profile, saved addresses and default address selection. Address saves check configured PIN code delivery zones.
- Product and category browsing, text search, category filters, stock display, quantities and persistent server cart.
- Server-side stock and price reads at checkout, saved orders, cancellation with stock restoration, status timeline and order history.
- Demo cash-on-delivery and demo online payment selections. No card number or payment credential fields exist.
- Admin dashboard for sales and customer overview, product creation, editing and inventory updates, category management, delivery assignments, and order lifecycle updates.
- Delivery dashboard limited to assigned orders, with address details and delivery status updates. Admin API includes delivery partner assignment.
- FAQs and authenticated support request submission.
- Responsive layouts, loading/empty/error feedback, and original QuickBasket branding. Demo product art uses emoji illustrations.

## API

All routes are under `/api`; authenticated routes use `Authorization: Bearer <token>`. Full route list and request examples are in [docs/API.md](docs/API.md).

## Commands

```sh
npm run dev                    # API and web app
npm run dev:api                # API only
npm run dev:web                # web app only
npm run seed --workspace backend
npm run build                  # production frontend bundle
npm test                       # backend and frontend checks
```

The current automated checks are lightweight source and configuration checks plus a production frontend build. They do not replace an end-to-end run against a live MongoDB replica set.

## Project layout

```text
QuickBasket/
├── backend/src/          # Express API, Mongoose schemas, seeder
├── frontend/src/         # React app, API client, responsive styles
├── docs/                 # Requirements and REST API notes
├── .env.example
└── package.json          # npm workspace scripts
```

## Deployment notes and current limits

Set a strong secret, unique staff passwords, a production MongoDB replica set, exact `CLIENT_URL`, and `VITE_API_URL` before deployment. Serve both apps over HTTPS and keep secrets out of source control. The UI currently uses emoji product illustrations, a configured PIN check uses a demo allowlist without a geographic service, delivery tracking advances through staff updates without GPS, and payment is only simulated. Category editing is available through the protected API; the dashboard supports category creation and removal. These limits are intentional and visible in this documentation.

## Security notes

Passwords are hashed with bcrypt; JWTs expire after seven days. API routes use role checks, request validation, Helmet, CORS and auth rate limiting. The local fallback JWT secret is only for development and must be overridden. For public deployment, add HTTPS, persistent sessions with revocation, monitoring, stricter per-route limits, backups, and an independently reviewed security policy.
