# THE LEGACY — Muhammad Ali Jinnah

**One Man. One Vision. One Nation.**
**1876–2026 | 150 Years of Legacy**

An immersive digital historical experience commemorating the life, leadership, and legacy of Quaid-e-Azam Muhammad Ali Jinnah on his 150th birth anniversary.

## Project Status

**Phase 1 — Foundation: complete.**
**Phase 2 — Cinematic Homepage: complete.**
**Phase 3 — 3D, Animation & Scroll Systems: complete.**

- Design tokens, typography, and base styles are in place.
- The root layout includes the navigation, mobile menu, footer, Lenis smooth-scroll provider, scroll progress bar, and page transitions.
- All primary routes are wired with unique metadata, canonical URLs, Open Graph/Twitter metadata, breadcrumbs, sitemap, robots, and a custom 404 page.
- Reusable UI primitives and shadcn/ui primitives (`button`, `dialog`, `tabs`, `accordion`) are installed.
- Vitest, React Testing Library, Playwright, ESLint, Prettier, and strict TypeScript are configured.

The homepage is a full cinematic experience composed of eight sections: hero, introduction, five-chapter journey, timeline preview, speeches preview, vision wall, museum preview, and final tribute. Each section is sourced from the verified content registry described below.

- **3D:** React Three Fiber scenes render a waving procedural flag, orbiting gold rings, drifting particles, and a receding sequence of pointed arches. Canvases load client-side only, pause when off-screen or hidden, and obey device budget caps.
- **Motion:** GSAP + ScrollTrigger drive word-mask text reveals, section fades, parallax imagery, and the scroll-linked journey camera. Lenis provides smooth scrolling and is synchronized with ScrollTrigger.
- **Accessibility and fallbacks:** `prefers-reduced-motion` replaces the WebGL hero with a static backdrop, disables canvases and scroll-linked reveals, and keeps all content readable. Mobile and touch devices skip the journey canvas and use 2D chapter layouts. Image credits, source links, timeline tabs (click, arrow keys, Home/End), and related-milestone controls are keyboard accessible.
- **Content:** the homepage publishes verified excerpts, quotations, timeline milestones, speeches, and museum previews from the content registry. Content routes still display a clearly labelled curatorial note until their full verified material is published in later phases.

Phases 4–6 deliver full historical content, the digital museum, interactive map, and editorial features.

## Tech Stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching, Turbopack)
- React 19 and TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/turbopack`
- shadcn/ui with Radix primitives for selected accessible components
- Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- GSAP, ScrollTrigger, `@gsap/react`, Framer Motion, Lenis
- React Hook Form, Zod, `@hookform/resolvers`
- MapLibre GL, `react-map-gl`
- Vitest, React Testing Library, Playwright
- ESLint, Prettier with `prettier-plugin-tailwindcss`

## Getting Started

Requires Node.js 22 or newer (developed on Node 24) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The project `.npmrc` sets `allow-remote=all` so npm 12 can fetch the bundled remote WASM package (Tailwind's `oxide-wasm32-wasi`) during install.

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` (and in your Vercel project) to the production origin so canonical URLs, Open Graph metadata, `robots.txt`, and the sitemap use the correct domain.

## Scripts

| Command                | Purpose                                   |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the development server              |
| `npm run build`        | Create an optimized production build      |
| `npm run start`        | Serve the production build                |
| `npm run lint`         | Run ESLint                                |
| `npm run lint:fix`     | Run ESLint with automatic fixes           |
| `npm run format`       | Format the repository with Prettier       |
| `npm run format:check` | Verify formatting without writing changes |
| `npm run typecheck`    | Run the TypeScript compiler with no emit  |
| `npm test`             | Run Vitest unit and component tests       |
| `npm run test:watch`   | Run Vitest in watch mode                  |
| `npm run test:e2e`     | Run Playwright end-to-end tests           |
| `npm run test:e2e:ui`  | Run Playwright in UI mode                 |

Before running Playwright for the first time, install a browser:

```bash
npx playwright install chromium
```

## Routes

| Route                | Purpose                                       |
| -------------------- | --------------------------------------------- |
| `/`                  | Cinematic homepage                            |
| `/biography`         | Biography in historical chapters              |
| `/timeline`          | Interactive chronological timeline            |
| `/pakistan-movement` | History of the Pakistan Movement              |
| `/speeches`          | Verified speeches and transcripts             |
| `/vision`            | Principles, vision, and attributed quotations |
| `/museum`            | Digital historical museum                     |
| `/interactive-map`   | Historical geographical exploration           |
| `/legacy`            | Legacy and modern relevance                   |
| `/sources`           | References, research notes, and image credits |

## Project Structure

