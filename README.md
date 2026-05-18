# Finjan

<p align="center">
  <img src="./public/logo/LOGO.png" alt="Finjan logo" width="360" />
</p>

<p align="center">
  <strong>Smart Coffee Beans & Brewing Tools Platform</strong><br />
  A premium dark-luxury coffee marketplace built for the Egyptian market.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-0D0906?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-1E140D?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-B87333?style=for-the-badge&logo=firebase&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-CSS-7A8C74?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

<p align="center">
  <img src="./docs/screenshots/home.png" alt="Finjan home page screenshot" width="900" />
</p>

---

## Project Overview

Finjan is a full-stack web application for discovering, customizing, and purchasing premium coffee beans and brewing tools in Egypt. The platform combines a luxury coffee brand experience with practical customer and admin workflows:

- Product browsing with search, filters, sorting, and product details.
- Custom coffee blend creation with ratio validation.
- Brew calculator for coffee-to-water recommendations.
- Cart, checkout, fake payment, order creation, and delivery tracking.
- Loyalty points earning and redemption.
- Rule-based recommendations.
- Firebase Authentication with email/password and Google sign-in.
- Role-based customer/admin access.
- Admin dashboard for products, orders, users, payments, and loyalty activity.

The UI direction is dark espresso, copper, cream, and muted green: a premium coffee dashboard style rather than a generic e-commerce template.

---

## Brand Preview

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./public/logo/LOGO.png" alt="Finjan full logo" width="300" />
      <br />
      <strong>Full Logo</strong>
      <br />
      Used in the navbar, footer, authentication pages, and admin shell.
    </td>
    <td width="50%" align="center">
      <img src="./public/logo/ICON.png" alt="Finjan icon" width="130" />
      <br />
      <strong>Standalone Icon</strong>
      <br />
      Used for favicon-style marks, compact UI spaces, and brand accents.
    </td>
  </tr>
</table>

## Application Preview

All preview images below are real screenshots captured from the implemented Finjan application and stored in `docs/screenshots`.

<p align="center">
  <img src="./docs/screenshots/contact-sheet.png" alt="Finjan screenshots contact sheet" width="900" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/products.png" alt="Finjan products page screenshot" />
    </td>
    <td width="50%">
      <img src="./docs/screenshots/product-details.png" alt="Finjan product details screenshot" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Product Catalog</strong></td>
    <td align="center"><strong>Product Details</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/blend-builder.png" alt="Finjan blend builder screenshot" />
    </td>
    <td width="50%">
      <img src="./docs/screenshots/brew-calculator.png" alt="Finjan brew calculator screenshot" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Custom Blend Builder</strong></td>
    <td align="center"><strong>Brew Calculator</strong></td>
  </tr>
</table>

## Visual Direction

<table>
  <tr>
    <td>
      <img src="./docs/screenshots/home.png" alt="Finjan premium home page visual direction" />
    </td>
    <td>
      <img src="./docs/screenshots/cart.png" alt="Finjan dark premium cart visual direction" />
    </td>
    <td>
      <img src="./docs/screenshots/home-mobile.png" alt="Finjan responsive mobile visual direction" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Dark Espresso Brand</strong></td>
    <td align="center"><strong>Premium Commerce Flow</strong></td>
    <td align="center"><strong>Responsive Mobile UI</strong></td>
  </tr>
</table>

The product experience is built around:

- Espresso-black backgrounds.
- Copper and gold accents.
- Cream typography.
- Warm photography.
- Compact premium cards.
- Arabic/Egyptian brand touches while keeping the UI in English.

---

## Core Pages

