<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Giandri/cvalfatihpratama/main/public/assets/brand/logo-icon.png">
    <img src="https://raw.githubusercontent.com/Giandri/cvalfatihpratama/main/public/assets/brand/logo-icon.png" width="90" alt="CV Al-Fatih Pratama logo">
  </picture>
</p>

<h1 align="center">CV Al-Fatih Pratama — Company Profile Website</h1>

CV Al-Fatih Pratama is a mining services company based in Pangkalpinang, Bangka Belitung, Indonesia. The company provides mining document services (exploration studies, feasibility studies, reclamation plans, SMKP audits, and environmental documents) and field engineering services (exploration and geotechnical drilling, surveys, mapping, and reclamation). This repository contains its company profile website: a single-page home and detail routes for company background, services, experts, clients, projects, field gallery, legality, and contact.

The site is statically rendered with Next.js and has no backend. Every page is generated from local content modules in `src/content/`, assets in `public/assets/`, and no database, CMS, account, or API route.

The frontend is Next.js 16 (App Router) with React 19 and TypeScript. Styling uses Tailwind CSS v4 and shadcn/ui. Motion uses Framer Motion and Lenis.

<p align="center">
  <a href="https://github.com/Giandri/cvalfatihpratama">
    <img src="https://img.shields.io/badge/GitHub-cvalfatihpratama-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub repository">
  </a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Framer_Motion-15-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion 15">
  <img src="https://img.shields.io/badge/Lenis-1.3-111111?style=flat-square" alt="Lenis 1.3">
  <img src="https://img.shields.io/badge/shadcn%2Fui-radix--nova-000000?style=flat-square&logo=shadcnui&logoColor=white" alt="shadcn/ui radix-nova">
  <img src="https://img.shields.io/badge/Lucide-Icons-F56565?style=flat-square&logo=lucide&logoColor=white" alt="Lucide icons">
  <a href="https://github.com/Giandri/cvalfatihpratama">
    <img src="https://img.shields.io/github/stars/Giandri/cvalfatihpratama?style=social" alt="GitHub Repo stars">
  </a>
</p>

![CV Al-Fatih Pratama homepage with full-bleed hero, navigation, and call to action](docs/screenshots/home-desktop.png)

## Key Capabilities

- **Static and content-driven:** Every section, list, card, and page is rendered from typed modules in `src/content/`. There is no backend, database, CMS, or API route. Content stays in one place and components stay presentational.
- **Statically prerendered content:** Every page is prerendered at build time from typed modules in `src/content/` (`○ Static`). Async content getters in `src/lib/content-cache.ts` (`getLegalityContent`, `getGalleryContent`, `getServicesContent`, `getExpertsContent`, `getProjectsContent`, `getClientsContent`) keep call sites uniform. Next.js Cache Components (`cacheComponents`, `partialPrefetching`, `'use cache'`) are intentionally **disabled**: not fully supported on Cloudflare Workers yet (requests could hang with error 1101).
- **Home plus detail routes:** One-page home with hero, about, vision & mission, expertise, services, experts, legality, and FAQ; detail pages for `/tentang`, `/layanan`, `/klien`, `/project`, `/galeri`, `/legalitas`, and `/kontak`. Legacy `/visi-misi` and `/tenaga-ahli` permanently redirect into `/tentang`.
- **Lightweight dotted backgrounds:** The Bidang Keahlian section uses a pure CSS radial-gradient dot pattern (masked fade, no canvas or JS). Where animated dotted glow is kept (Hero, PageIntro), `DottedGlowBackground` runs at 30fps on a 1× canvas, replaces per-dot `shadowBlur` with a second halo pass, pauses offscreen or in hidden tabs via `IntersectionObserver`/`visibilitychange`, pauses when hidden by opacity, and skips animation entirely under `prefers-reduced-motion`.
- **Signature motion system:** Liquid bubble page-transition curtain (two ink panels with goo filter and animated logo), Lenis smooth scroll synchronized on route change, scroll reveals, animated stat counters, and a hero that expands full-bleed on load then shrinks into its card on scroll. Every animation respects `prefers-reduced-motion`, and content stays visible without JavaScript.
- **Services with clear tabs:** On the home page, two service categories (Dokumen Pertambangan — 11 services; Kegiatan Keteknikan — 9 services) switch through keyboard-accessible tabs with an active image and item cards. Mobile shows the tabs as a two-column grid.
- **Clients and official logos:** `/klien` shows a marquee of 10 clients with official compressed logos (Timah, Timah Investasi Mineral, PP Presisi, Alter Abadi, Aneka Kaoline Utama, Kaolindo Sakti Perkasa, Kaolin Belitung Utama, Nippindo Kaolin Abadi, Trimitra Bangka Utama, Putera Sarana Shakti) on a lime band, followed by the full 64-client list with the first 10 visible and an underlined expand toggle.
- **Legal documents with PDF reader:** `/legalitas` lists Akta Pendirian, Akta Perubahan, and NPWP as plain text, then NIB and SIUJP as expandable cards. Expanding a card opens a PDF reader (iframe) for `public/assets/docs/nib.pdf` (3 pages) or `siujp.pdf` (5 pages). On mobile the reader is an inset full-height card with a slim top bar.
- **PDF-derived field gallery:** `/galeri` displays 19 field documentation photos arranged exactly like the PDF profile spreads (pages 009–012) — rows share a height, columns follow each photo's native aspect ratio, and no photo is cropped.
- **Get in Touch without a backend:** `/kontak` pairs contact details with a message form (Nama, Email, No. WhatsApp, Pesan). Submitting composes a pre-filled message and opens either WhatsApp (`wa.me`) or the visitor's email app (`mailto:`); nothing is stored on a server.
- **Cookie preferences you can reopen:** A cookie consent banner asks on the first visit (Wajib and Analitik categories) and stores the choice in `localStorage`. A **Pengaturan Cookie** button in the footer reopens the banner so preferences can be changed later.
- **Responsive and accessible:** Layouts are checked from 360px mobile up to 1440–1536px desktop without horizontal overflow. Active navigation uses `aria-current`, controls are keyboard operable, dialogs close with Escape/outside click, and images have Indonesian alt text.

