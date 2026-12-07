# Uniintel marketing site

Single-page marketing website for **Uniintel**, which helps **specialty and multi-site ambulatory clinics** reclaim capacity on prior-auth packet prep, referral chase, and inbox triage — inside the EHR, portals, fax, and email they already run, with human checkpoints.

**Not in scope:** credentialing / payer enrollment, hospital enterprise platforms, telehealth brands, or generic “AI for any ops team” positioning.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

Configured as a **static export**. Output is written to `out/`.

## Deploy on Cloudflare (Workers Builds)

Your dashboard shows **Workers** settings (`npx wrangler deploy`), not classic Pages — that is why there is no “Build output directory” field.

Use these build settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Version command | `npx wrangler versions upload` (ok to leave) |
| Root directory | `/` |
| `NODE_VERSION` | `20` |

`wrangler.toml` serves the static export from `./out` via Workers Static Assets. Do **not** enable OpenNext / “Next.js on Cloudflare” — this project uses `output: "export"`.

### Easier alternative: Cloudflare Pages

Workers & Pages → **Create** → **Pages** → Connect `tushar2393/uniintel`:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |

## SEO, lead form, booking and analytics settings

Everything Tushar needs to fill in lives in `lib/site-config.ts`. An empty string means "off", so the site works as-is with all of them empty.

| Constant | What to put there | When empty |
| --- | --- | --- |
| `FORM_ENDPOINT` | Google Form `formResponse` URL, e.g. `https://docs.google.com/forms/d/e/<FORM_ID>/formResponse` | Form opens the visitor's email app (`mailto:`) |
| `FORM_ENTRIES` | The `entry.NNNNNNNNNN` name for each form question (see below) | Fields are sent under their own names (`fullName`, `workEmail`, ...) |
| `BOOKING_URL` | Google Calendar appointment page (or any booking link) | "Book a call" button is hidden |
| `GA4_MEASUREMENT_ID` | GA4 ID, `G-XXXXXXXXXX` | Google Analytics is not loaded |
| `CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics token | Beacon is not rendered |
| `GOOGLE_SITE_VERIFICATION` | `content` of the Search Console meta tag | No tag |
| `BING_SITE_VERIFICATION` | `content` of the Bing Webmaster `msvalidate.01` tag | No tag |

### Google Form as the form backend

1. Create a Google Form with 14 short-answer questions, one per field: full name, work email, clinic, role, number of sites, workflow interest, note, source page, utm_source, utm_medium, utm_campaign, utm_term, utm_content, referrer. The last 7 are filled automatically (attribution), so they can be optional.
2. Use **Get pre-filled link**, type any value into each question, and copy the link. Each `entry.NNNNNNNNNN=` in it is that question's field name.
3. Paste those names into `FORM_ENTRIES` in `lib/site-config.ts`.
4. Set `FORM_ENDPOINT` to the link's base URL with `/viewform` replaced by `/formResponse`.
Calculator and checklist email capture post to the same endpoint using placeholder values for the required name, clinic and role fields, so keep those question options (`Other`, `Prior-auth packet prep`, `Referral chase`) in the form. After a successful submit the visitor is sent to `/thanks`.
5. Submissions are sent with `fetch(..., { mode: "no-cors" })`, so the browser cannot read the response. A resolved request shows the thank-you state; a network failure shows an error with the email address.

### Events

`form_submit` (with `workflow_interest` and `role`), `cta_click_book_call`, `calculator_complete`, `checklist_download` and `generate_lead` (fired on `/thanks`; mark it as a GA4 key event) go to GA4 via `trackEvent` in `lib/analytics.ts`. A `lead_submitted` browser event (`window.addEventListener("lead_submitted", ...)`) also fires on every successful submit. Events from visitors who arrived from ChatGPT, Perplexity, Claude, Gemini or Copilot carry `ai_referral: true`.

### Drafts, articles and case studies

Articles (`lib/articles.ts`) and case studies (`lib/case-studies.ts`) are only built once published: `draft: false` (and, for case studies, `approvedInWriting: true`). `SHOW_DRAFTS=1 npm run build` builds the drafts as noindex pages for review; they never appear in the sitemap or listings. The route files `page.article.tsx` and `page.case.tsx` are enabled through `pageExtensions` in `next.config.ts` only when something is built, because static export rejects a dynamic route with no pages.

### Checklist PDF

`public/prior-auth-packet-checklist.pdf` is printed from `scripts/prior-auth-packet-checklist.html`. The items come from `packetChecklistItems` in `lib/tools.ts`; edit both and reprint if they change.

### Owner tasks outside the repo

- Cloudflare: redirect `http://` to `https://` (Always Use HTTPS) and 301 `www.uniintel.org` to the apex (Redirect Rule).
- Cloudflare: crawler policy (Content-Signal, AI and training bots) is owned by Cloudflare's managed robots.txt (Bot Preference Sync), which prepends its own block. Leave it on and change the Training setting there. The app's `app/robots.ts` only emits `User-agent: *`, `Allow: /` and the `Sitemap:` line, so do not add Content-Signal or per-bot rules to it.
- Google Search Console and Bing Webmaster Tools: verify the site (constants above) and submit `https://uniintel.org/sitemap.xml`.
- GA4: create a custom channel group "AI referrals" matching sources `chatgpt.com`, `chat.openai.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com`.

## Content and checks

Service pages live in `lib/services.ts` and specialty pages in `lib/specialties.ts`; each renders through a shared template (answer-first summary, problem, flow, what stays the same, metrics, FAQ with `FAQPage` schema, CTA). After `npm run build`, run `npm run verify:seo` to check titles (<= 60), descriptions (<= 155), one canonical and one h1 per page, JSON-LD validity, FAQ answer length (<= 80 words), summary length (40-60 words), no price mentions, and that the sitemap matches the indexable pages.

## Project structure

- `app/` — App Router entrypoints and global styles
- `components/marketing/` — landing page sections
- `components/site/` — shared header, footer, breadcrumbs, FAQ list and page templates (service and specialty pages)
- `components/ui/` — shared UI primitives
- `lib/` — site settings (`site-config.ts`), FAQ content, analytics helpers

## Offer (site copy)

- 45-minute workflow discovery → `mailto:tushar@uniintel.org`
- Paid pilot / throughput audit (pilot engagement — baseline hours and first sprint plan)
- Fixed-scope 4–6 week sprint on one queue (PA or referrals)
