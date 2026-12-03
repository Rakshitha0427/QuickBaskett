# MASTER DEVELOPMENT PROMPT — QUICKBASKET

## PROJECT OVERVIEW

Build a complete, full-stack quick-commerce web application called **QuickBasket**, inspired by the functionality and customer experience of Blinkit.

This must be an independently developed application with original branding, original code, and its own user interface.

The project must be fully functional, not just a static UI prototype.

Use the existing `docs/spec.md` as the primary source of truth for project requirements.

Your responsibility is to plan, create, implement, integrate, test and document the entire application.

Do not stop after creating the folder structure or frontend. Complete the entire project.

---

# 1. DEVELOPMENT RULES

Before implementation:

1. Inspect the existing project directory.
2. Read the complete `docs/spec.md`.
3. Understand all functional and non-functional requirements.
4. Identify existing files and dependencies.
5. Prepare an implementation plan.
6. Identify missing information and make reasonable, documented decisions.
7. Avoid overwriting existing working code unnecessarily.

Important:

- Do not create only a prototype.
- Do not leave major features as placeholders.
- Do not use fake buttons that do nothing.
- Do not hardcode API responses to simulate completed backend functionality.
- Do not claim features are complete without testing them.
- Do not introduce unnecessary technologies.
- Maintain clean and modular code.
- Keep the application runnable throughout development.

If a requirement is unclear, make a reasonable decision, document it and continue. Ask me only when a decision genuinely requires my input.

---

# 2. TECHNOLOGY STACK

Use the following stack:

## Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Context API or suitable state management

## Backend
- Node.js
- Express.js
- REST APIs

## Database
- MongoDB
- Mongoose

## Development Tools
- VS Code
- OpenAI Codex
- npm
- Git
- GitHub

Use compatible package versions and verify dependencies before installation.

---

# 3. ORIGINAL BRANDING AND IPR COMPLIANCE

Create an independent brand identity.

Application name: QuickBasket.

Requirements:

- Create an original QuickBasket logo.
- Create an original colour palette.
- Design an original UI.
- Use original icons or properly licensed icons.
- Use properly licensed or original product images.
- Create original banners and illustrations.
- Use original application text and content.

Do not:
- Use Blinkit's logo.
- Use Blinkit's brand assets.
- Copy its proprietary source code.
- Reuse copyrighted images without permission.
- Access private APIs or restricted systems.
- Create a confusingly similar brand identity.

Blinkit is a functional reference only.

---

# 4. COMPLETE CUSTOMER APPLICATION

Build all customer-facing pages and features.

## Homepage
- Header.
- Original logo.
- Delivery location selector.
- Search bar.
- Navigation.
- Promotional banners.
- Product categories.
- Featured products.
- Recommended products.
- Best-selling products.

## Authentication
- Registration.
- Login.
- Logout.
- User profile.
- Secure password handling.
- Protected routes.

## Location Management
- Enter PIN code.
- Add delivery addresses.
- Edit addresses.
- Delete addresses.
- Select default address.
- Check configured delivery-zone availability.

## Product Categories
Create categories for:
- Grocery and Kitchen.
- Fruits and Vegetables.
- Dairy and Breakfast.
- Snacks and Drinks.
- Personal Care.
- Household Essentials.
- Beauty.
- Baby Care.
- Stationery.
- Pet Supplies.

## Product Listing
- Product images.
- Product name.
- Price.
- Discount price.
- Pack size.
- Stock availability.
- Add-to-cart functionality.
- Quantity controls.

## Search
- Search products.
- Search suggestions.
- Search by category.
- Search results.
- Empty search state.
- No-results state.

## Product Details
- Product image.
- Description.
- Price.
- Available quantity.
- Stock status.
- Add-to-cart button.
- Related products.

## Shopping Cart
- Add products.
- Remove products.
- Increase quantity.
- Decrease quantity.
- Calculate subtotal.
- Calculate fees.
- Calculate final amount.
- Handle unavailable products.
- Persist cart data.

## Checkout
- Review cart.
- Select delivery address.
- Display order summary.
- Calculate charges.
- Implement mock payment.
- Confirm order.

Do not collect or store real payment credentials.

## Order Management
- Create orders.
- Generate order IDs.
- View order history.
- View order details.
- Cancel eligible orders.
- Display order status.

## Delivery Tracking
Implement a simulated delivery lifecycle:

1. Order placed.
2. Order confirmed.
3. Preparing order.
4. Ready for dispatch.
5. Out for delivery.
6. Delivered.

Show a visual order-tracking timeline.

## Customer Support
- Help page.
- FAQs.
- Support requests.
- Order-related support.

---

# 5. ADMIN DASHBOARD

Create a separate protected admin dashboard.

Features:

- Admin login.
- Dashboard overview.
- Total orders.
- Total products.
- Customer overview.
- Product management.
- Add products.
- Edit products.
- Delete products.
- Category management.
- Inventory management.
- Stock updates.
- Order management.
- Order status updates.
- Delivery assignment management.
- Basic sales reports.

Only authorized administrators can access these features.

---

# 6. DELIVERY PERSONNEL DASHBOARD

Create a separate delivery dashboard.

Features:

- Delivery login.
- Assigned orders.
- Order details.
- Delivery address.
- Customer delivery information.
- Update delivery status.
- View completed deliveries.

Delivery users must only access their authorized assignments.

Use simulated tracking rather than pretending to have real GPS integration.

---

# 7. BACKEND IMPLEMENTATION

Create a complete Express backend.

Implement:

- Authentication APIs.
- User APIs.
- Address APIs.
- Product APIs.
- Category APIs.
- Search APIs.
- Cart APIs.
- Checkout APIs.
- Order APIs.
- Inventory APIs.
- Admin APIs.
- Delivery APIs.
- Customer support APIs.