## Screenshots

<p align="center">
  <img src="docs/screenshots/home-desktop.png" alt="CV Al-Fatih Pratama homepage on desktop with full-bleed hero" width="85%">
</p>

<p align="center">
  <img src="docs/screenshots/home-mobile.png" alt="CV Al-Fatih Pratama homepage on a phone" width="280">
</p>

## Pages

| Route | Contents |
| ----- | -------- |
| `/` | Hero, Tentang Kami, Visi & Misi + stats, Bidang Keahlian, Layanan Kami tabs, Tenaga Ahli (grid on desktop, horizontal card carousel on mobile), Legalitas ringkas, FAQ |
| `/tentang` | Company profile text with team photo, `#visi-misi`, and `#tim-ahli` with all 5 experts |
| `/layanan` | 11 mining document services and 9 field engineering services |
| `/klien` | 10-logo marquee and the 64-client list (10 shown first, expandable) |
| `/project` | 6 project scopes (documents and engineering) |
| `/galeri` | 19 documentation photos in PDF spread arrangement |
| `/legalitas` | Text details for Akta Pendirian, Akta Perubahan, NPWP; PDF reader cards for NIB and SIUJP |
| `/kontak` | Get in Touch message form, address, phone, email, WhatsApp, LinkedIn |
| `/visi-misi` | Permanent redirect to `/tentang#visi-misi` |
| `/tenaga-ahli` | Permanent redirect to `/tentang#tim-ahli` |

`sitemap.ts` and `robots.ts` are generated from the same route list. A custom `not-found` page handles unknown routes.

## Content & Assets

All copy and data live in `src/content/`:

| File | Data |
| ---- | ---- |
| `company.ts` | Company profile, vision, missions, 5 legality entries (with `image` and optional `pdf`), contact channels |
| `home.ts` | Home section copy and CTAs |
| `nav.ts` | Navigation items and the `HUBUNGI KAMI` CTA |
| `services.ts` | Service groups, images, and item lists |
| `experts.ts` | 5 expert profiles and compressed photos |
| `clients.ts` | 64 client names and the 10 featured logo clients |
| `projects.ts` | 6 project scope cards |
| `gallery.ts` | 19 gallery photos grouped by PDF page and row |
| `contact.ts` | Get in Touch heading, form labels, and placeholders |

Assets are stored under `public/assets/`:

- `brand/logo-icon.png` — company logo used in the header and page-transition curtain.
- `photos/` — hero, about, service drawer, and legality photos resized from the company profile PDF; `legalitas.jpg` is the legal page photo of trucks.
- `experts/` — 5 expert photos extracted from PDF page 6.
- `gallery/` — `galeri-02` through `galeri-20` (19 photos).
- `clients/` — 10 compressed official client logos.
- `docs/nib.pdf` and `docs/siujp.pdf` — legal permit PDFs split from the company profile PDF pages 15–22.

