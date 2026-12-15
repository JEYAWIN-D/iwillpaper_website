# IWill Paper Products — Corporate Website

Production-ready, multi-page corporate website for **IWill Paper Products** (Hosur, Tamil Nadu — established February 2002), engineered for procurement managers, packaging engineers, and OEM buyers across South India.

---

## 1. Tech Stack

- **Framework:** Next.js 14 (App Router, SSR/SSG) + TypeScript
- **Styling:** Tailwind CSS with custom CSS design tokens (`styles/tokens.css`)
- **Typography:** `Fraunces` (editorial serif) & `Manrope` (clean grotesk) loaded via `next/font/google` with `display: 'swap'`
- **Motion & Scroll:** Framer Motion, GSAP (`ScrollTrigger`), and Lenis smooth scrolling (all respecting `prefers-reduced-motion`)
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers/zod`)
- **Email Delivery:** Resend SDK & Nodemailer (SMTP) via `/api/quote`
- **Image Optimization:** `next/image` (AVIF/WebP) + Sharp batch script (`scripts/optimize-images.mjs`)

---

## 2. Site Map & Routes (41 Generated Pages)

| Route | Purpose |
| --- | --- |
| `/` | 11-section editorial Home page (Hero + 3D lid preview, Proof Strip, Asymmetric Product Bento, Why IWill, Interactive Industry Tabs, GSAP Scroll-Linked Process Timeline, Finishing Before/After Slider, Client Marquee, Testimonial Slot, Quote CTA Band, Footer) |
| `/about` | Company story (est. Feb 2002), Vision, Mission, Quality Policy, and Core Values |
| `/products` | Overview of all 11 product lines grouped by category + FAQ schema |
| `/products/[slug]` | 11 dedicated product pages (`printed-duplex-boxes`, `corrugated-boxes`, `hand-made-board-boxes`, `straw-board-boxes`, `corrugated-partitions`, `punched-foam-materials`, `paper-carry-bags`, `tags`, `posters`, `catalogs`, `header-cards`) with specs table, use cases, FAQs, `Product` JSON-LD, and prefilled Quote Form |
| `/industries` | Overview of sectors served |
| `/industries/[slug]` | 6 dedicated industry pages (`watch`, `automotive`, `textiles-apparel`, `pharmaceuticals`, `electrical-engineering`, `food-dairy`) |
| `/capabilities` | Multi-colour offset printing, lamination, hot foil stamping, UV/spot UV, die-cutting, and pasting |
| `/quality` | 4-stage inspection workflow and certification placeholder |
| `/clients` | Sector credentials (or named client list once `showClientNames` is enabled) |
| `/gallery` | Visual showcase of product & finishing frames |
| `/blog` & `/blog/[slug]` | 6 technical packaging guides (duplex vs corrugated, automotive ply selection, foil vs UV, watch packaging, artwork prep, pharma requirements) |
| `/contact` & `/contact/thank-you` | Direct contact channels, embedded map, and full Quote Form with file upload |
| `/style-guide` | Live design token, typography, button, and custom SVG icon reference |
| `/sitemap.xml` & `/robots.txt` | Dynamic XML sitemap and crawler rules |
| `/api/quote` | `POST` endpoint for quote submissions with spam protection and email delivery |

---

## 3. Project Structure

```text
├── app/
│   ├── api/quote/route.ts       # Quote form backend (Resend / Nodemailer + spam guard)
│   ├── about/page.tsx
│   ├── blog/                    # Blog index + 6 [slug] technical articles
│   ├── capabilities/page.tsx
│   ├── clients/page.tsx
│   ├── contact/                 # Contact & Quote page + thank-you confirmation
│   ├── gallery/page.tsx
│   ├── industries/              # Industries overview + 6 [slug] pages
│   ├── products/                # Products overview + 11 [slug] pages
│   ├── quality/page.tsx
│   ├── style-guide/page.tsx
│   ├── globals.css
│   ├── layout.tsx               # Root layout, fonts, Header, Footer, MobileStickyBar, Org JSON-LD
│   ├── page.tsx                 # 11-section Home page
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── forms/QuoteForm.tsx      # Reusable React Hook Form + Zod quote form
│   ├── home/                    # Modular Home page sections
│   ├── icons/IndustrialIcons.tsx# 6 custom line SVG icons
│   ├── layout/                  # Header, Footer, PageHero, MobileStickyBar
│   ├── motion/                  # SmoothScroll (Lenis), Reveal, ImageMaskReveal
│   └── ui/                      # MagneticButton, ProductCursor
├── content/
│   ├── site.config.ts           # Single source of truth for facts, contact, stats & PLACEHOLDERS
│   ├── products.ts              # 11 products, specs, FAQs, SEO metadata
│   ├── industries.ts            # 6 industry pages & FAQs
│   └── blog.ts                  # 6 starter technical articles
├── docs/
│   └── PHOTOGRAPHY_SHOT_LIST.md # Studio & factory photography specification
├── lib/
│   └── seo.ts                   # Metadata & JSON-LD builders (Organization, Product, FAQ, Breadcrumb)
├── public/images/               # Studio placeholder SVGs (replace with optimized photos)
├── scripts/
│   ├── generate-placeholders.mjs
│   └── optimize-images.mjs      # Sharp pipeline: raw photos -> AVIF/WebP/JPEG + blur placeholders
├── styles/
│   └── tokens.css               # CSS custom properties (Refined Industrial Craft palette)
├── .env.example
├── next.config.mjs
├── package.json
└── tailwind.config.ts
```

---

## 4. Prerequisites

- **Node.js** `18.18+` or `20+` / `22+` / `24+` (tested on Node `v24.17.0`)
- **npm** `9+` (tested on npm `10.9.0`)
- **Internet access** during `npm install` and `npm run build` (required for `next/font/google` to download `Fraunces` and `Manrope` at build time)

---

## 5. How to Run Locally

### Step 1: Install dependencies
```bash
npm install
```

### Step 2: Configure environment variables
Copy `.env.example` to `.env.local` and fill in your values:
```bash
# Windows PowerShell
Copy-Item .env.example .env.local

