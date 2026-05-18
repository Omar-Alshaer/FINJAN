# Finjan Smart Coffee Beans & Brewing Tools Platform

## Full Project Report

**Project Name:** Finjan Smart Coffee Beans & Brewing Tools Platform  
**Project Type:** Full-Stack Web Application  
**Target Market:** Egyptian premium coffee market  
**Technology Stack:** Next.js, React, TypeScript, Tailwind CSS, Firebase Authentication, Firebase Firestore  
**Prepared By:** Individual Project Submission  
**Date:** May 2026  

---

## Table of Contents

1. Executive Summary
2. Project Background
3. Problem Statement
4. Project Objectives
5. Target Users
6. System Scope
7. Functional Requirements
8. Non-Functional Requirements
9. Technology Stack
10. System Architecture
11. Database and Data Models
12. Firebase Integration
13. Authentication and Role-Based Access Control
14. Customer Website Features
15. Admin Dashboard Features
16. Checkout and Payment Flow
17. Loyalty and Recommendation System
18. UI/UX and Branding
19. Validation and Error Handling
20. Security and Privacy
21. Testing and Verification
22. Deployment and Setup Guide
23. Screenshots and Evidence
24. Limitations
25. Future Enhancements
26. Conclusion
27. References

---

## 1. Executive Summary

Finjan is a premium full-stack coffee marketplace designed for the Egyptian market. The platform allows customers to browse high-quality coffee beans and brewing tools, create custom coffee blends, calculate brewing ratios, manage a cart, complete a simulated checkout, track orders, earn loyalty points, and receive product recommendations.

The system also includes a protected admin dashboard where administrators can manage products, orders, users, payments, loyalty activity, and seed demo data. Firebase Authentication is used for user identity, while Firebase Firestore is used for product, order, payment, loyalty, and user data.

The project focuses on combining practical e-commerce functionality with a luxury dark coffee brand identity. The final application is not a generic online store; it is designed as a branded premium coffee platform with Egyptian market context, EGP pricing, Arabic-inspired identity touches, and a modern dark espresso/copper visual style.

---

## 2. Project Background

Specialty coffee has become increasingly popular in Egypt, especially among customers who want better beans, controlled brewing methods, and premium home coffee experiences. However, many online coffee shops are either simple catalog websites or generic e-commerce stores that do not guide customers through coffee selection, brewing, or personalization.

Finjan addresses this gap by offering:

- Premium coffee bean discovery.
- Brewing tool shopping.
- Custom coffee blend creation.
- Brew calculation support.
- Personalized recommendations.
- Loyalty rewards.
- Order tracking.
- Admin management tools.

The project was implemented as a modern web application using Next.js and Firebase to provide both frontend and backend-like functionality in a clean and maintainable architecture.

---

## 3. Problem Statement

Customers who buy coffee online often face several problems:

- They cannot easily filter coffee by origin, roast level, flavor profile, or brewing method.
- They may not understand the correct coffee-to-water ratios for different brewing methods.
- They cannot create custom blends based on preferred beans and ratios.
- Many platforms do not provide a premium branded experience.
- Admin users need a simple way to manage products, orders, payments, and customer data.

Finjan solves these problems by creating a single premium web platform for product discovery, coffee customization, checkout, loyalty, order tracking, and admin management.

---

## 4. Project Objectives

The main objectives of Finjan are:

1. Build a premium coffee marketplace suitable for the Egyptian market.
2. Provide a responsive and elegant customer shopping experience.
3. Support product browsing, filtering, sorting, and detailed product views.
4. Implement a custom blend builder with ratio validation.
5. Implement a brew calculator for brewing guidance.
6. Provide cart, checkout, fake payment, and order creation.
7. Implement order history and fake delivery tracking.
8. Implement loyalty points earning and redemption.
9. Implement rule-based product recommendations.
10. Provide Firebase Authentication using email/password and Google sign-in.
11. Separate customer and admin roles.
12. Protect admin-only routes and admin-only UI actions.
13. Provide a functional admin dashboard for product, order, user, payment, and loyalty management.
14. Maintain clean code structure and reusable components.

---

## 5. Target Users

### 5.1 Guest Users

Guest users can browse public pages, view products, use the blend builder, use the brew calculator, view recommendations, and access login/register pages.

### 5.2 Registered Customers

Registered customers can:

