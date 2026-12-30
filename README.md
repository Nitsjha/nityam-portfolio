# Nityam Jha — E-Commerce Growth Portfolio

Premium dark-mode portfolio built with Next.js App Router, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: canonical production origin.
- `NEXT_PUBLIC_GTM_ID`: Google Tag Manager container ID (optional).
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID (optional).
- `NEXT_PUBLIC_GSC_VERIFICATION`: Search Console HTML verification token (optional).

Set variables in Vercel → Project → Settings → Environment Variables for Production, Preview and Development as appropriate, then redeploy.

## Notes

- Performance dashboard values are illustrative highlights, not independently verified client case studies.
- The contact form opens a prefilled email draft using the visitor's mail application; it does not store or transmit submissions to a server.
- Resume PDF is generated with the browser print dialog. Choose Save as PDF and A4 paper.
- Replace the NJ monogram with a portrait later in `app/page.tsx` (hero dashboard area); the current component is intentionally image-free.
