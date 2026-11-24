# Valuation core — single source of truth

Everything in this folder is shared by **both** runtimes:

- the Supabase edge functions (Deno) — via relative `./file.ts` imports;
- the React website (Vite) — via the `@core/*` alias declared in
  `vite.config.ts` and `tsconfig.app.json`.

It used to be copy-pasted into `src/lib/`, and the two copies drifted.
Do not copy it again: edit here and both sides update.

## Rules

- **Deno-compatible only.** Explicit `.ts` extensions on every relative import.
  No `@/` aliases, no JSX, no Node built-ins.
- **Browser-safe.** No `Deno.env`, no `npm:` imports, no secrets.
  The two exceptions below are edge-function-only and are never imported by the
  website: `report-pdf.ts` (`Deno.env`) and `valuation-email.ts` (`npm:`).

## Map

| File | Role |
| --- | --- |
| `valuation.ts` | Multiples-based valuation engine (`calcularValuation`). |
| `dcf.ts` | Discounted cash-flow engine + WACC build-up. |
| `report-data/` | Turns a lead row into the frozen `ReportData` document model (`index.ts` entry point, shared `context.ts`, one builder per report section in `sections/`). |
| `report-data/translate.ts` | Maps engine-generated PT texts (adjustments, confidence, EBITDA lines, DCF) to the report language. |
| `report-i18n/` | PT/EN/ES dictionaries + locale-aware formatters. |
| `attribution.ts` | Campaign attribution fields (UTM/click IDs), shared by the browser capture and `registar-lead` validation. |
| `timeline.ts` | Process timeline shown in the report and on the site. |
| `meeting-slots.ts` | Meeting-request rules (earliest day = 2 business days ahead in Lisbon time, fixed PT holidays, 60-day window, 09:00–20:00 slots, email/phone checks), shared by the meeting form on `/contact` (and the home contact section) and `pedido-reuniao`. |
| `investor-profile.ts` | Investor-profile options (investor type, sectors, target EBITDA ranges, geography, stake) and validators, shared by the investor form on `/buy-side` and `registo-investidor`. |
| `report-slug.ts` | Readable public report slugs (`empresa-abcd`). |
| `report-schedule.ts` | When the report email is dispatched. |
| `cors.ts` | Shared CORS headers + `json()` helper (edge only). |
| `valuation-email.ts` | Sends the six valuation/payment emails via the email templates (edge only). |
| `report-pdf.ts` | Optional PDF generation hook, currently a no-op (edge only). |
