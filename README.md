# NeonCart Grocery Store

A responsive grocery-store frontend with a dark + neon-green + white visual theme.

## Included features

- Home/landing page
- Product listing
- Search and category filtering
- Add to cart
- Quantity controls
- Cart drawer
- Checkout / buying flow
- Sign in
- Sign up
- Dashboard
- Demo orders
- Demo database using browser `localStorage`
- Responsive mobile layout
- All buttons and navigation are functional

## Run

No installation is required.

1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, Firefox, or another modern browser.
3. Create a demo account using **Sign up**.
4. Add products to the cart.
5. Click **Buy now** to create an order.

## Demo database

This version intentionally uses `localStorage` instead of a real server database. User data, cart data, and orders are stored in the browser.

For production, replace the localStorage authentication/database with a real backend such as Node.js + Express + PostgreSQL/MySQL, Firebase, or Supabase. Never store real passwords in browser localStorage.

## Files

- `index.html` — application structure
- `styles.css` — dark/neon-green UI
- `app.js` — products, cart, authentication demo, dashboard and orders