- Manage their profile.
- Add products and blends to the cart.
- Complete checkout.
- Redeem loyalty points.
- View order history.
- Track order status.
- Receive recommendations based on preferences and purchases.

### 5.3 Admin Users

Admin users can:

- Access the admin dashboard.
- Add, edit, and delete products.
- Manage stock and availability.
- View users.
- View all orders.
- Update order and delivery statuses.
- View payment records.
- View loyalty activity.
- Run seed data actions.

---

## 6. System Scope

### In Scope

- Customer-facing marketplace.
- Product catalog.
- Product details.
- Search and filters.
- Custom blend builder.
- Brew calculator.
- Cart management.
- Checkout and fake payment.
- Order creation.
- Order tracking.
- Loyalty points.
- Product recommendations.
- Firebase Authentication.
- Firestore data storage.
- Admin dashboard.
- Role-based UI visibility.
- Firestore security rules guidance.

### Out of Scope

- Real payment gateway integration.
- Real courier/delivery provider integration.
- Server-side payment processing.
- Production-grade inventory locking.
- Email notifications.
- Native mobile application.

---

## 7. Functional Requirements

### Customer Requirements

| ID | Requirement |
| --- | --- |
| FR-01 | The system shall allow users to register with email and password. |
| FR-02 | The system shall allow users to log in with email and password. |
| FR-03 | The system shall allow users to sign in using Google. |
| FR-04 | The system shall allow users to log out. |
| FR-05 | The system shall display a product catalog. |
| FR-06 | The system shall allow product search and filtering. |
| FR-07 | The system shall display product details. |
| FR-08 | The system shall allow products to be added to the cart. |
| FR-09 | The system shall allow customers to create custom blends. |
| FR-10 | The system shall validate that custom blend ratios equal 100%. |
| FR-11 | The system shall calculate blend price based on bean ratios. |
| FR-12 | The system shall provide a brew calculator. |
| FR-13 | The system shall allow logged-in customers to checkout. |
| FR-14 | The system shall simulate payment success or failure. |
| FR-15 | The system shall create an order after successful payment. |
| FR-16 | The system shall clear the cart after successful checkout. |
| FR-17 | The system shall show previous and current orders. |
| FR-18 | The system shall show fake delivery tracking. |
| FR-19 | The system shall calculate and apply loyalty discounts. |
| FR-20 | The system shall grant loyalty points after successful purchases. |
| FR-21 | The system shall generate rule-based product recommendations. |

### Admin Requirements

| ID | Requirement |
| --- | --- |
| FR-22 | The system shall protect admin routes from non-admin users. |
| FR-23 | The system shall allow admins to view dashboard KPIs. |
| FR-24 | The system shall allow admins to add products. |
| FR-25 | The system shall allow admins to edit products. |
| FR-26 | The system shall allow admins to delete products. |
| FR-27 | The system shall allow admins to update product stock and availability. |
| FR-28 | The system shall allow admins to view all orders. |
| FR-29 | The system shall allow admins to update order status. |
| FR-30 | The system shall allow admins to view users. |
| FR-31 | The system shall allow admins to view payments. |
| FR-32 | The system shall allow admins to view loyalty transactions. |

---

## 8. Non-Functional Requirements

| Category | Requirement |
| --- | --- |
| Usability | The application should be easy to navigate for customers and admins. |
| Responsiveness | The UI should work on desktop, tablet, and mobile screens. |
| Performance | Product pages and public routes should load efficiently. |
| Maintainability | Code should be separated into routes, components, services, repositories, and types. |
| Security | Firebase config should use environment variables and admin access should be role-protected. |
| Reliability | The app should provide local fallback behavior when Firebase is unavailable. |
| Accessibility | Text should remain readable with good contrast on the dark theme. |
| Scalability | Repository and service layers should support future backend integration. |

---

## 9. Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend Framework | Next.js App Router |
| UI Library | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Authentication | Firebase Authentication |
| Database | Firebase Firestore |
| Storage | Firebase Storage-ready configuration |
| State Management | React Context |
| Local Persistence | Browser localStorage fallback |
| Build Tooling | Next.js build pipeline |

---

## 10. System Architecture

The project uses a structured full-stack frontend architecture.

```text
app/
  Customer and admin routes

components/
  Reusable UI, layout, product, auth, brand, and admin components

context/
  AuthContext and CartContext

lib/
  firebase/
  repositories/
  seed/
  services/

types/
  Shared TypeScript data models
```

