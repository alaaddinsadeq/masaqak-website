# MASAQAK (مساقك) Website

Static, bilingual (Arabic RTL primary + English LTR), mobile-first marketing website for **MASAQAK (مساقك للخدمات والاستشارات الطلابية)** in Malaysia.

Built with **Astro** (zero database, zero authentication, zero server-side backend, minimal JavaScript) and configured for **Netlify**.

## Routes

Every public page exists symmetrically in Arabic (`/ar/`) and English (`/en/`):

- `/` → redirects to `/ar/` (302 via `netlify.toml` + HTML fallback)
- `/ar/` · `/en/` — Home
- `/ar/about/` · `/en/about/` — About MASAQAK, logo symbolism & brand voice
- `/ar/services/` · `/en/services/` — Services overview
- `/ar/services/admissions/` · `/en/services/admissions/` — Admission & Registration
- `/ar/services/consultancy/` · `/en/services/consultancy/` — Student Consulting
- `/ar/services/student-services/` · `/en/services/student-services/` — Student Services
- `/ar/faq/` · `/en/faq/` — Frequently Asked Questions
- `/ar/contact/` · `/en/contact/` — Contact & client-side inquiry message builder
- `/ar/privacy/` · `/en/privacy/` — Privacy & transparency notice
- `/404.html` — Custom bilingual 404 page (`noindex`)
- `/sitemap.xml` — Bilingual XML sitemap with `hreflang` alternates
- `/robots.txt` — Crawler instructions (includes `Sitemap:` once `PUBLIC_SITE_URL` is set)

## Brand Assets & Typography Notes

- **Official logos**: Copied unmodified from the MASAQAK Google Drive brand kit (`01-Logo/*/SVG/`) into `public/brand/` and used across light, dark, and favicon contexts respecting minimum widths and clear space.
- **Colors**: Exact brand palette tokens in `src/styles/global.css` (`#0B3A48`, `#FF7038`, `#C9470F`, `#FFF4E8`, `#FFFFFF`).
- **Fonts**:
  - `IBM Plex Sans Arabic` (400/500/600/700) — Official OFL font files from Drive (`public/fonts/`).
  - `Montserrat` (400/500/600/700) — Official OFL font files from Drive (`public/fonts/`).
  - **Arabic Display Headings substitution**: `Thmanyah Serif Display Black` forbids redistribution/self-hosting/CDN bundling in its official license (`font.thmanyah.com/licenses`). **`El Messiri` (700, SIL OFL)** is self-hosted locally via `@fontsource/el-messiri` as a legally licensed editorial alternative. If MASAQAK obtains an official webfont license for Thmanyah later, swap `--font-ar-display` in `src/styles/global.css`.
- **Editorial photographs**: Generated specifically to harmonize with MASAQAK's Petrol Teal, Cream, and Terracotta palette (no text, no stock clichés, no unrelated logos) and stored in `src/assets/` for automatic Astro WebP optimization.

## Environment Variables (Required Before Live Launch)

No fake phone numbers, emails, domains, or social handles are hardcoded. Configure these **public** variables in Netlify (**Site configuration → Environment variables**) or a local `.env` file (see `.env.example`):

| Variable | Purpose | Example |
|---|---|---|
| `PUBLIC_SITE_URL` | Enables absolute canonical URLs, `hreflang`, OG URLs, JSON-LD, and `Sitemap:` in `robots.txt` | `https://masaqak.my` |
| `PUBLIC_WHATSAPP_NUMBER` | Enables live WhatsApp links & prefilled inquiry sending (digits only, no `+`) | `60123456789` |
| `PUBLIC_PHONE_DISPLAY` | Displays phone link on Contact & Footer | `+60 12-345 6789` |
| `PUBLIC_CONTACT_EMAIL` | Enables `mailto:` links & prefilled email button | `hello@masaqak.my` |
| `PUBLIC_INSTAGRAM_URL` | Verified Instagram URL | `https://instagram.com/...` |
| `PUBLIC_LINKEDIN_URL` | Verified LinkedIn URL | `https://linkedin.com/...` |
| `PUBLIC_FACEBOOK_URL` | Verified Facebook URL | `https://facebook.com/...` |
| `PUBLIC_X_URL` | Verified X URL | `https://x.com/...` |
| `PUBLIC_TIKTOK_URL` | Verified TikTok URL | `https://tiktok.com/...` |

**Note**: Never place secrets in `PUBLIC_*` variables.

## Local Development & Build

```bash
npm install
npm run dev      # http://127.0.0.1:4321
npm run check    # TypeScript & Astro diagnostics
npm run build    # Type check + static production build into dist/
npm run preview  # Preview dist/ locally
```

## Netlify Deployment

`netlify.toml` is preconfigured with:
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22`
- Root redirect: `/` → `/ar/` (`302`)
- Security headers & long-lived caching for `/fonts/*` and `/_astro/*`
- **No SPA catch-all redirect**, so real static routes and `/404.html` return proper HTTP status codes.
