# Changelog

## [2.0.0] — 2026-02-05 — Mediterranean Editorial Luxury Redesign

Complete visual redesign shifting from a clean corporate look to a warm, editorial-luxury aesthetic inspired by high-end Mediterranean property magazines.

### Added

#### Typography
- **DM Serif Display** for headings (replaces Playfair Display) — warm, high-contrast serif
- **Outfit** for body text (replaces Inter) — geometric sans-serif with multilingual support
- Fluid `clamp()` sizing for hero headline and section titles
- Section overline labels — 0.8rem uppercase tracked text in terracotta

#### Color Palette
- Terracotta accent color (`#C4633A`) for CTAs, overlines, hover states, badges
- Sand (`#F5EDE3`) and Sand Light (`#FAF7F3`) warm backgrounds replacing clinical `#FAFBFD`
- Golden (`#D4A843`) for featured property prices
- Sea-foam (`#E8F0ED`) for alternate section backgrounds
- Slate (`#3D4F5F`) for body text
- Accessible terracotta (`#A8532F`) for small interactive text (5.1:1 contrast ratio)

#### Backgrounds & Atmosphere
- CSS-only SVG noise grain texture overlay on `body::before` (opacity 0.035)
- Warm-cool radial gradient hero overlay (terracotta glow bottom-left, navy from top)
- Gradient transitions between sand/sea-foam section backgrounds
- Radial terracotta wash behind about section logo
- Deeper warm sand gradient on contact section

#### Motion Design
- **ScrollRevealManager** — new IntersectionObserver module in `app.js`
  - `.reveal-on-scroll` — fade up from 40px, 0.8s cubic-bezier
  - `.reveal-from-left` / `.reveal-from-right` — horizontal 60px slides
  - `.reveal-scale` — scale from 0.92, 1s
  - `.reveal-stagger` on grids — children get 120ms incremental delays
- Hero staggered entrance animation (headline 0.2s, subtitle 0.5s, CTA 0.8s)
- Cinematic property card hover (0.5s transition, -8px lift, terracotta-tinted shadow, 1.2s image zoom to 1.08)
- Glass-morphism navbar on scroll (`backdrop-filter: blur(12px)`, semi-transparent white)
- Modal scale+translate entrance with backdrop blur 8px
- Form input focus: 1px lift, terracotta border, terracotta glow shadow

#### Spatial Composition
- Hero left-aligned on desktop (editorial asymmetry)
- Section titles left-aligned on desktop with overline labels
- Featured property card spans 2 rows with 3/4 aspect ratio on desktop grid (`1.2fr 0.8fr 0.8fr`)
- About section overlapping grid — logo breaks upward out of column
- Contact section vertical terracotta gradient divider between form and info

#### Visual Details
- Mediterranean arch motif on featured card image (CSS border-radius)
- Decorative arch outline behind about section logo
- Dot pattern (radial-gradient grid) in properties section
- Decorative rule element between hero and properties (dot with lines)
- Card badges: 2px radius, uppercase tracked text, terracotta background
- Location text: decorative terracotta dash before text
- Footer: terracotta gradient accent line at top edge
- Custom scrollbar: navy thumb on warm sand track (webkit)
- CTA buttons: 2px radius, uppercase, letter-spacing 0.08em
- Card borders: 1px subtle warm gray, 4px radius

#### Translations
- Added `overline` keys for properties, map, about, and contact sections in all 4 languages (es/en/de/pl)

#### HTML Structure
- Decorative rule `<div>` between hero and properties sections
- `<p class="section__overline">` elements with `data-i18n` attributes on each section
- Reveal animation classes on section headers, content blocks, and grid containers

### Changed

- `index.html` — Google Fonts link updated from Inter+Playfair Display to DM Serif Display+Outfit
- `css/styles.css` — Full rewrite with new design system
- `js/app.js` — `renderCards()` now adds `property-card--featured` class; ScrollRevealManager added to init chain
- `js/translations.js` — Added overline keys across all 4 language blocks

### Accessibility

- Terracotta `#C4633A` on white is 3.8:1 — used only for large text and decorative elements
- Darkened `#A8532F` (5.1:1) provided for small interactive text
- Navy `#134388` on white passes AA at 7.3:1
- `prefers-reduced-motion` media query disables all animations and transitions
- Grain overlay uses `pointer-events: none`
- Focus-visible outline changed to terracotta for visual consistency
- All touch targets remain 44px minimum

---

## [1.0.0] — Initial Release

- Multi-language real estate site with property cards, Leaflet map, modal with carousel, contact form
- Inter + Playfair Display typography
- Blue corporate color scheme
- Mobile-first responsive layout
