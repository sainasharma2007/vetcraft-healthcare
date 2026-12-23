# VetCraft Healthcare

**A production MERN catalogue site for a veterinary pharmaceutical company.**

🔗 **Live:** [www.vetcraft.in](https://www.vetcraft.in)

> Built and maintained for VetCraft Healthcare, which supplies veterinary
> medicines and feed supplements for cattle, buffalo, goats and sheep across
> India. Dealers, distributors and veterinarians use it to browse the product
> range, check MRP and pack sizes, and read indications and dosage.

![VetCraft Healthcare landing page](docs/screenshot.png)

---

## What it does

- **Product catalogue** — 21 products across two ranges, served from MongoDB
- **Category ranges** — feed supplements and medicines, filterable, with the
  category held in the URL so links are shareable
- **Readable product URLs** — `/productdetails/solinox-ds` rather than a raw
  ObjectId, with the old ObjectId still resolving so existing links don't break
- **Structured product pages** — pack sizes and MRP, composition, indications,
  targeted species and presentation, parsed out of the stored description
- **Search** across product names and categories
- **Direct enquiry** — opens a pre-addressed email with the product name in the
  subject line
- **Per-route metadata** — titles, descriptions, canonical and Open Graph tags
  generated per page, using React 19's native metadata hoisting
- **Discoverable** — `robots.txt`, a 23-URL `sitemap.xml`, and static Open Graph
  tags plus JSON-LD for crawlers that don't run JavaScript
- **Responsive** down to 375px; no horizontal scroll on any page

---

## Tech stack

| Layer | Stack |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4, React Router 7, Axios |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB Atlas |
| Hosting | Vercel (frontend, custom domain), Render (API) |

---

## Project structure

```
react/project/
├── backend/
│   ├── config/db.js            # Mongo connection, with retry and no hard exit
│   ├── controllers/            # Route handlers
│   ├── models/Product.js       # Schema: title, slug, category, variants[], description[]
│   ├── routes/                 # Express routes
│   ├── addSlugs.js             # One-off migration: generates slugs from titles
│   └── server.js               # App entry, CORS, error handling
└── frontend/
    ├── public/                 # Product images, logo, robots.txt, sitemap.xml
    └── src/
        ├── components/
        │   ├── screens/        # IntroPage, Home, ProductDetails, Description
        │   └── utilities/      # SiteNav, SiteFooter, ProductCard, Icons,
        │                       # ScrollToTopButton, PageMeta
        ├── context/            # Search state
        └── App.jsx             # Routes
```

---

## API

| Method | Endpoint | Returns |
|---|---|---|
| `GET` | `/api/products` | All products, newest first. Accepts `?search=` and `?category=` |
| `GET` | `/api/products/:slug` | One product by slug, falling back to ObjectId |

---

## Running locally

**Requirements:** Node 18+, a MongoDB Atlas connection string.

```bash
# backend
cd react/project/backend
npm install
cp .env.example .env     # then fill in MONGO_URI
npm run dev              # http://localhost:5000

# frontend, in a second terminal
cd react/project/frontend
npm install
npm run dev              # http://localhost:5173
```

`seed.js` populates the database from scratch. **It wipes the collection first**,
so don't run it against data that has been edited since.

---

## Engineering notes

A few decisions worth explaining, since they came out of problems the site
actually hit in production.

**Failure states tell the truth.** The catalogue used to render
*"No products match your search"* whenever the API was unreachable — telling
visitors the company sold nothing. Connection failures and genuinely empty
results are now separate states with separate messages.

**Free-tier cold starts.** Render idles the API after 15 minutes, costing the
first visitor a 30–60 second wait. A cron ping every 10 minutes keeps it warm,
and the UI shows skeleton cards rather than a blank screen while loading.

**Slugs without breaking old links.** The product lookup tries the slug first
and falls back to `findById` if the parameter is a valid ObjectId, so links
shared before the migration still resolve.

**Resilient database connection.** `connectDB` retries with backoff and never
calls `process.exit`. Exiting on failure made the host restart the process in a
loop, which turned a wrong password into days of silent downtime.

**`www` is the canonical host.** `www.vetcraft.in` is a CNAME, so it follows
the host's infrastructure automatically; the apex is an A record pinned to an
IP and 308-redirects to `www`. Canonical tags point at one host only, so search
engines don't split ranking between them.

**One constant holds the domain.** `SITE_URL` in `PageMeta.jsx` is the only
place in the frontend that knows the site's address — canonical, Open Graph and
Twitter URLs on every page derive from it.

**Metadata in two layers.** `PageMeta.jsx` generates per-route tags at runtime
for Google, which renders JavaScript. `index.html` carries static fallback tags
and JSON-LD for WhatsApp, LinkedIn and Facebook, which don't.

**Images.** Product photos are resized and re-encoded at build-prep time —
2.2 MB down to 600 KB, roughly 73% — which matters for buyers on mobile data.

**Deep linking.** A Vercel rewrite serves `index.html` for every path, so
refreshing or sharing `/products` returns the app instead of a 404.

**CORS accepts a list** rather than a single origin, plus any `localhost` port
for development — so adding a custom domain doesn't take the API offline.

---

## Roadmap

- [x] Custom domain (`www.vetcraft.in`) and per-route meta tags
- [x] `sitemap.xml`, `robots.txt`, Google Search Console
- [ ] Admin panel so product copy and photos can be updated without a deploy
- [ ] Move images to a CDN

---

## Author

Built by **[Saina Sharma](https://github.com/sainasharma2007)** — design,
frontend, API and deployment.

The 2026 redesign and the hardening work described above were done with
Claude (Anthropic) as a pair-programming assistant.

---

© VetCraft Healthcare. Product names, images and content are the property of
VetCraft Healthcare and are not covered by any open-source licence.