### 10.1 Route Layer

The `app/` folder contains all application pages. Each route represents a customer or admin screen.

Examples:

- `app/page.tsx`
- `app/products/page.tsx`
- `app/products/[id]/page.tsx`
- `app/checkout/page.tsx`
- `app/admin/page.tsx`
- `app/admin/products/page.tsx`

### 10.2 Component Layer

Reusable UI and layout elements are stored in `components/`.

Examples:

- `components/layout/Navbar.tsx`
- `components/layout/Footer.tsx`
- `components/product/ProductCard.tsx`
- `components/product/ProductFilters.tsx`
- `components/auth/AuthGate.tsx`
- `components/admin/AdminShell.tsx`
- `components/brand/Logo.tsx`

### 10.3 Service Layer

Business logic is separated into services:

- `cartService.ts`
- `blendService.ts`
- `paymentService.ts`
- `recommendationService.ts`
- `authValidation.ts`

### 10.4 Repository Layer

Firestore and local fallback access are separated into repositories:

- `productRepository.ts`
- `userRepository.ts`
- `orderRepository.ts`

### 10.5 Firebase Layer

Firebase configuration and authentication methods are stored in:

- `lib/firebase/config.ts`
- `lib/firebase/auth.ts`
- `lib/firebase/safeFirebase.ts`

---

## 11. Database and Data Models

The project includes TypeScript models for the main domain entities:

- User
- CustomerProfile
- Product
- CoffeeBean
- BrewingTool
- Category
- Inventory
- Cart
- CartItem
- CustomBlend
- BlendItem
- Checkout
- Payment
- Order
- OrderItem
- Delivery
- LoyaltyAccount
- RewardTransaction
- Recommendation

### Firestore Collections

| Collection | Description |
| --- | --- |
| `users` | Stores user profiles, roles, and loyalty points. |
| `profiles` | Stores customer address and coffee preferences. |
| `products` | Stores coffee beans and brewing tools. |
| `orders` | Stores customer orders and delivery status. |
| `payments` | Stores fake payment records. |
| `rewardTransactions` | Stores loyalty earn and redeem records. |
| `categories` | Stores product categories. |
| `recommendations` | Stores sample recommendation records. |

---

## 12. Firebase Integration

Firebase is used for authentication and Firestore data storage. The project reads Firebase configuration from environment variables only.

Required environment variables:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Firebase is initialized only once through `getApps()` and `initializeApp()`. If environment variables are missing, the system can fall back to local demo behavior without breaking the entire UI.

---

## 13. Authentication and Role-Based Access Control

### 13.1 Authentication Methods

The system supports:

- Email/password registration.
- Email/password login.
- Google sign-in.
- Logout.
- Password reset support.
- Persistent auth session handling.

### 13.2 Role Structure

Roles are stored in Firestore under `users/{uid}`.

```json
{
  "uid": "firebase-auth-uid",
  "email": "customer@example.com",
  "name": "Customer Name",
  "role": "customer",
  "createdAt": "2026-05-18T00:00:00.000Z",
  "loyaltyPoints": 0
}
```

Supported roles:

- `customer`
- `admin`

### 13.3 Customer Access

Customers can access:

- Products.
- Cart.
- Checkout.
- Orders.
- Profile.
- Recommendations.
- Blend builder.
- Brew calculator.

### 13.4 Admin Access

Admins can access:

- Admin overview.
- Products management.
- Orders management.
- Users page.
- Payments page.
- Loyalty page.

### 13.5 Admin Protection

Admin pages are protected by `AdminGate`. Admin links are hidden from guests and customers in the navbar and footer. Firestore rules provide database-level protection guidance.

---

## 14. Customer Website Features

### 14.1 Home Page

The home page presents the Finjan brand with a premium dark coffee identity. It includes featured coffee beans, brewing tools, loyalty messaging, recommendations, and calls to action.

### 14.2 Products Page

The products page allows customers to browse coffee beans and brewing tools. Users can search and filter products by:

- Category.
- Origin.
- Roast level.
- Flavor profile.
- Tool type.
- Price range.

### 14.3 Product Details Page

The product details page displays:

- Product image.
- Product name.
- Description.
- EGP price.
- Stock availability.
- Coffee metadata such as origin, roast level, grind types, and flavor profiles.
- Tool metadata such as tool type and material.
- Quantity selector.
- Add to cart action.
- Related products.