Reference material lives in `docs/` (`docs/reference/` holds the source PDF and text extraction; `docs/images/` holds the initial Figma desktop design; `docs/design-notes.md` logs visual decisions). These folders are not served by the app.

## Quick Start

### Requirements

- Node.js 20.9+ (Next.js 16 requires Node 20.9 or newer)
- npm (or pnpm / yarn / bun)

No backend, database, or Redis is needed.

### Run locally

```bash
git clone https://github.com/Giandri/cvalfatihpratama.git
cd cvalfatihpratama
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

### Scripts

| Script | What it does |
| ------ | ------------ |
| `npm run dev` | Start the Next.js development server on port 3000 |
| `npm run build` | Build for Cloudflare Workers with OpenNext (runs `build:next`, then bundles `.open-next/worker.js`) |
| `npm run build:next` | Run the plain Next.js production build (`.next`) |
| `npm run start` | Serve the plain Next.js build |
| `npm run preview` | Build and preview the Worker locally with Wrangler |
| `npm run deploy` | Build and deploy the Worker to Cloudflare |
| `npm run typecheck` | Run `tsc --noEmit` |

### Configuration

The app works with no environment variables. Optional variables:

```bash
# Production origin used by metadata, robots, and sitemap
NEXT_PUBLIC_SITE_URL="https://example.com"

# Only in development: Agentation toolbar endpoint
NEXT_PUBLIC_AGENTATION_ENDPOINT="http://localhost:4747"
```

The Agentation toolbar is rendered only when `NODE_ENV === "development"` and never appears in production builds.

## Architecture

```text
Browser
  |
  v