```text
src/
  app/                 App Router routes, layout, metadata routes, 404
  components/
    animation/         RevealText, AnimatedSection, ParallaxImage,
                       SmoothScrollProvider, ScrollProgress
    3d/                SceneCanvas, HeroScene, JourneyScene, FlagScene,
                       FloatingParticles
    home/              HeroSection, IntroductionSection, JourneySection,
                       TimelinePreview, SpeechPreview, VisionWall,
                       MuseumPreview, FinalTribute, SourceLinks
    layout/            Navbar, MobileMenu, Footer, PageTransition
    shared/            Container, Button, SectionHeading, PageHeader,
                       ImageWithCredit, LoadingState, ArchiveNotice
    ui/                shadcn/ui primitives
  content/             Verified sources, image credits, biography chapters,
                       timeline milestones, speeches, quotations, museum
  schemas/             Zod schemas for historical content, speeches, artifacts
  types/               Shared content types
  hooks/               useReducedMotion, useMediaQuery, useIsMobile,
                       useScrollProgress
  lib/                 constants, metadata, seo, utils, performance,
                       historical-sources
  styles/              tokens.css (design tokens)
tests/
  unit/                Utility, metadata, and content validation tests
  components/          React Testing Library tests
  e2e/                 Playwright smoke and homepage interaction tests
```

Later-phase directories (`components/timeline`, `components/speeches`, `components/museum`, `components/map`, `components/assistant`) will be added alongside the routes that use them.

## Content Registry

Verified homepage content lives in `src/content/` and is validated by Zod schemas and unit tests.

- `sources.ts` — registry of 21 cited sources (institutional, primary, and archival), each with URL, access date, type, and verification status.
- `image-credits.ts` — attribution, licence, licence URL, source URL, and modification notes for every bundled image.
- `biography.ts` — introduction and five journey chapters.
- `timeline.ts` — eight preview milestones with related events and source references.
- `speeches.ts` — two verified speeches with official transcript links. No audio is bundled or simulated.
- `quotations.ts` — four exact quotations tied to the National Assembly of Pakistan transcript registry.
- `museum.ts` — five preview artifacts with holding institution, date, licence, and source references.

`src/lib/performance.ts` centralizes motion and device budgets: DPR caps (desktop 2, mobile 1.5), particle counts (desktop 150, mobile 36, reduced 0), and the mobile/reduced-motion media queries.

## Design System

Tokens live in `src/styles/tokens.css` and are mapped into Tailwind v4 utilities in `src/app/globals.css`.

- **Palette:** emerald `#09251B`, Pakistan green `#01411C`, deep green `#061A13`, gold `#C6A15B`, ivory `#F3EFE5`, charcoal `#171A18`, white.
- **Typography:** Playfair Display (`font-display`) for editorial headings, Inter (`font-body`) for body copy, Noto Nastaliq Urdu (`font-urdu`) for Urdu content. The Urdu font is not preloaded because it is used selectively.
- **Surfaces:** dark emerald for cinematic sections, ivory for editorial sections, gold used sparingly for rules, labels, and focus states.
- **Motion:** shared durations, easing curves, and a global `prefers-reduced-motion` fallback.
- **Layout:** responsive gutters, section spacing, container widths, breakpoints (adding `wide:` at 1440px), radii, shadows, and z-index layers.

## Historical Accuracy Policy

This project treats historical accuracy as a mandatory requirement.

- No fabricated quotations, dates, transcripts, or audio.
- No AI-generated voice or imagery presented as archival material.
- Every quotation, speech, timeline event, museum artifact, and map location will carry source attribution, verification status, and access details.
- Unverified or disputed claims will be labelled or omitted.
- Content routes remain clearly marked as in preparation until verified material is published.

## Assets

The homepage uses authentic public-domain and openly licensed historical images stored under `public/images/`:

- `portraits/` — Jinnah portrait photographs (hero and introduction).
- `historical/` — Karachi in 1897, Jinnah in 1910, the 1940 Lahore Muslim League leaders, Mountbatten and Jinnah in 1947, and Jinnah's signature.
- `locations/` — Mazar-e-Quaid at night by Besal1966, licensed CC BY-SA 4.0 (resized and converted to WebP; adaptation shared under the same licence).
- `museum/` — preview artifact images.

Every image carries attribution in `src/content/image-credits.ts` and in the interface, with links to the source record and licence where required. No AI-generated imagery is presented as archival material, and no audio is bundled or simulated.

The 3D scenes are procedural: the flag texture is generated in-browser, the arches are extruded from code-drawn shapes, and the rings and particles are primitive geometries. No external 3D models or texture files are used. Public-path directories for models, textures, audio, icons, and fonts are reserved for later phases.

## Testing

```bash
npm test
npm run typecheck
npm run lint
npm run test:e2e
```

Playwright runs desktop (1440×900) and mobile (Pixel 7) Chromium projects against the Next.js dev server automatically. The suite covers all routes, mobile navigation, homepage sections, image alt text and external-link hardening, timeline tab interactions (click, keyboard, related links), horizontal overflow, WebGL canvas device budgets, and the reduced-motion static fallback.

Current coverage: 30 Vitest unit/component tests and 42 Playwright end-to-end tests.

## Deployment

The application is designed for Vercel with static generation for content pages. Set `NEXT_PUBLIC_SITE_URL` to the production origin before deploying, then run `npm run build` to verify.