### 14.4 Custom Blend Builder

The blend builder lets customers select multiple coffee beans and assign ratios to each bean. The system validates that:

- At least two beans are selected.
- Total ratio equals 100%.
- Blend price is calculated based on bean prices and ratios.

Valid blends can be added to the cart as special blend items.

### 14.5 Brew Calculator

The brew calculator allows customers to select a brewing method and coffee amount. The system calculates:

- Recommended water amount.
- Coffee-to-water ratio.
- Simple brewing suggestion.

### 14.6 Cart

The cart supports:

- Normal products.
- Custom blends.
- Quantity updates.
- Item removal.
- Subtotal calculation.
- Navigation to checkout.

### 14.7 Checkout

Checkout includes:

- Delivery details.
- Payment method selection.
- Loyalty point redemption.
- Fake payment processing.
- Success/failure result handling.
- Order creation after successful payment.

### 14.8 Orders

The orders page displays:

- Current and previous orders.
- Order status.
- Payment status.
- Delivery status.
- Fake delivery tracking timeline.

### 14.9 Profile

The profile page allows the customer to manage:

- Name and profile information.
- Address.
- Favorite roast level.
- Favorite flavor profile.
- Preferred grind type.
- Loyalty balance.

### 14.10 Recommendations

Recommendations are generated using rule-based logic from:

- User preferences.
- Previous purchases.
- Product attributes.

---

## 15. Admin Dashboard Features

### 15.1 Admin Overview

The admin dashboard shows analytics cards such as:

- Total revenue.
- Total orders.
- Active users.
- Low-stock products.

### 15.2 Product Management

Admins can:

- View all products.
- Add products.
- Edit products.
- Delete products.
- Manage stock.
- Manage product availability.

### 15.3 Order Management

Admins can:

- View all orders.
- Review payment status.
- Update order and delivery status.

### 15.4 User Management

Admins can view registered users and their roles.

### 15.5 Payment Overview

Admins can view fake payment records and statuses.

### 15.6 Loyalty Overview

Admins can view loyalty earn and redeem transactions.

---

## 16. Checkout and Payment Flow

The checkout flow is one of the most important workflows in the system.

```mermaid
flowchart TD
  A[Customer adds items to cart] --> B[Customer opens checkout]
  B --> C{Logged in?}
  C -- No --> D[Redirect to login]
  C -- Yes --> E[Show checkout form and order summary]
  E --> F[Apply optional loyalty discount]
  F --> G[Click Pay Now]
  G --> H[Process fake payment]
  H --> I{Payment successful?}
  I -- No --> J[Show payment failure message]
  I -- Yes --> K[Save payment record]
  K --> L[Create order]
  L --> M[Reduce stock when allowed]
  M --> N[Create loyalty transaction]
  N --> O[Update loyalty points]
  O --> P[Clear cart]
  P --> Q[Show success message]
```

### Important Checkout Rules

- Checkout requires authentication.
- Empty cart cannot complete meaningful checkout.
- Loyalty discount depends on available points.
- Successful fake payment creates an order.
- Failed fake payment does not create an order.
- Successful checkout clears the cart.
- Order is linked to the authenticated user ID.

---

## 17. Loyalty and Recommendation System

### Loyalty

The loyalty system supports:

- Points balance.
- Earn transactions after successful purchase.
- Redeem transactions when using points at checkout.
- Admin loyalty activity overview.

The loyalty discount is calculated through service logic and capped to avoid excessive discounts.

### Recommendations

The recommendation system is rule-based. It uses:

- Customer preferences.
- Order history.
- Product metadata.

This is appropriate for an academic and prototype project because it is transparent, explainable, and easy to validate.

---

## 18. UI/UX and Branding

The visual identity is based on a premium coffee brand direction.

### Brand Colors

| Color | Hex |
| --- | --- |
| Background | `#0D0906` |
| Surface 1 | `#16100B` |
| Surface 2 | `#1E140D` |
| Surface 3 | `#24170F` |
| Dark Brown | `#4B3621` |
| Coffee Brown | `#6F4E37` |
| Copper / Gold | `#B87333` |
| Warm Copper | `#C47A32` |
| Cream / Beige | `#F5F0E1` |
| Muted Beige | `#D8C8AF` |
| Soft Muted Text | `#B8A58A` |
| Muted Green | `#7A8C74` |

