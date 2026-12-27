# Zarkar by Javed — Premium Pakistani Custom Couture

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in values (all optional)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Project layout

- `app/` routes: `/`, `/about`, `/collections`, `/collections/[slug]`, `/custom-couture`, `/journal`, `/journal/[slug]`, `/contact`, `/api/inquiry`, `sitemap.xml`, `robots.txt`
- `components/` reusable UI (Header, Footer, CustomOrderForm, ContactForm, WhatsAppButton, FashionGallery, CollectionCard)
- `data/` configurable content: `site.ts` (business info, nav), `collections.ts`, `journal.ts`
- `lib/` validation (shared client/server), WhatsApp message builder, analytics helper
- `public/images/` organised brand photography
  - `logo/` original Zarkar by Javed logo (used unmodified)
  - `outfits/` full-outfit photographs (collections, editorial)
  - `craftsmanship/` embroidery and material close-ups
- `assets-original/` untouched copies of the uploaded ZIP contents (not served)

## Image categorisation

Images were grouped by visual content only. Occasion assignments in `data/collections.ts` are suggestions. Brand should verify them before launch. The first four images from the uploaded ZIPs were Digital Marketing project screenshots, not brand photography, so they were excluded from the site.

## Order flow (honest behaviour)

1. Customer fills in the custom outfit form. Client and server both validate.
2. `POST /api/inquiry` validates, sanitises and saves the inquiry to the database (`CustomOrder` or `ContactMessage`). If saving fails, the response says `status: "prepared"` and the customer can still send it on WhatsApp. No email is sent.
3. The customer sees a success message and reviews the message.
4. Customer taps **Confirm Inquiry on WhatsApp** (prefilled `https://wa.me/923105635166?text=…`) or **Continue on Instagram**.
5. Final pricing, availability, timeline and confirmation happen in the WhatsApp conversation.

Reference images are selected in the browser but are not uploaded to the server. Customers are told to attach them in WhatsApp.

## Integrating a backend (optional, not yet configured)

To store or email inquiries, add a provider in `app/api/inquiry/route.ts` after validation, for example:

- Email: Resend, SendGrid or SMTP. Store `RESEND_API_KEY` (server-only, no `NEXT_PUBLIC_` prefix).
- Database: Supabase, Postgres or similar. Store credentials server-side only.
- Only then should the success copy be changed to say the inquiry was "received".

Add rate limiting (for example Upstash) before production traffic arrives.

## Newsletter

`components/Newsletter.tsx` is a marked placeholder and does not collect emails. Connect Mailchimp, Brevo or similar through a server route with secret keys before enabling a form.

## Analytics & conversion events

Set `NEXT_PUBLIC_GA_ID` and/or `NEXT_PUBLIC_GTM_ID`. Events pushed to `window.dataLayer` (and `gtag` when present):

`whatsapp_click`, `custom_inquiry_submit`, `instagram_click`, `collection_view`, `main_cta_click`, `contact_form_submit`.

## SEO

Per-page metadata, canonical URLs, Open Graph, `sitemap.ts`, `robots.ts`. Set `NEXT_PUBLIC_SITE_URL` to the production domain before launch.

## Placeholders to replace before launch

- Production domain (`NEXT_PUBLIC_SITE_URL`)
- Instagram handle and URL
- Business email, address, location
- Designer name, portrait and biography (About page)
- Journal drafts: approval and final copy
- Collection descriptions and any occasion assignments

## Deployment

Deploy to Vercel or any Node host. Set the environment variables from `.env.example` in the host dashboard.

## Database (Supabase + Prisma)

Forms save through `lib/save.ts`. Set `DATABASE_URL` and `DIRECT_URL` in `.env.local` and in the host dashboard. Tables were created from `prisma/schema.prisma`. View entries in the Supabase Table Editor, and keep Row Level Security enabled on every table. There is no rate limiting, admin dashboard, image upload or email sending yet.
