# Quantan — Next.js

Static site converted to Next.js (App Router). `app/premium.css` is the original stylesheet, unchanged.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Pages
/ · /store · /partner · /contact (original) — /login · /signup · /cart · /checkout (new)

## Content to edit
- `lib/data.js` — products (incl. numeric `priceNum`), locations, calculator costs
- `app/extras.css` — styles for the new pages only

## Demo backend (replace before going live)
- `lib/auth.js` — accounts are kept in the browser's localStorage (PBKDF2-hashed passwords). Swap signup/login/logout/getSession for your API.
- `lib/cart.js` `placeOrder()` — orders are saved in localStorage only. Send them to your API / payment gateway here.
- Contact form is still front-end only, as before (`components/ContactForm.jsx`).