| Route | Purpose |
| --- | --- |
| `/` | Premium home page with hero, featured coffee, brewing tools, loyalty, recommendations, and brand sections. |
| `/products` | Product catalog with search, filtering, sorting, and premium product cards. |
| `/products/[id]` | Product details with price, stock, metadata, quantity selector, add to cart, and related products. |
| `/blend-builder` | Custom blend builder with two-or-more bean selection and total ratio validation. |
| `/brew-calculator` | Brewing utility that calculates recommended water amount and brewing suggestions. |
| `/cart` | Cart management for normal products and custom blends. |
| `/checkout` | Protected checkout with delivery details, loyalty redemption, fake payment, and order creation. |
| `/orders` | Protected customer order history with fake delivery timeline. |
| `/profile` | Protected customer profile, address, preferences, and loyalty balance. |
| `/recommendations` | Rule-based recommendation page using profile preferences, orders, and product attributes. |
| `/login` | Email/password login, Google sign-in, password reset, and demo admin access. |
| `/register` | Email/password registration and Google registration. |
| `/admin` | Protected admin dashboard overview. |
| `/admin/products` | Product management with create, edit, delete, stock, and availability controls. |
| `/admin/orders` | Order management and order status updates. |
| `/admin/users` | User listing and role visibility. |
| `/admin/payments` | Payment records overview. |
| `/admin/loyalty` | Loyalty activity overview. |

---

## Feature Highlights

### Customer Experience

- Browse premium coffee beans and brewing tools priced in EGP.
- Search by name, origin, roast level, flavor profile, category, and tool type.
- Sort products by popularity, newest, and price.
- View product details including stock and coffee/tool metadata.
- Add products to cart.
- Build custom blends using multiple coffee beans.
- Validate that blend ratios total exactly 100%.
- Calculate blend price based on selected beans and ratios.
- Use brew calculator for brewing methods and ratios.
- Checkout with simulated payment.
- Redeem loyalty points.
- Earn loyalty points after successful purchases.
- Track delivery status through a clear order timeline.
- Reorder previous purchases from the orders area.

### Admin Experience

- View KPI cards for revenue, orders, active users, and low-stock products.
- Add, edit, and delete products.
- Manage product stock and availability.
- View all orders.
- Update order and delivery status.
- View users.
- View payment records.
- View loyalty transactions.
- Run seed action for demo data.

---

## Checkout & Payment Flow

The checkout flow is intentionally simulated for academic and demonstration purposes.

```mermaid
flowchart TD
  A[Customer adds products or blend to cart] --> B[Customer opens checkout]
  B --> C{Authenticated?}
  C -- No --> D[Redirect to login]
  C -- Yes --> E[Show checkout summary]
  E --> F[Optional loyalty redemption]
  F --> G[Fake payment processing]
  G --> H{Payment success?}
  H -- No --> I[Show failure message and keep cart]
  H -- Yes --> J[Create payment record]
  J --> K[Create order]
  K --> L[Reduce stock when allowed]
  L --> M[Grant loyalty points]
  M --> N[Clear cart]
  N --> O[Customer views order tracking]
```

Important behavior:

- `/checkout`, `/orders`, and `/profile` require a logged-in user.
- Orders are saved with the authenticated user's `uid`.
- Customers only load their own orders.
- Admin users can view and manage all orders.
- Payment and delivery are fake simulations, not real financial integrations.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js App Router |
| UI | React, TypeScript, Tailwind CSS |
| Icons | Lucide React |
| Authentication | Firebase Authentication |
| Database | Firebase Firestore |
| Storage | Firebase Storage-ready setup |
| State | React Context for auth and cart |
| Styling | Dark Finjan theme with copper, cream, and espresso surfaces |
| Local fallback | Browser local storage for demo mode and offline resilience |

---

## Architecture

```text
app/
  page.tsx
  products/
  products/[id]/
  blend-builder/
  brew-calculator/
  cart/
  checkout/
  orders/
  profile/
  recommendations/
  login/
  register/
  admin/

components/
  admin/
  auth/
  brand/
  layout/
  product/
  ui/

context/
  AuthContext.tsx
  CartContext.tsx

lib/
  firebase/
  repositories/
  seed/
  services/

types/
  index.ts
```

### Separation of Responsibilities

- `app/` contains route-level UI and page workflows.
- `components/` contains reusable UI, product, auth, brand, layout, and admin components.
- `context/` manages authenticated user state and cart state.
- `lib/firebase/` initializes Firebase and exposes auth/database services.
- `lib/repositories/` handles Firestore and local fallback data access.
- `lib/services/` contains business logic such as cart totals, blend validation, payment simulation, recommendations, and auth validation.
- `lib/seed/` contains demo catalog, users, orders, payments, rewards, and seeding logic.
- `types/` contains shared TypeScript models.

---

## Data Model Summary

