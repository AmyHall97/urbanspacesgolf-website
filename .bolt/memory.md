# Project memory

## Product intent & audience

- Small static multi-page marketing site (plain HTML pages, built/bundled successfully), not a web app.
- Known pages: main landing page, `/price-guide` page (pricing cards), an old-link redirect page, and a 404 page.
- Site sells bespoke golf simulator rooms (Practice Studio, Golf & Lounge, Mixed-Use Golf & Multi-Sport Room, Bespoke Luxury Studio tiers); audience is prospective high-end residential customers.
- Site owner wants visit analytics for measurement.

## Brand personality & voice

- No explicit brand voice signals yet; page copy is plain, customer-facing, functional (e.g., "Book My Call" CTAs, indicative-price framing).

## Visual design & UX direction

- Pricing page uses styled pricing cards in equal-height rows with aligned CTA buttons; cards stack in one column on mobile.
- Card anatomy pattern: title (+ optional "Most popular" badge), small size line under title, price, small note under price, bullets, CTA button.
- Price ranges must not break mid-number on small screens (nowrap handling).
- Full-width info panels styled to match cards are used for related add-ons (e.g., Golf technology panel below cards).
- Analytics snippet lives in each page's `<head>` — pattern: apply site-wide changes per-page across all HTML files, then verify the build.

## Decisions, constraints & rationale

- Google Tag Manager container embedded on all pages via async `<head>` script with `dataLayer`/`gtag` init inline; loaded async for performance.
- GTM container ID is public/embedded and kept in the HTML by design (not a secret); do not treat as sensitive.
- Pricing model: room prices (£44k–£55k, £55k–£70k, £90k–£140k, bespoke priced on design) exclude golf technology, which is priced separately (£7,000–£30,000) and noted as "+ golf technology from £7,000" on cards.
- Prices are indicative; fixed in a written quote after a site survey (disclaimer kept).
- Pricing page is `noindex` — do not change it when editing.
- Redirect page exists for legacy links; 404 page also tracks visits.
- Batch edits across all pages in one pass; confirm build after changes; respect scope limits ("only change what's listed").

## Open questions & assumptions

- No tag/trigger configuration in the GTM container itself is known — assume owner configures events in the GTM dashboard.
- Tech stack beyond plain HTML (CSS/JS approach, hosting target) is unknown.
- Whether the site will grow (more pages, CMS, framework migration) is unresolved; per-page head edits may not scale.
- Assume final prices may shift; the disclaimer covers this.