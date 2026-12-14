# TiffinBox — Your kitchen's morning partner

Clickable design prototype for TiffinBox: software for batter sellers in Vijayawada, with chutney and podi add-ons, live "ready by" times, subscriptions, a welcome offer, referrals and ratings.

This is a **design prototype**. It uses sample data held in the browser and sends nothing anywhere. It is meant to be shown to batter sellers on a phone, to collect their reactions before the real apps are built.

## What you can click through

**Customer app**
1. Welcome screen
2. Sign-in with mobile number, OTP and referral code, with the welcome offer
3. Home: featured batter, price badge, auto-sliding cards for chutneys and podis with live status (Available, Ready by 7:00, Sold out)
4. Your order: quantities, delivery choice when an item is still being prepared, repeat every 3 days, advance UPI payment and refund note
5. Order placed: progress steps and "tell me on WhatsApp when ready"
6. Rating: taste per item, freshness, delivery, quick tags
7. Refer: personal code and rewards

**Seller app**
1. Today: tomorrow's preparation list, paid pre-orders, money owed
2. Availability: Live, Routine and Off modes; one-tap status with +15, +30 and +45 minute buttons. Changes show up at once in the customer view.
3. Deliveries: drops grouped by apartment and area, with tick-off
4. Ratings: low-rating alert, weekly averages per item and rider

**Demo bar** (top of the page, not part of the app): switch between Customer and Seller, English and Telugu, and New and Returning visitor. New visitors see the welcome offer; returning customers see ratings, as decided in the plan.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Deploy

The folder is plain static files (`index.html`, `styles.css`, `app.js`), so it can be uploaded as-is to any static host, including Hostinger web hosting (`public_html`) or a Hostinger Git deployment from this repository.

## Design direction

Mustard (#DEA14B), chocolate brown (#452517), light grey (#E7E7E7), white and lavender grey (#DBD7E2). Script word over a heavy bold title, rounded cards, pill buttons, a wavy band between sections. Food images are simple drawings for now and will be replaced by photos of each seller's own products.

Telugu labels should be checked by a native speaker before showing sellers.
