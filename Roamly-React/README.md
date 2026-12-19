# Roamly | Travel & Hotel Booking

A React and TypeScript portfolio app for planning a stay across six destinations. Explore a photographic destination carousel, compare up to three hotels, shortlist favorites and manage simulated reservations.

![Dolomites](public/images/hero.jpg)

## Run locally

Use Node 22.13+ and npm. From the project root, run

```sh
npm ci
npm run dev
```

Run `npm test` to check dates, occupancy, totals and image availability. Run `npm run build` for a type-checked production build. Preview with `npm run preview`. For Vercel, use Vite with output directory `dist`.

## Try a trip

1. Choose Bali, three guests and a three-night stay. Search and compare both properties.
2. Open Sora Palm Retreat. Two classic rooms cost PKR 188,100 including the simulated 10% fee. Switch to a family suite to fit all three guests in one room for PKR 138,600.
3. Confirm a demo reservation, print the receipt or save it as a PDF, then open My trips to review or cancel it.
4. Use the heart button to keep hotels in your wishlist. The compare panel also works across different searches.

## Implementation

- main.tsx handles navigation, filters, comparisons and trip management.
- travel.ts defines the catalog and pricing rules for stays of 1–30 nights and groups of 1–8 guests.
- style.css includes responsive and print styles.
- tests/travel.mjs runs with the Node test runner.

All hotels, ratings and prices are fictional. The app has no live inventory, payment processing or hotel connection. Wishlist and trip history use this browser’s local storage. Clearing site data removes them. No customer details are required.

## Assets

Illustrative photos from Unsplash are included locally. See photos.txt for source links. Icons use Lucide React and typography uses DM Sans via Fontsource.