Next.js 16 App Router (static pages, React Server Components)
  |
  +-- src/content/*.ts        typed copy and data (single source of truth)
  +-- src/lib/content-cache.ts  async content getters (prerendered at build)
  +-- public/assets/*         compressed photos, logos, gallery, split legal PDFs
  +-- src/components/layout/  header, footer, page transition, cookie consent
  +-- src/components/home/    home sections
  +-- src/components/ui/      shared UI: ArrowLink, LegalCards, ContactForm, etc.
  +-- src/components/kino/    FAQ and cookie consent primitives
  |
  +-- ContactForm  --wa.me / mailto--> WhatsApp or email app (client-side)
  +-- LegalCards   --iframe----------> public/assets/docs/nib.pdf | siujp.pdf
```

There are no API routes or server actions. The contact form composes a text message in the browser; the PDF reader embeds the local permit PDF directly.

### Design System

| Token | Value | Usage |
| ----- | ----- | ----- |
| `mint` | `#90CB35` | Primary accent, buttons, lime marquee band |
| `mint-light` | `#E3F2CC` | Disabled control surfaces |
| `ink` / `blue` | `#112530` | Text, header pill, dark sections, focus accents |
| `paper` | `#EFEEE9` | Page canvas and footer |
| `stone` | `#E1E0DB` | Cards and inset panels |
| `white` | `#FFFFFF` | Section cards and inputs |
| `muted` | `#5F5F5F` | Secondary text |

- **Fonts:** Outfit for headings and body, IBM Plex Mono for eyebrows, labels, navigation, and metadata, both loaded with `next/font/google`.
- **Radii:** `--radius-card: 24px` for cards and sections, `--radius-control: 10px` for buttons and inputs.
- **Contrast rules:** Only `ink` text goes on `mint`; `mint` is never used as text on white or paper; text over photos always sits on a dark overlay.
- **Icons:** Lucide. **Images:** `next/image` with explicit dimensions or `fill` + `sizes`.

## Privacy & Security

- **No backend or database:** All pages are static. No account, login, server-side form handler, or analytics script is included.
- **Contact messages stay on the device:** The Get in Touch form builds a pre-filled WhatsApp or email message locally. The visitor sends it from their own app.
- **Cookie consent is local:** The banner stores the visitor's choice under the `alfatih-cookie-consent` localStorage key for 182 days. No analytics scripts are loaded; the Analytics category is kept for future use.
- **No tracking pixels or third-party scripts:** Fonts are self-hosted by `next/font`; no external `<link>` or script is added to pages.
- **Legal PDFs are public by design:** `nib.pdf` and `siujp.pdf` under `public/assets/docs/` are split from the company profile and intentionally published for the legality section. Review them before redistributing.
- **Reduced motion:** Lenis is disabled, the transition curtain is instant, the hero and dotted glows stay static, and the FAQ auto-advance stops when `prefers-reduced-motion: reduce` is active.

## Deployment

The site is deployed to Cloudflare Workers with OpenNext. `wrangler.jsonc` and `open-next.config.ts` are committed so Workers Builds does not run auto-migration on every build:

- Worker name: `cvalfatihpratama` — must match the Worker name in Cloudflare dashboard. Update the `name` in `wrangler.jsonc` if the Worker is renamed.
- Build command: `npm run build` (runs `opennextjs-cloudflare build`, which calls `npm run build:next` internally and writes `.open-next/worker.js` + prerendered cache entries in `.open-next/cache`).
- Deploy command: `npm run deploy` (runs build then `opennextjs-cloudflare deploy`, which copies the prerendered cache into `.open-next/assets/cdn-cgi/_next_cache` and runs `wrangler deploy`). Do not deploy with plain `npx wrangler deploy` alone — the static-assets cache would not be populated and requests would be rendered at runtime (hanging/500 on Workers).
- `open-next.config.ts` uses `staticAssetsIncrementalCache` so prerendered pages are served from Workers static assets — no R2/KV and no ISR revalidation needed.
- Bindings in `wrangler.jsonc`: `ASSETS` for `.open-next/assets` and `IMAGES` for `next/image` optimization. There is **no** `WORKER_SELF_REFERENCE` service binding and no R2 bucket, deliberately avoiding Cloudflare error 10143 on first deploy.
- `public/_headers` adds immutable caching for `/_next/static/*`.

Set `NEXT_PUBLIC_SITE_URL` to the production origin so metadata, `robots.ts`, and `sitemap.ts` use the correct URL. No API, Redis, or database services are required.

## Notes

- Source content follows `PRD.md`: company data, services, clients, and experts come from the company profile PDF (Lampiran A), and home copy comes from the initial design (Lampiran B). Contact email is `cvalfatihpratama19@gmail.com`.
- Photos in `public/assets/photos/`, `experts/`, `gallery/`, `clients/`, and `docs/` are sourced from the company profile PDF and compressed for the web. The decorative footer boat photo from the PDF is intentionally excluded from the gallery.
- The contact form does not send messages by itself. It opens WhatsApp Web/App or the default email client with the message pre-filled; the visitor still presses send there.
- The PDF reader uses the browser's built-in PDF viewer through an iframe, so its toolbar and zoom behavior depend on the visitor's browser.
- `src/components/ui/` contains shadcn/ui generated components (`button`, `card`, `sheet`, `carousel`, `dotted-glow-background`); restyle them through `className` rather than replacing them.

## Resources

- [GitHub repository](https://github.com/Giandri/cvalfatihpratama)
- [Next.js App Router documentation](https://nextjs.org/docs/app)
- [Tailwind CSS v4 documentation](https://tailwindcss.com/docs)
- [Framer Motion documentation](https://motion.dev/docs/react)

## Contributing

Issues and pull requests are welcome. Keep the project static and follow the existing patterns:

1. Put text and data in `src/content/*.ts`; keep components presentational.
2. Keep `page.tsx` and `layout.tsx` as Server Components. Add `"use client"` only for state, effects, or animation.
3. Use `TransitionLink` (`@/components/layout/transition-link`) for internal links so the page-transition curtain runs.
4. Use design tokens from `src/app/globals.css`; avoid ad-hoc hex colors and sizes when a token exists.
5. Compress any new image or PDF asset before adding it to `public/assets/`.
6. Update `docs/design-notes.md` for visual decisions and run the checks:

```bash
npm run typecheck
npm run build
```

For UI changes, check 360px mobile and desktop layouts and include a screenshot in the pull request. Keep reduced-motion and no-JS behavior intact.

## Credits

Built by [Giandri](https://github.com/Giandri) for CV Al-Fatih Pratama.

The site uses [Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com), [Radix UI](https://www.radix-ui.com), [Framer Motion](https://motion.dev), [Lenis](https://lenis.darkroom.engineering), [Embla Carousel](https://www.embla-carousel.com), and [Lucide](https://lucide.dev). Cookie consent and FAQ components use [Kino UI](https://kinoui.com). Fonts are Outfit and IBM Plex Mono via Google Fonts.

All company content, photos, logos, and legal documents belong to CV Al-Fatih Pratama.