The project defines TypeScript models for:

- `User`
- `CustomerProfile`
- `Admin`
- `Product`
- `CoffeeBean`
- `BrewingTool`
- `Category`
- `Inventory`
- `CustomBlend`
- `BlendItem`
- `Cart`
- `CartItem`
- `Checkout`
- `Payment`
- `Order`
- `OrderItem`
- `Delivery`
- `LoyaltyAccount`
- `RewardTransaction`
- `Recommendation`

Main Firestore collections:

| Collection | Purpose |
| --- | --- |
| `users` | Auth-linked customer/admin profiles and roles. |
| `profiles` | Customer address and coffee preferences. |
| `products` | Coffee beans and brewing tools. |
| `orders` | Customer orders and delivery status. |
| `payments` | Fake payment records. |
| `rewardTransactions` | Loyalty earn/redeem activity. |
| `categories` | Product categories. |
| `recommendations` | Recommendation samples and admin-managed records. |

---

## Authentication & Roles

Finjan uses Firebase Authentication for:

- Email/password registration.
- Email/password login.
- Google sign-in.
- Logout.
- Persistent auth sessions.

When a customer registers, the app creates a Firestore document at `users/{uid}`:

```json
{
  "id": "AUTH_UID",
  "uid": "AUTH_UID",
  "name": "Customer Name",
  "email": "customer@example.com",
  "phone": "+201001112223",
  "role": "customer",
  "createdAt": "2026-05-18T00:00:00.000Z",
  "loyaltyPoints": 0
}
```

Google sign-in creates a customer document only if it does not already exist. Existing roles are preserved, so an admin account is not overwritten back to `customer`.

### Role-Based Visibility

| User State | Visible Access |
| --- | --- |
| Guest | Home, products, blend builder, brew calculator, recommendations, cart, login, register. |
| Customer | Public pages plus checkout, orders, profile, logout, and cart actions. |
| Admin | Customer features plus admin dashboard, products, orders, users, payments, and loyalty management. |

Admin links are hidden from guests and customers in the navbar and footer. Admin routes are protected by `AdminGate`, and database access should be enforced with Firestore security rules.

---

## Firebase Setup

1. Create or open a Firebase project.
2. Enable Firebase Authentication.
3. Enable Email/password provider.
4. Enable Google provider.
5. Create a Firestore database.
6. Copy `.env.local.example` to `.env.local`.
7. Fill in the Firebase web app values.
8. Restart the Next.js dev server.

Required environment variables:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Firebase config is read only from environment variables. Do not hardcode Firebase values in source files. `.env.local` is intentionally ignored by Git.

---

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Run TypeScript checks:

```bash
npm run typecheck
```

Build for production:

```bash
npm run build
```

Start the production build:

```bash
npm run start
```

---

## Deploy To Vercel

Finjan is ready for Vercel deployment as a standard Next.js project. Vercel should auto-detect the framework from `package.json`.

### 1. Push The Project To GitHub

The project repository is:

```text
https://github.com/Omar-Alshaer/FINJAN
```

Make sure the latest code is pushed to the `main` branch.

### 2. Import The Repository In Vercel

1. Open Vercel Dashboard.
2. Click **Add New**.
3. Choose **Project**.
4. Import `Omar-Alshaer/FINJAN`.
5. Keep the default framework preset as **Next.js**.
6. Keep the default build command:

```bash
npm run build
```

7. Keep the default install command:

```bash
npm install
```

### 3. Add Environment Variables In Vercel

Before clicking deploy, add these variables in **Project Settings -> Environment Variables**:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Use the same values from your local `.env.local`. Do not upload `.env.local` to GitHub.

### 4. Deploy

Click **Deploy**. After deployment, Vercel will generate a production URL similar to:

```text
https://finjan.vercel.app
```

The exact domain may be different depending on the project name and Vercel account.

### 5. Configure Firebase For The Vercel Domain

After Vercel gives you the deployed domain:

1. Open Firebase Console.
2. Go to **Authentication**.
3. Open **Settings**.
4. Open **Authorized domains**.
5. Add your Vercel domain, for example:

```text
finjan.vercel.app
```

This is required for Firebase Authentication and Google sign-in to work in production.

### 6. Deploy Firestore Rules

