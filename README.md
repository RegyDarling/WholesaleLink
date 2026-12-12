# WholesaleLink

WholesaleLink connects retailers with wholesalers across Ghana. Browse suppliers by product, city, and category, save favourites, and send inquiries — all in the browser.

## Features
- Search suppliers by product, city, category
- Browse categories: Fresh Produce, Fashion, Electronics, Beauty & Care, Food & Drinks, Home & Kitchen
- Save suppliers (localStorage)
- List your own business
- Contact suppliers / save inquiry drafts
- Chat page

## Tech Stack
- Static HTML, CSS, vanilla JavaScript
- No build step; deployable as static site
- localStorage for client-side data

## Run locally
Open `index.html` in a browser, or serve statically:
```
npx serve .
```

## Deploy (surge.sh)
```
npx surge . wholesalelink.surge.sh
```
First run prompts for surge account creation with email.

## Localized scope
Cities and sample suppliers are seeded for Ghana (Accra, Tema, Kumasi, Tamale).

## License
MIT (add as needed)
