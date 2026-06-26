# India Battery International Show 2026 — Official Website

**Event:** India Battery International Show 2026  
**Dates:** 02–03–04 October 2026  
**Venue:** Auto Cluster Exhibition Center, Chinchwad, Pimpri-Chinchwad, Pune, India  
**Organiser:** Futurex Trade Fair & Events Pvt. Ltd.  
**Domain reference:** batteryindiaexpo.com

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` configuration)
- **Fonts:** Syne (headings) + Inter (body) via `next/font/google`
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React
- **Utilities:** clsx + tailwind-merge

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in real values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production domain (used for canonical URLs, sitemap, OG tags) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID |
| `FORM_WEBHOOK_URL` | Webhook endpoint for form submissions (CRM, Zapier, Make, etc.) |
| `CONTACT_EMAIL` | Email address for server-side form notification |
| `NEXT_PUBLIC_BROCHURE_URL` | Public URL of the downloadable brochure PDF |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID (optional) |
| `NEXT_PUBLIC_LI_PARTNER_ID` | LinkedIn Insight Tag partner ID (optional) |

---

## Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm run start

# Deploy to Vercel (recommended)
# Connect the ibis2026/ folder as the Vercel project root
# Set environment variables in Vercel dashboard
```

---

## Where to Replace Assets

### Logo
- **File:** `/public/logo/logo.svg` (or `.png`)
- **Used in:** `components/layout/Header.tsx` and `components/layout/Footer.tsx`
- Replace the `<div className="w-10 h-10 bg-brand-red ...">IB</div>` placeholder with `<Image src="/logo/logo.svg" ... />`

### Hero Image
- **Folder:** `/public/images/hero/`
- **Used in:** `components/sections/HeroSection.tsx`
- Look for the comment `/* PLACEHOLDER */` and replace the gradient div with `<Image>`

### Gallery Images
- **Folder:** `/public/images/gallery/`
- **Used in:** `app/page.tsx` (gallery section) and `app/gallery/page.tsx`
- Named placeholder cards are marked in code — replace each div with `<Image>`

### Event Brochure PDF
- **Path:** `/public/brochures/india-battery-international-show-2026.pdf`
- Also set `NEXT_PUBLIC_BROCHURE_URL` in `.env.local`
- Used in `components/forms/BrochureDownloadForm.tsx`

### OG Image
- **File:** `/public/og-image.jpg` — 1200×630px
- Used as default Open Graph image across all pages

---

## Where to Update Event Details

**Single source of truth:** `lib/constants/event.ts`

Update this file only when official event information changes:
- Event name, dates, venue, organiser
- Contact persons, phones, emails, WhatsApp links
- Safe stats (only non-invented values)

All 21 pages and every component import from this file. **Never hardcode event details anywhere else.**

---

## Where to Update Other Content

| Content | File |
|---|---|
| Navigation links + CTA labels | `lib/constants/navigation.ts` |
| Exhibitor categories + stall sizes | `lib/constants/exhibitors.ts` |
| Visitor categories | `lib/constants/visitors.ts` |
| Sponsorship tiers | `lib/constants/sponsors.ts` |
| FAQs | `lib/constants/faqs.ts` |
| Page metadata (title, description) | Each `app/*/page.tsx` — `generatePageMetadata()` call |

---

## Where to Connect Forms

Form submissions are handled by Server Actions in `lib/actions/submit-form.ts`.

To connect to an external service:
1. Set `FORM_WEBHOOK_URL` in `.env.local` to any webhook URL (Zapier, Make, n8n, Google Sheets App Script, your CRM API, etc.)
2. The action will POST a JSON payload: `{ formType, submittedAt, ...formFields }`
3. For email notifications, add your email sending logic inside `submitToWebhook()` or alongside it

For Google Sheets integration, use a Google Apps Script Web App as the webhook URL.

---

## Where to Add Analytics

Analytics stubs are in `lib/utils/analytics.ts`. Uncomment and fill in tracking calls when you have GTM or GA4 set up:

```ts
// In analytics.ts — uncomment and fill:
window.dataLayer?.push({ event: 'form_submit', form_type: formType });
```

For GTM: add your GTM ID to `.env.local` as `NEXT_PUBLIC_GTM_ID` and inject the GTM script in `app/layout.tsx`.

---

## Page Structure (Phase 1 — Live)

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About the Show |
| `/why-pune` | Why Pune |
| `/exhibit` | Exhibit landing |
| `/exhibit/why-exhibit` | Why Exhibit |
| `/exhibit/exhibitor-profile` | Exhibitor Profile |
| `/exhibit/book-stall` | Book a Stall (form) |
| `/visit` | Visit landing |
| `/visit/visitor-profile` | Visitor Profile |
| `/visit/register` | Visitor Registration (form) |
| `/sponsor` | Sponsor (form) |
| `/download-brochure` | Brochure Download (gated form) |
| `/contact` | Contact (form) |
| `/faqs` | FAQs |
| `/privacy-policy` | Privacy Policy |
| `/terms-conditions` | Terms & Conditions |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | Auto-generated robots |

**Future pages to build:** Floor Plan, Startup Zone, Investor Connect, Awards, Exhibitor Directory, Media, Travel & Venue.

---

## SEO Notes

- Every page has a unique `<title>` and `<meta description>` via `generatePageMetadata()`
- JSON-LD Event schema and Organisation schema are injected globally in `app/layout.tsx`
- Breadcrumb schema is included on inner pages via `components/seo/BreadcrumbSchema.tsx`
- FAQ schema is on `/faqs` via `components/seo/FAQSchema.tsx`
- `sitemap.xml` auto-generates from `app/sitemap.ts`
- `robots.txt` auto-generates from `app/robots.ts`
- Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying

---

## Content Rules (Do Not Violate)

- **Event name** must always be: `India Battery International Show 2026`
- **No** "Battery India Expo" as the event name anywhere
- **No** invented statistics (visitor count, exhibitor count, country count)
- **No** fake sponsor logos or fake testimonials
- **No** government support claims (MNRE, state bodies) without official documentation
- **Legal review recommended** before publishing Privacy Policy and Terms & Conditions pages
- All placeholder content is marked with `/* PLACEHOLDER */` comments in the code

---

## Future Upgrades

- [ ] Add Framer Motion animations (install: `npm install framer-motion`)
- [ ] Connect forms to CRM or Google Sheets via `FORM_WEBHOOK_URL`
- [ ] Replace all `/* PLACEHOLDER */` image divs with real event photos
- [ ] Upload brochure PDF and set `NEXT_PUBLIC_BROCHURE_URL`
- [ ] Build future pages (see list above)
- [ ] Add Exhibitor Directory with search/filter when data is available
- [ ] Set up GA4 / GTM and fill in `lib/utils/analytics.ts`
- [ ] Add WhatsApp Business API integration for instant lead notifications
- [ ] Replace IB logo placeholder with actual SVG logo file

---

## Contact (Event Team)

**Nidhi Sharma** — +91 98718 39040 — nidhi@futurextrade.com  
**Nashra Ahmad** — +91 92667 27580 — sales@futurextrade.com
