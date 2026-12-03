# QuickBasket REST API

Base URL: `http://localhost:4000/api`. JSON is used for request and response bodies. Authenticated requests send `Authorization: Bearer <token>`.

## Health and discovery

- `GET /health` — API and MongoDB state.
- `GET /categories` — categories.
- `GET /delivery-zones/:pincode` — whether a configured six-digit delivery PIN code is served.
- `GET /products?q=mango&category=fruits-vegetables` — active products with optional text search and category filter. `category` accepts a category name (case-insensitive) or slug; `categoryId=<Mongo ID>` is preferred for category-chip links. Filters can be combined and results keep the existing newest-first order.
- `GET /products/:id` — one active product.

## Accounts and addresses

- `POST /auth/register` — `{ "name":"Sam", "email":"sam@example.com", "password":"at-least-8" }`.
- `POST /auth/login` — `{ "email":"sam@example.com", "password":"at-least-8" }`.
- `GET /auth/me` — current account.
- `GET /addresses`, `POST /addresses`, `PUT /addresses/:id`, `DELETE /addresses/:id` — saved addresses. A new address uses `{ "label":"Home", "name":"Sam", "phone":"9876543210", "line1":"12 Garden Road", "area":"Indiranagar", "city":"Bengaluru", "pincode":"560038", "isDefault":true }`.

## Basket and orders

- `GET /cart` — current saved basket.
- `PUT /cart` — `{ "productId":"<Mongo ID>", "quantity":2 }`; quantity `0` removes an item. The API checks current stock.
- `POST /orders` — `{ "addressId":"<saved address ID>", "paymentMethod":"cod" }` or `demo`. Stock, totals, order creation and cart clearing run in a MongoDB transaction.
- `GET /orders` — customer history; admin sees all orders; delivery sees assigned orders.
- `GET /orders/:id` — order details, limited to owner, admin, or assigned delivery partner.
- `POST /orders/:id/cancel` — customer can cancel before preparation; stock is restored.
- `PATCH /orders/:id/status` — admin or assigned delivery role; `{ "status":"Preparing order" }`. Statuses: Order confirmed, Preparing order, Ready for dispatch, Out for delivery, Delivered.

## Staff and support

- `GET /admin/summary` — admin-only totals.
- `GET /admin/users` — admin-only customer and staff list.
- `GET /admin/delivery-partners` — admin-only delivery user list.
- `PATCH /admin/orders/:id/assignment` — admin-only `{ "deliveryUserId":"<delivery user ID>" }` (or `null` to unassign).
- `POST /admin/categories`, `PUT /admin/categories/:id`, `DELETE /admin/categories/:id` — admin-only category management. Deletion is blocked while active products still use the category.
- `POST /admin/products`, `PUT /admin/products/:id`, `DELETE /admin/products/:id` — admin-only product and inventory management. Delete deactivates a product.
- `POST /support` — authenticated ticket `{ "subject":"Order help", "message":"Please help with my delivery.", "orderId":"optional Mongo ID" }`.

Errors use `{ "error": "Readable explanation" }`. The API validates input, role access, prices and inventory on the server. Checkout never accepts a client-supplied price.
