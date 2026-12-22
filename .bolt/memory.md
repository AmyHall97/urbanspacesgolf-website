# Project memory

## Product intent & audience

- Small static multi-page marketing site (plain HTML pages, built/bundled successfully), not a web app.
- Known pages: main landing page, "guide prices" page, an old-link redirect page, and a 404 "page not found" page.
- Audience is inferred to be general visitors; site owner wants visit analytics for measurement.

## Brand personality & voice

- No explicit brand voice signals yet; assistant copy so far is plain, friendly, functional.

## Visual design & UX direction

- No custom styling decisions recorded yet; pages appear to be standalone HTML with individual `<head>` sections (no shared head include/template detected).
- Analytics snippet added to all pages' `<head>` — pattern: apply site-wide changes per-page across all HTML files, then verify the build still succeeds.

## Decisions, constraints & rationale

- Google Tag Manager (`GTM-54VSLF4C`) embedded on all pages via async script in `<head>`, with `dataLayer`/`gtag` init inline. Loaded async so page performance is unaffected.
- GTM container ID is public/embedded and kept in the HTML by design (not a secret); do not treat as sensitive.
- Redirect page exists for legacy links; 404 page also tracks visits.
- Batch edits across all pages in one pass; confirm build after changes.

## Open questions & assumptions

- No tag/trigger configuration in GTM container itself is known — assume owner configures events in GTM dashboard.
- Tech stack beyond plain HTML (CSS/JS approach, hosting target) is unknown.
- Whether site will grow (more pages, CMS, framework migration) is unresolved; per-page head edits may not scale.