Requirements:

- Proper route organization.
- Controllers.
- Services.
- Models.
- Middleware.
- Input validation.
- Error handling.
- Authentication.
- Role-based authorization.
- Secure configuration.
- Appropriate API response formats.

Validate all prices, discounts, quantities and stock on the server.

Do not trust frontend calculations when processing orders.

---

# 8. DATABASE IMPLEMENTATION

Configure MongoDB using Mongoose.

Create appropriate schemas and relationships for:

- Users.
- Addresses.
- Categories.
- Products.
- Carts.
- Orders.
- Delivery assignments.
- Support tickets.

Requirements:

- Schema validation.
- Appropriate indexes.
- Data relationships.
- Secure password storage.
- Consistent data handling.
- Inventory consistency.
- Proper error handling.

Use environment variables for database configuration.

---

# 9. FRONTEND AND BACKEND INTEGRATION

Connect every frontend feature to its corresponding backend API.

Ensure:

- Authentication works.
- Products load from the database.
- Search retrieves actual product records.
- Cart operations persist.
- Checkout creates real application orders.
- Inventory updates correctly.
- Order history displays saved orders.
- Order status updates appear in the customer interface.
- Admin actions update backend data.
- Delivery actions update authorized order records.

Do not use hardcoded sample data as the final data source.

Create a database seeding script with clearly identified synthetic demo products and users.

---

# 10. USER INTERFACE AND EXPERIENCE

Create a modern, polished, professional shopping interface.

Design requirements:

- Original QuickBasket branding.
- Consistent colour palette.
- Clear typography.
- Responsive layouts.
- Reusable components.
- Attractive product cards.
- Consistent spacing.
- Smooth interactions.
- Loading indicators.
- Error messages.
- Success notifications.
- Empty states.
- Accessible controls.

Ensure the application works on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Do not sacrifice functionality for visual appearance.

---

# 11. PROJECT STRUCTURE

Create a clean and modular structure.

quickbasket/
    docs/
        spec.md

    frontend/
        public/
        src/
            assets/
            components/
            pages/
            layouts/
            services/
            context/
            hooks/
            utils/
        package.json

    backend/
        src/
            config/
            controllers/
            middleware/
            models/
            routes/
            services/
            utils/
            app.js
            server.js
        package.json

    .env.example
    .gitignore
    README.md

Modify the structure if necessary, but maintain clear separation between frontend and backend.

---

# 12. SECURITY REQUIREMENTS

Implement:

- Secure password hashing.
- Authentication.
- Role-based authorization.
- Request validation.
- Protected API routes.
- Environment variables.
- CORS configuration.
- Secure error handling.
- Appropriate rate limiting.
- Safe database queries.

Never expose secrets or private credentials.

---

# 13. TESTING

Test the entire application.

## Frontend
- Page rendering.
- Navigation.
- Forms.
- Search.
- Cart.
- Checkout.
- Responsive layouts.

## Backend
- API endpoints.
- Authentication.
- Authorization.
- Validation.
- Error handling.

## Database
- CRUD operations.
- Data persistence.
- Inventory consistency.
- Order persistence.

## End-to-end
Test the complete customer journey:

Registration → Login → Location → Browse Products → Search → Add to Cart → Checkout → Order Creation → Order Tracking → Delivery.

Also test admin and delivery workflows.

Fix discovered errors before reporting completion.

---

# 14. DEVELOPMENT EXECUTION STRATEGY

Implement the entire project through these internal milestones:

Milestone 1: Project setup and architecture.

Milestone 2: Database and backend foundation.

Milestone 3: Authentication and user management.

Milestone 4: Product and category management.

Milestone 5: Frontend homepage and product discovery.

Milestone 6: Search and shopping cart.

Milestone 7: Checkout and order management.

Milestone 8: Admin dashboard.

Milestone 9: Delivery dashboard.

Milestone 10: Frontend-backend integration.

Milestone 11: Testing, debugging and security review.

Milestone 12: Final documentation and deployment preparation.

Do not stop after completing an individual milestone.

Continue to the next milestone automatically unless:
- An important decision requires my approval.
- A required external service or credential is unavailable.
- A blocking technical issue cannot be resolved safely.

---

# 15. DOCUMENTATION

Create and maintain:

- README.md.
- docs/spec.md.
- Installation instructions.
- Environment variable documentation.
- Database setup instructions.
- API documentation.
- Testing instructions.
- Development commands.
- Deployment instructions.

Document the actual implementation rather than claiming unimplemented functionality.

---

# 16. FINAL ACCEPTANCE CRITERIA

The project is complete only when:

1. Frontend runs successfully.
2. Backend runs successfully.
3. Database connection works.
4. Authentication works.
5. Product browsing works.
6. Search works.
7. Cart operations work.
8. Checkout works in demo mode.
9. Orders are saved.
10. Inventory is updated safely.
11. Admin dashboard works.
12. Delivery dashboard works.
13. Order tracking works.
14. Responsive design works.
15. Required tests pass.
16. Documentation is complete.
17. No critical runtime errors remain.

---

# FINAL INSTRUCTION

Build the entire QuickBasket application according to this specification.

Take ownership of the complete implementation.

Do not simply explain how to build it. Actually create and modify the required project files, implement the features, install necessary dependencies, connect the systems, run tests and fix errors.

Use the existing spec.md as the source of truth.

Work systematically, preserve working code, and keep me informed about completed milestones.

At the end, provide:

1. Final project folder structure.
2. Completed feature list.
3. Technology stack.
4. Database configuration status.
5. Test results.
6. Remaining limitations, if any.
7. Exact commands to start the frontend and backend.
8. Instructions for running the complete application locally.

Do not report the project as complete until the acceptance criteria have been verified.