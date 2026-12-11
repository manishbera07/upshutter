# Upshutter

A Next.js App Router website for Upshutter, built with TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL` to the canonical site origin. For local work, use `http://localhost:3000`.
4. Run `npm run dev` and open `http://localhost:3000`.

The site can be explored without contact credentials. The contact endpoint validates requests but intentionally returns a configuration error instead of showing success until email delivery is configured.

## Contact email setup

Contact submissions are sent server-side through the Resend HTTP API. The API key is never sent to the browser.

Set these server environment variables:

- `RESEND_API_KEY`: Resend API key for the sending account.
- `CONTACT_TO_EMAIL`: verified business inbox that receives enquiries.
- `CONTACT_FROM_EMAIL`: sender address on a domain verified with Resend.

Set these public environment variables to display official details on the contact page:

- `NEXT_PUBLIC_CONTACT_EMAIL`: official enquiry email.
- `NEXT_PUBLIC_CONTACT_PHONE`: phone number including country code.
- `NEXT_PUBLIC_CONTACT_WHATSAPP`: international phone number using digits only.
- `NEXT_PUBLIC_BUSINESS_ADDRESS`: approved public business address.
- `NEXT_PUBLIC_SITE_URL`: canonical production origin used for metadata, JSON-LD, sitemap, and robots.

Do not commit `.env.local`, disclose the Resend key, or put secrets in `NEXT_PUBLIC_` variables. If email settings are missing or the provider is unavailable, the endpoint responds with an error and the form does not claim delivery.

Spam controls include payload bounds, required server-side validation, same-origin checking, and a honeypot field. Add an edge/WAF rate limit appropriate to the chosen deployment platform before production.

## Production checks

- `npm run lint`
- `npm run build`
- `npm start` to serve the production build locally

## Deploying on Vercel

Import `manishbera07/upshutter` in Vercel. Vercel detects the Next.js framework and uses `npm run build`; no custom `vercel.json` is required.

Add the variables from `.env.example` in the Vercel project settings. Set `NEXT_PUBLIC_SITE_URL` to the assigned production domain (and update it if a custom domain is connected). Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` as server-side environment variables to enable contact delivery. The contact form reports an error until these are configured.

Run `npm run lint` and `npm run build` before release. Review all copy, especially demo insights and legal templates, and configure deployment-level request rate limiting for the contact endpoint.

## Content and brand assets

Service and industry descriptions are maintained in `src/lib/content.ts`. Insight articles are explicitly labeled demo editorial and must be reviewed and approved before publication. Privacy and terms pages are editable templates, not legal advice; replace bracketed details and obtain qualified legal review.

The supplied logo is stored as `public/upshutter_white_transparent.png` and used unchanged in the shared header and footer with a transparent background. Replace contact fields with verified official details before launch.

## Final release checklist

- Configure official contact details.
- Configure and test Resend delivery using production environment variables.
- Review all copy, especially demo insights and legal templates.
- Set the canonical production URL and confirm generated canonical, sitemap, and robots URLs.
- Test navigation, keyboard access, mobile menu, each service route, and the contact form at desktop and mobile widths.
- Add deployment-level request rate limiting and verify monitoring/alerting for email delivery failures.