### UI Direction

- Dark espresso background.
- Copper borders and accents.
- Cream typography.
- Premium cards.
- Smooth hover states.
- Responsive layouts.
- Luxury coffee marketplace feel.

### Brand Assets

The project uses:

- `public/logo/LOGO.png` for full logo placements.
- `public/logo/ICON.png` for compact icon placements.

---

## 19. Validation and Error Handling

### Authentication Validation

The system validates:

- Email format.
- Egyptian phone format.
- Password rules.
- Required fields.

### Blend Validation

The system validates:

- At least two beans are selected.
- Total ratio equals 100%.

### Checkout Handling

The system handles:

- Missing authentication.
- Payment success.
- Payment failure.
- Firestore timeout/fallback behavior.

### Firebase Error Handling

Firebase operations use timeout and fallback helpers so the UI does not freeze when Firebase is slow or unavailable.

---

## 20. Security and Privacy

### Security Measures

- Firebase Authentication handles user passwords.
- Firebase config uses environment variables.
- Admin routes are protected.
- Admin links are hidden from customers and guests.
- Firestore security rules are provided.
- User-specific data is queried by authenticated user ID.

### Privacy Considerations

The system stores:

- User name.
- Email.
- Phone number.
- Address.
- Preferences.
- Orders.
- Payment simulation records.
- Loyalty transactions.

This data should be protected by Firestore rules and should not be exposed to other customers.

### Payment Transparency

The payment flow is fake and should be clearly treated as a simulation. No real card data is collected.

---

## 21. Testing and Verification

The project was verified using:

```bash
npm run typecheck
npm run build
```

Both commands completed successfully during final verification.

### Manual Testing Checklist

| Area | Status |
| --- | --- |
| Home page loads | Passed |
| Products page exists | Passed |
| Product details route exists | Passed |
| Blend builder exists | Passed |
| Brew calculator exists | Passed |
| Cart page exists | Passed |
| Checkout page exists and is protected | Passed |
| Orders page exists and is protected | Passed |
| Profile page exists and is protected | Passed |
| Recommendations page exists | Passed |
| Login page exists | Passed |
| Register page exists | Passed |
| Admin dashboard exists and is protected | Passed |
| Admin product management exists | Passed |
| Admin order management exists | Passed |
| Admin users page exists | Passed |
| Admin payments page exists | Passed |
| Admin loyalty page exists | Passed |
| TypeScript validation | Passed |
| Production build | Passed |

### Recommended Additional Testing

- Register a real customer account.
- Sign in with Google after enabling the provider.
- Add products to cart.
- Create a valid custom blend.
- Try an invalid custom blend ratio.
- Complete checkout.
- Confirm created order appears on `/orders`.
- Assign admin role manually in Firestore.
- Confirm customer cannot access `/admin`.
- Confirm admin can update order status.

---

## 22. Deployment and Setup Guide

### 22.1 Install Dependencies

```bash
npm install
```

### 22.2 Configure Firebase

Create `.env.local` using `.env.local.example`.

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### 22.3 Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 22.4 Build Production Version

```bash
npm run build
```

### 22.5 Start Production Server

```bash
npm run start
```

### 22.6 Seed Demo Data

Open `/admin` and use the seed action. If Firebase is configured, demo data is written to Firestore. Otherwise, local demo storage is used.

### 22.7 Create Admin User

1. Register or login with the intended admin email.
2. Open Firebase Console.
3. Go to Firestore Database.
4. Open the `users` collection.
5. Find the matching user document.
6. Set `role` to `"admin"`.
7. Save and refresh the application.

---

## 23. Screenshots and Evidence

The following screenshots were captured from the running Finjan application on `http://localhost:3000`. These images can be used directly as visual evidence in the submitted report or presentation.

### 23.1 Home Page

![Finjan home page](./screenshots/home.png)

### 23.2 Product Catalog

![Finjan product catalog](./screenshots/products.png)

### 23.3 Product Details

![Finjan product details](./screenshots/product-details.png)

### 23.4 Custom Blend Builder

![Finjan custom blend builder](./screenshots/blend-builder.png)

### 23.5 Brew Calculator

![Finjan brew calculator](./screenshots/brew-calculator.png)

### 23.6 Cart with Product Item

![Finjan cart page](./screenshots/cart.png)

### 23.7 Authentication Pages