# macOS / Linux
cp .env.example .env.local
```

Available variables in `.env.local`:
- `NEXT_PUBLIC_SITE_URL` — Live domain (e.g., `https://www.iwillpaperproducts.com`) used for canonical URLs, Open Graph tags, and `sitemap.xml`.
- **Email Option A (Resend):** Set `RESEND_API_KEY`, `QUOTE_FROM_EMAIL`, and `QUOTE_ADMIN_EMAIL`.
- **Email Option B (SMTP / Nodemailer):** Leave `RESEND_API_KEY` unset (or placeholder) and configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, and `SMTP_PASS`.
- *Note:* If neither Resend nor SMTP credentials are configured, `/api/quote` runs in safe development mode—validating the form and logging the reference ID to the server console without failing.

### Step 3: Start the development server
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

---

## 6. Available NPM Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Next.js development server at `http://localhost:3000` |
| `npm run typecheck` | Runs TypeScript compiler check (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint (`next lint`) |
| `npm run build` | Builds optimized production bundle (requires network for Google Fonts) |
| `npm run start` | Runs the compiled production server locally after `npm run build` |
| `npm run optimize-images` | Converts master photos in `assets/raw-photos/` into responsive AVIF, WebP, and JPEG variants in `public/images/optimized/` |

---

## 7. Updating Content, Photography & Placeholders

> **Representative Photography Note:** AI-generated images are representative only and should be replaced with real factory and product photographs when available. Never caption representative AI images as *"our factory"*.

Before going live, review `content/site.config.ts`. Every unverified detail is tracked in the `PLACEHOLDERS` array (`PH-01` through `PH-10`):

1. **Address (`PH-01`):** Update `siteConfig.contact.address` with the confirmed Hosur factory address.
2. **Email (`PH-02`):** Replace `enquiry@iwillpaperproducts.example` with the live business-domain email.
3. **WhatsApp (`PH-03`):** Update `siteConfig.contact.whatsappNumber` & `whatsappHref`.
4. **Google Maps (`PH-04`):** Insert your verified Google Business Profile link and Maps embed URL.
5. **Client Names (`PH-05`):** Keep `siteConfig.clients.showClientNames = false` until written approval is obtained from listed clients.
6. **Certifications, Capacity, Machinery, Team Size (`PH-06`, `PH-07`):** Update `siteConfig.placeholders` with verified figures.
7. **MOQ (`PH-08`):** Update `specs.moq` in `content/products.ts` for each product.
8. **Testimonial (`PH-09`):** Update `siteConfig.testimonial` with a verified client quote.
9. **Photography (`PH-10`):** Follow `docs/PHOTOGRAPHY_SHOT_LIST.md`, place master photos (min `3840px` hero, `2400px` products) in `assets/raw-photos/`, run `npm run optimize-images`, and update image paths in `content/products.ts`, `content/industries.ts`, and Home components.

---

## 8. Deploying to Production

### Option A: Vercel (Recommended)
1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project in Vercel, add the environment variables from `.env.example`, and deploy.

### Option B: VPS / Self-Hosted Node.js
```bash
npm install
npm run build
npm run start
```
Put Nginx or Caddy in front as a reverse proxy with HTTPS enabled, forwarding traffic to port `3000`.
