# ABC Cars — Luxury Event Cars in Tiruchirappalli (Trichy)

🌐 **Live site: [www.abccars.in](https://www.abccars.in)**

Marketing website for **ABC Cars**, a luxury car rental service for events
(weddings, corporate events, VIP services, birthdays & celebrations) based in
Tiruchirappalli (Trichy), Tamil Nadu, India.

## Tech stack

- **Next.js 16** (App Router) with **static export** (`output: "export"`)
- **Tailwind CSS v4** + shadcn/ui
- **Framer Motion** (`motion`) for scroll animations
- Plain `<img>` assets for static-host compatibility

## Hosting

- **Live:** [www.abccars.in](https://www.abccars.in) — hosted on **Cloudflare Pages**
  (apex `abccars.in` 301-redirects to `www`)
- Source backup: this GitHub repository

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & deploy

```bash
npm run build                                            # emits static site to out/
npx wrangler pages deploy out --project-name=abc-cars --branch=main
```

## Project layout

- `src/app/` — pages, layout, global styles, favicon
- `src/components/site/` — all homepage sections (Header, Hero, Fleet, Add-ons, etc.)
- `src/lib/site.ts` — central business config (name, phone, WhatsApp, email, address, services)
- `public/fleet/` — fleet & add-on photos