![Finjan login page](./screenshots/login.png)

![Finjan register page](./screenshots/register.png)

### 23.8 Protected Checkout and Orders Evidence

The checkout and orders pages are protected routes. When no authenticated customer session exists, the application displays the login experience instead of exposing private order or checkout data.

![Protected checkout route](./screenshots/checkout-protected.png)

![Protected orders route](./screenshots/orders-protected.png)

### 23.9 Recommendations Page

![Finjan recommendations page](./screenshots/recommendations.png)

### 23.10 Protected Admin Evidence

The admin route is protected. Non-admin users and guests cannot access admin dashboard content.

![Protected admin route](./screenshots/admin-protected.png)

### 23.11 Mobile Responsiveness

![Finjan mobile home page](./screenshots/home-mobile.png)

### 23.12 Contact Sheet

The following contact sheet summarizes the captured screenshots in one image.

![Finjan screenshots contact sheet](./screenshots/contact-sheet.png)

---

## 24. Limitations

The current project is complete for academic demonstration and functional prototype use, but it has some production limitations:

- Payment is simulated and does not use a real payment gateway.
- Delivery tracking is simulated and not connected to a courier provider.
- Stock reduction is handled client-side and should be moved to a trusted backend in production.
- Recommendations are rule-based and not machine-learning based.
- Product images are demo remote images and should be replaced with licensed production assets.
- Firebase Storage is configured as ready but not deeply used for product uploads.
- Automated Jest/React Testing Library tests are not currently included in the application package.

---

## 25. Future Enhancements

Recommended future improvements:

1. Add Cloud Functions for secure checkout, stock updates, and loyalty processing.
2. Integrate a real payment provider.
3. Add real delivery tracking integration.
4. Add Firebase Storage product image uploads in admin.
5. Add invoice generation.
6. Add Arabic language support.
7. Add saved blends and favorites.
8. Add customer reviews and ratings.
9. Add advanced analytics charts for admins.
10. Add automated tests using Jest and React Testing Library.
11. Add email notifications for order updates.
12. Add stronger accessibility testing.

---

## 26. Conclusion

Finjan successfully delivers a complete full-stack premium coffee platform for the Egyptian market. The project includes a polished customer experience, Firebase authentication, Firestore data access, role-based admin protection, product browsing, custom blend creation, brew calculation, cart, checkout, fake payment, loyalty, order tracking, recommendations, and a functional admin dashboard.

The system is suitable for academic submission and demonstration because it shows real application architecture, realistic user flows, validation, authentication, authorization, database integration, and a professional UI/UX direction.

Although real payment and delivery integrations are simulated, the structure of the project allows these features to be extended in the future through trusted backend services or Firebase Cloud Functions.

Overall, Finjan is a complete and maintainable full-stack web application with a strong brand identity and practical business functionality.

---

## 27. References

- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- TypeScript Documentation: https://www.typescriptlang.org/docs
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- Firebase Documentation: https://firebase.google.com/docs
- Firebase Authentication Documentation: https://firebase.google.com/docs/auth
- Cloud Firestore Documentation: https://firebase.google.com/docs/firestore
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide
- MDN Web Docs: https://developer.mozilla.org

---

## Appendix A: Main Project Files

| File/Folder | Description |
| --- | --- |
| `app/` | Next.js route pages. |
| `components/` | Reusable UI, layout, auth, product, and admin components. |
| `context/AuthContext.tsx` | Auth session and app user state. |
| `context/CartContext.tsx` | Cart state and local persistence. |
| `lib/firebase/config.ts` | Firebase environment-based initialization. |
| `lib/firebase/auth.ts` | Firebase auth functions. |
| `lib/repositories/productRepository.ts` | Product data access. |
| `lib/repositories/orderRepository.ts` | Orders, payments, and loyalty data access. |
| `lib/repositories/userRepository.ts` | Users and profiles data access. |
| `lib/services/cartService.ts` | Cart totals, item prices, and loyalty discount logic. |
| `lib/services/blendService.ts` | Blend validation and price calculation. |
| `lib/services/paymentService.ts` | Fake payment processing. |
| `lib/services/recommendationService.ts` | Rule-based recommendations. |
| `lib/seed/data.ts` | Seed products, users, orders, payments, and loyalty records. |
| `types/index.ts` | Shared TypeScript models. |
| `firestore.rules` | Firestore security rule guidance. |
