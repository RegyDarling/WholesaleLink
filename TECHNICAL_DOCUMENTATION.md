# Technical Documentation — WholesaleLink

## Architecture
Static multi-page site. Pages: index.html, suppliers.html, chat.html, how-it-works.html, inquiries.html, list-business.html, saved.html, contact.html. Shared script.js and style.css. Assets in assets/.

## Data model (client-side, localStorage under key prefix `wholesaleLink.`)
- listings: array of supplier objects {id, name, email, city, category, products, minimum}
- saved: array of supplier ids
- inquiries: array of {name, email, message}

Sample suppliers are hard-coded in script.js (12 entries).

## Key functions (script.js)
- readList/saveList: localStorage helpers
- fillLocations: populates city dropdowns from listings + samples
- findSuppliers: filters by text/city/category
- supplierCard: renders a card DOM node
- showResults: renders list
- addListing: handles list-business form
- prepareContact: contact page logic
- showInquiries: inquiries page

## Planned integrations (open source)
1. Backend API: Node.js/Express + PostgreSQL (or Supabase) to persist listings/inquiries instead of localStorage.
2. Auth: open-source Keycloak or Supabase Auth for supplier accounts.
3. Chat: integrate open-source Matrix/Synapse or Socket.IO server; replace chat.html mock.
4. Search: Meilisearch/Typesense for product search.
5. Maps: Leaflet + OpenStreetMap for supplier locations.
6. Payments (optional): Paystack/Flutterwave for premium listings (Ghana).
7. Image hosting: Cloudinary or self-hosted MinIO.
8. Analytics: Plausible/Umami (self-hosted).

## Git workflow plan
- Init repo (done), .gitignore for node_modules/.env
- Logical commits: feat: scaffold, feat: suppliers, feat: saved, feat: listings, feat: inquiries, feat: chat, docs, chore: deploy
- Branches: main (prod), develop, feature/*

## Hosting (surge.sh)
- Static deploy via `npx surge . <domain>.surge.sh`
- Add CNAME for custom domain if needed
- CI: GitHub Actions to deploy on push to main

## Security notes
- No secrets in repo; localStorage only client data
- Validate/sanitize inputs when backend added
