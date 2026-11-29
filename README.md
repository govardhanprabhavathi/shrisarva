# Shri Sarva Boys & Girls PG — Website

Mobile-first, bilingual (**English + Kannada**) marketing website for **Shri Sarva Boys & Girls PG**, a PG and hostel for boys & girls opposite Tumkur University in Siddaganga Badavane, Tumakuru, Karnataka.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for Vercel deployment.

## Features

- **Single-source business data**: All PG facts, contacts, reviews, gallery items, FAQs, and `CONFIRM`/`TODO` flags live in [`lib/site.ts`](lib/site.ts).
- **Bilingual (EN / ಕನ್ನಡ)**: Persisted in `localStorage` via [`components/LanguageProvider.tsx`](components/LanguageProvider.tsx) and [`lib/i18n.ts`](lib/i18n.ts).
- **7 Pages**: Home (`/`), Rooms & Rent (`/rooms`), Amenities & Safety (`/amenities`), Gallery (`/gallery`), Location (`/location`), Reviews (`/reviews`), Contact / Book a Visit (`/contact`).
- **Conversion UX**: Sticky mobile bottom action bar (`Call`, `WhatsApp`, `Book Visit`), desktop floating WhatsApp button, enquiry form posting to `/api/enquiry` with honeypot validation and one-tap WhatsApp prefilled message.
- **Gallery & Lightbox**: Lazy-loaded WebP images via `next/image` with category filters and keyboard-accessible lightbox (`Esc`, `←`, `→`). Note: placeholder cards are used intentionally instead of misleading stock room photos until real photos are uploaded.
- **SEO**: Per-page metadata, Open Graph, canonical URLs, `sitemap.xml`, `robots.txt`, and `LodgingBusiness` JSON-LD schema.

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```

## Environment Variables (Optional / Recommended for Production)

Create `.env.local` locally or add these in **Vercel → Project Settings → Environment Variables**:

```env
# Canonical site URL used for sitemap.xml, robots.txt, and Open Graph metadata
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional: Email notifications for /api/enquiry via Resend (https://resend.com)
RESEND_API_KEY=re_xxxxxxxxx
ENQUIRY_TO_EMAIL=owner@example.com
ENQUIRY_FROM_EMAIL=enquiries@your-domain.com
```

> If `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` are not set, `/api/enquiry` validates submissions, logs them on the server, and returns the prefilled WhatsApp link so prospective residents/parents can message directly.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL` (and optional Resend variables) in Vercel Environment Variables.
4. Click **Deploy**.

## Owner Checklist (`TODO` & `CONFIRM` Items)

See [`OWNER_CHECKLIST.md`](OWNER_CHECKLIST.md) for the complete list of items to confirm with the PG owner before final launch.
