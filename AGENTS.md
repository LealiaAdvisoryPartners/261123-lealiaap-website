# Architecture rules

- Keep the pinned React Email npm dependencies installed in package.json and type email preview text as string, because Deno checks reuse node_modules and Preview only accepts text.

- Serve sample-report PDFs as static files from public/sample-report/ so Netlify hosts them natively without proxying external CDNs.
- Public pages are prerendered at build time (vite client build, SSR build of src/entry-server.tsx, scripts/prerender.mjs) so crawlers get full HTML; code rendered by pages flagged `prerender` in src/pages/index.ts must not touch window/document/localStorage outside effects or handlers.
- The router is supplied by the mount point (BrowserRouter in main.tsx, StaticRouter in entry-server.tsx) so the same App renders on both sides.
- Report links and /upgrade are served from dist/app.html (noindex); unknown language-prefixed paths get dist/404.html with HTTP 404 via public/_redirects.
- Tracking goes only through src/lib/tracking (Consent Mode defaults then the official GTM snippet in index.html as the only gtm.js loader (gtm.ts never injects it, to avoid duplicates); events reach the dataLayer whenever the GTM snippet is present, with or without consent, and Consent Mode decides what tags may store, so leads without cookie consent still count as cookieless conversions; page_context alone still requires analytics consent because the Google Tag counts unconsented page views); vendor tags live in GTM, never in code, so consent and PII allowlists stay in one place.
- registar-lead inserts only the columns in supabase/functions/_shared/valuation/lead-fields.ts (status, tokens, slug, dates and report data are server-owned), and src/lib/leads.ts fails to compile if LeadPayload gains a field missing from that list, because inserting the raw body let a forged request mark itself paid.
- Campaign attribution fields are whitelisted in supabase/functions/_shared/valuation/attribution.ts and re-validated server-side in registar-lead, so the browser and backend share one allowlist.
- Public page URLs (canonical, hreflang, sitemap, redirects) always end with a trailing slash, because Netlify serves prerendered folders at /<lang>/<page>/ and 301s the slashless form.

- Report short links (/<slug>) are rewritten to app.html by a single-segment `/:slug` rule placed before the geo `302!` redirects in public/_redirects, because geo-prefixing them sent users to /<lang>/<slug>, which is a real 404.
