# THE LEGACY — Muhammad Ali Jinnah

**One Man. One Vision. One Nation.**
**1876–2026 | 150 Years of Legacy**

An immersive digital historical experience commemorating the life, leadership, and legacy of Quaid-e-Azam Muhammad Ali Jinnah on his 150th birth anniversary.

## Project Status

**Phase 1 — Foundation: complete.**
**Phase 2 — Cinematic Homepage: complete.**
**Phase 3 — 3D, Animation & Scroll Systems: complete.**
**Phase 4 — Content Pages & Digital Museum: complete.**

- Design tokens, typography, and base styles are in place.
- The root layout includes the navigation, mobile menu, footer, Lenis smooth-scroll provider, scroll progress bar, and page transitions.
- All primary routes are wired with unique metadata, canonical URLs, Open Graph/Twitter metadata, breadcrumbs, sitemap, robots, and a custom 404 page.
- Reusable UI primitives and shadcn/ui primitives (`button`, `dialog`, `tabs`, `accordion`) are installed.
- Vitest, React Testing Library, Playwright, ESLint, Prettier, and strict TypeScript are configured.

The homepage is a full cinematic experience composed of eight sections: hero, introduction, five-chapter journey, timeline preview, speeches preview, vision wall, museum preview, and final tribute. Each section is sourced from the verified content registry described below.

- **3D:** React Three Fiber scenes render a waving procedural flag, orbiting gold rings, drifting particles, and a receding sequence of pointed arches. Canvases load client-side only, pause when off-screen or hidden, and obey device budget caps.
- **Motion:** GSAP + ScrollTrigger drive the loader-gated hero entrance (masked heading, italic gold accent, arched portrait reveal), word-mask text reveals, section fades, parallax imagery, and the scroll-linked journey camera. The hero's static rings, particles, and portrait respond to a fine-pointer depth parallax and scrub independently as the page scrolls away, with a circular Pakistan flag band filling the outermost ring behind the portrait. Lenis provides smooth scrolling and is synchronized with ScrollTrigger.
- **Landing loader:** the original painted loader artwork sits at the centre of rotating orbital rings and a progress ring tied to load progress, with a matching circular Pakistan flag band filling the outermost ring behind it. It holds for a minimum 1.5-second fill, then closes with a circular iris transition into the hero.
- **Accessibility and fallbacks:** `prefers-reduced-motion` replaces the WebGL hero with a static backdrop, disables canvases and scroll-linked reveals, and keeps all content readable. Mobile and touch devices skip the journey canvas and use 2D chapter layouts. Navigation exposes the active homepage section with `aria-current="location"`, and image credits, source links, the hero scroll cue, timeline tabs (click, arrow keys, Home/End), and related-milestone controls are keyboard accessible.
- **Content:** all primary routes now publish complete editorial pages from the content registry: biography chapters, the full interactive timeline, the Pakistan Movement, the speech archive, the vision and quotations, the digital museum, the interactive historical map, the legacy chapters, and the sources and image-credit registry. Every page links its material back to the source records and image credits.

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

## Performance Notes

The production build was profiled with Playwright Chromium against `next start` on 2026-12-19. Headless Chromium used SwiftShader software rendering, and mobile runs used Pixel 7 emulation with 4× CPU throttling. Treat frame rates as relative regression signals, not real-device GPU benchmarks.

| Scenario                   |     LCP |     FCP |    CLS | Initial transfer | Requests | Hero RAF sample* |
| -------------------------- | ------: | ------: | -----: | ---------------: | -------: | ---------------: |
| Desktop baseline           | 1288 ms |  700 ms |      0 |          1,142KB |       42 |          14.5fps |
| Desktop before hero update |  884 ms |  884 ms | 0.0121 |            756KB |       32 |          30.2fps |
| Desktop final              |  732 ms |  732 ms | 0.0134 |            756KB |       33 |          20.8fps |
| Mobile 4× baseline         | 2176 ms | 1420 ms |      0 |          1,560KB |       28 |          42.9fps |
| Mobile 4× before hero      | 2932 ms | 1880 ms | 0.0001 |            646KB |       24 |          60.1fps |
| Mobile 4× final            | 2656 ms | 1392 ms | 0.0001 |            639KB |       25 |          54.7fps |

\* The hero sample is a 3-second `requestAnimationFrame` window starting about 2.5 seconds after load, so it overlaps the tail of the loader-gated entrance rather than pure steady state. Static backdrop ring and particle animations pause while the desktop WebGL hero is active and whenever the hero leaves the viewport, avoiding duplicate animation work.

Final values are representative single runs; repeated runs varied by roughly 40–300ms LCP and 3–10fps. The final INP simulation measured 216ms on desktop (6ms processing, 211ms presentation) and 144ms on mobile. Desktop remains slightly above the 200ms target under SwiftShader; validate on real hardware with Lighthouse and WebPageTest. Mobile LCP also remains above 2.5 seconds at 4× CPU throttling because the loader holds the stage until critical assets settle, while desktop LCP is below 1 second.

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
- `optimized/` — responsive AVIF/WebP derivatives of the hero and introduction portraits, including a subtly contrast-adjusted 1945 hero portrait. The hero reuses this verified portrait; original credits and licence records are unchanged.
- `historical/` — Karachi in 1897, Jinnah in 1910, the 1940 Lahore Muslim League leaders, Mountbatten and Jinnah in 1947, and Jinnah's signature.
- `locations/` — Mazar-e-Quaid at night by Besal1966, licensed CC BY-SA 4.0 (resized and converted to WebP; adaptation shared under the same licence).
- `museum/` — preview artifact images.

`public/loader.{avif,webp,png}` holds the painted landing-loader portrait, served unchanged as the loader’s central artwork. It is decorative and separate from the verified historical images above.

Every image carries attribution in `src/content/image-credits.ts` and in the interface, with links to the source record and licence where required. No AI-generated imagery is presented as archival material, and no audio is bundled or simulated.

The 3D scenes are procedural: the flag texture is generated in-browser, the arches are extruded from code-drawn shapes, and the rings and particles are primitive geometries. No external 3D models or texture files are used. Public-path directories for models, textures, audio, icons, and fonts are reserved for later phases.

## Testing

```bash
npm test
npm run typecheck
npm run lint
npm run test:e2e
```

Playwright runs desktop (1440×900) and mobile (Pixel 7) Chromium projects against the Next.js dev server automatically. The suite covers all routes, mobile navigation, homepage sections, image alt text and external-link hardening, timeline tab interactions (click, keyboard, related links), hero scroll-cue and active-section navigation, horizontal overflow, WebGL canvas device budgets and paused hero backdrop animation, and the reduced-motion static fallback.

Current coverage: 30 Vitest unit/component tests and 44 Playwright end-to-end tests.

## Deployment

The application is designed for Vercel with static generation for content pages. Set `NEXT_PUBLIC_SITE_URL` to the production origin before deploying, then run `npm run build` to verify.