Use the included `firestore.rules` file as the production security rules. You can paste it into Firebase Console or deploy it through Firebase CLI.

### 7. Seed Production Demo Data

After deployment:

1. Open the deployed site.
2. Register or login.
3. Assign your user `role = "admin"` manually in Firestore.
4. Open `/admin`.
5. Run the seed action if needed.

### Vercel Deployment Checklist

- `npm run typecheck` passes.
- `npm run build` passes.
- All Firebase env vars are added in Vercel.
- Vercel production domain is added to Firebase Authorized Domains.
- Firestore rules are deployed.
- Admin role is assigned manually in Firestore.
- Google sign-in is tested on the Vercel domain.

---

## Seed Data

Go to `/admin` and click **Run Seed Action**.

When Firebase is configured, the seed action writes:

- 8 coffee beans.
- 5 brewing tools.
- Product categories.
- Roast levels.
- Grind types.
- Flavor profiles.
- Origins.
- Sample users.
- Sample orders.
- Sample payment records.
- Sample loyalty transactions.
- Recommendation samples.

Without Firebase configuration, the app keeps working in local demo mode using browser local storage.

The seed action writes Firestore documents only. It does not create real Firebase Auth users. Real login users must be created through Firebase Authentication or the app registration flow.

---

## Admin Setup

Firebase client apps cannot safely assign admin privileges by themselves. To make a user an admin:

1. Register or log in with the intended admin email.
2. Open Firebase Console.
3. Go to Firestore Database.
4. Open the `users` collection.
5. Find the document with the matching Firebase Auth UID.
6. Set `role` to `"admin"`.
7. Save the document.
8. Refresh the app and log in again if needed.

Expected admin document:

```json
{
  "id": "AUTH_UID",
  "uid": "AUTH_UID",
  "name": "Finjan Admin",
  "email": "admin@example.com",
  "role": "admin",
  "createdAt": "2026-05-18T00:00:00.000Z",
  "loyaltyPoints": 0
}
```

For local demo use, the login page includes a **Demo Admin** action.

---

## Firestore Security Rules

The project includes `firestore.rules`. Deploy equivalent rules from the Firebase Console or Firebase CLI.

The intended access model is:

- Customers can read and update only their own user/profile records.
- Admins can read all users.
- Products are readable by everyone.
- Products can be created, updated, and deleted only by admins.
- Customers can create and read only their own orders.
- Admins can read and update all orders.
- Payment records are restricted to the owner or admin.
- Loyalty records are restricted to the owner or admin.

With strict product write rules, secure stock reduction after checkout should eventually move to a trusted backend endpoint or Cloud Function. The current client flow catches product stock permission errors so successful order and payment records are not lost.

---

## Main Business Rules

### Registration

- Name must be at least 2 characters.
- Email must match a valid email format.
- Egyptian phone number is validated.
- Password must satisfy the configured password validation rules.
- New users default to `customer`.

### Cart

- Product cart items merge when the same product is added again.
- Quantities cannot go below 1 through quantity update controls.
- Custom blends are stored as special cart items.

### Custom Blend Builder

- Customer must select at least two coffee beans.
- Each selected bean has a ratio.
- Total ratio must equal 100%.
- Blend price is calculated from selected bean prices and ratios.

### Loyalty

- Loyalty discount is calculated from available points.
- Discount is capped at a percentage of subtotal.
- Successful orders grant new loyalty points.
- Redemption and earning are stored as reward transactions.

### Fake Payment

- Payment is simulated with a processing delay.
- Successful payment creates payment and order records.
- Failed payment does not create an order.
- Successful checkout clears the cart.

---

## Quality Assurance Checklist

Recommended checks before submission or deployment:

- `npm run typecheck`
- `npm run build`
- Open `/`
- Open `/products`
- Open `/products/[id]`
- Add a product to cart.
- Create a custom blend with a valid 100% ratio.
- Confirm invalid blend ratio is blocked.
- Run the brew calculator.
- Login/register with email and password.
- Test Google sign-in after Firebase provider setup.
- Checkout with a logged-in customer.
- Confirm successful payment creates an order.
- Confirm failed fake payment does not create an order.
- Confirm order appears on `/orders`.
- Confirm admin-only navbar/footer links are hidden from customers.
- Confirm `/admin` blocks non-admin users.
- Confirm admin product CRUD works.
- Confirm admin order status update works.

