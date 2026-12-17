# The 19th Hole – Guide-Price Funnel

Two-page lead funnel for TheNineteenth Home Golf Sim Studios by Urban Spaces.

| Route | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1 – opt-in (GHL survey) |
| `/price-guide` | `price-guide.html` | Page 2 – guide prices + GHL calendar |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| (any other) | `404.html` | Not-found page |

Plain HTML/CSS/vanilla JS, bundled with Vite. Flat file structure, no folders.

## Commands
```
npm install
npm run dev       # local dev (Page 2 works at /price-guide)
npm run build     # outputs to dist/
npm run preview   # serve the built site
npx wrangler deploy
```

## Cloudflare Worker
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Custom domain: `price-guide.<domain>`
- GHL survey redirect: `https://price-guide.<domain>/price-guide`

## Placeholders to replace (search in `price-guide.html`)
- `PLACEHOLDER-PRICE`: guide price per tier (`£XX,XXX – £XX,XXX`)
- `PLACEHOLDER-STAT`: "% of customers" line per tier
- The "Most popular" flag sits on Golf & Lounge. Move it if the data says otherwise.

## Rules for edits
- No contact info anywhere (no phone, email, address, tel:/mailto:).
- Page 1: no prices; every link goes to `#form`.
- Page 2: calendar section `#calendar` is always visible.
- Footer: plain text, no links, no coverage area.
- Do not edit the GHL embed code.