---

## Screenshots

The following screenshots were captured from the running application on `http://localhost:3000`.

<p align="center">
  <img src="./docs/screenshots/contact-sheet.png" alt="Finjan screenshots contact sheet" width="900" />
</p>

<table>
  <tr>
    <td><img src="./docs/screenshots/home.png" alt="Finjan home page" /></td>
    <td><img src="./docs/screenshots/products.png" alt="Finjan products page" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Home Page</strong></td>
    <td align="center"><strong>Product Catalog</strong></td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/product-details.png" alt="Finjan product details page" /></td>
    <td><img src="./docs/screenshots/blend-builder.png" alt="Finjan custom blend builder" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Product Details</strong></td>
    <td align="center"><strong>Custom Blend Builder</strong></td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/brew-calculator.png" alt="Finjan brew calculator" /></td>
    <td><img src="./docs/screenshots/cart.png" alt="Finjan cart with product item" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Brew Calculator</strong></td>
    <td align="center"><strong>Cart</strong></td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/login.png" alt="Finjan login page" /></td>
    <td><img src="./docs/screenshots/register.png" alt="Finjan register page" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Login</strong></td>
    <td align="center"><strong>Register</strong></td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/recommendations.png" alt="Finjan recommendations page" /></td>
    <td><img src="./docs/screenshots/home-mobile.png" alt="Finjan mobile home page" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Recommendations</strong></td>
    <td align="center"><strong>Mobile Home</strong></td>
  </tr>
</table>

Protected route evidence:

<table>
  <tr>
    <td><img src="./docs/screenshots/checkout-protected.png" alt="Protected checkout login screen" /></td>
    <td><img src="./docs/screenshots/admin-protected.png" alt="Protected admin access screen" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Checkout Requires Login</strong></td>
    <td align="center"><strong>Admin Requires Authorized Access</strong></td>
  </tr>
</table>

Screenshot folder:

```text
docs/screenshots/
  home.png
  products.png
  product-details.png
  blend-builder.png
  brew-calculator.png
  cart.png
  login.png
  register.png
  checkout-protected.png
  orders-protected.png
  recommendations.png
  admin-protected.png
  home-mobile.png
  contact-sheet.png
```

---

## Ethics & Privacy Notes

Finjan handles user identity, profile preferences, order history, and simulated payment records. Even though payment is fake, the application treats these records as sensitive user data.

Key ethical decisions:

- Firebase Authentication is used instead of storing plain-text passwords.
- Admin access is role-based and stored in Firestore.
- Admin links are hidden from non-admin users, and admin pages are route-protected.
- Firestore rules are provided to enforce database-level security.
- Fake payment is clearly simulated and should not be presented as a real payment provider.
- Recommendations are rule-based and should remain transparent to users.
- Product images are remote demo assets and should be replaced with licensed production assets before commercial release.

---

## Known Limitations

- Payment and delivery integrations are simulated.
- Product stock reduction from the client can be blocked by strict Firestore rules; a future backend or Cloud Function is recommended.
- The app has local fallback behavior for demo resilience, but production deployments should rely on secure Firebase rules and trusted server operations.
- No real shipping provider is integrated.
- No real payment gateway is integrated.

---

## Future Improvements

- Add Cloud Functions for secure checkout, stock updates, and loyalty processing.
- Add real payment provider integration.
- Add Firebase Storage upload for product images.
- Add admin analytics charts.
- Add automated Jest and React Testing Library coverage.
- Add order invoice generation.
- Add Arabic language mode.
- Add customer favorites and saved blends.
- Add email notifications for order updates.

---

## License & Asset Notice

This project is prepared as an academic/full-stack product implementation. Product photos currently use remote demo images from Unsplash-style URLs in the seed data. Before commercial deployment, replace demo images with owned, licensed, or properly attributed production assets.

---

<p align="center">
  <img src="./public/logo/ICON.png" alt="Finjan icon" width="72" />
  <br />
  <strong>Finjan</strong><br />
  Premium coffee, precision brewing, and elegant Egyptian market commerce.
</p>
