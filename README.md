# Living Malaga — Servicios Inmobiliarios

A premium real estate website for **Living Malaga Servicios Inmobiliarios, S.L.**, showcasing residential properties on the Costa del Sol. Built with a "Mediterranean Editorial Luxury" design aesthetic — warm terracotta accents, cinematic scroll animations, and editorial-scale typography.

## Tech Stack

- **HTML5** — Semantic markup with BEM naming
- **CSS3** — Custom properties, CSS Grid, `clamp()` fluid typography, `@keyframes`, IntersectionObserver-driven reveals
- **Vanilla JavaScript** — No frameworks; modular IIFE architecture
- **Leaflet.js** — Interactive property map with OpenStreetMap tiles
- **Google Fonts** — DM Serif Display (headings) + Outfit (body)
- **Formspree** — Contact and enquiry form handling

## Features

- **Multi-language support** — Spanish, English, German, Polish with instant switching
- **Tabbed property section** — Three tabs (Promociones / Todas las Propiedades / Viviendas) with WAI-ARIA keyboard navigation; "Todas las Propiedades" shown by default
- **Promotion system** — Separate `PROMOTIONS` data array for new-build developments; promotion cards with units-available badge, delivery date, and full detail modal with payment plan, units table (status badges: available/reserved/sold), and download links
- **Property cards** — Dynamic rendering with resale property cards and promotion summary cards
- **Before/After slider** — Interactive Amonite I image comparison (empty plot vs. finished building) with glass-morphism handle, animated reveal button, and full-width 21:9 layout
- **Service portfolio** — 3-column section with accordion-style service lists (Buyers, Sellers, Technical & Legal), native `<details>`/`<summary>` elements, colour-coded cards
- **Client testimonials** — 3-card section with country flag emojis, semantic `<blockquote>`/`<cite>` markup, decorative open-quote watermark, hover lift effect
- **Interactive map** — Leaflet markers for resale properties and promotions with click-to-detail popups
- **Property modal** — Image carousel with touch/swipe, full specs, and enquiry form
- **Promotion modal** — Wider layout (1000px) with image carousel, payment plan blockquote, community features, scrollable units table, floor plan/dossier downloads, and enquiry form
- **Scroll reveal animations** — Fade, slide, and scale reveals with staggered timing
- **Fixed white navbar** — Always-visible white navbar with logo left, nav links center, language switcher, and "Contact Us" CTA button on right; subtle shadow on scroll; mobile hamburger menu starts below navbar bar
- **Split hero section** — Two-column layout (text left, property image right) on white/sand background; dark CTA button with arrow icon linking to properties; property image displayed inside a navy-blue rounded rectangle with corner-overflow effect
- **Responsive** — Mobile-first design, 640px / 768px / 1024px breakpoints
- **Accessibility** — Focus-visible outlines, `prefers-reduced-motion` support, 44px touch targets, ARIA attributes, focus trapping in modal

## Project Structure

```
Project_A/
  index.html              # Main page
  css/
    styles.css            # Full stylesheet (Mediterranean Editorial Luxury)
  js/
    app.js                # App logic (LangManager, TabManager, PropertyManager, PromotionManager, SliderManager, MapManager, NavManager, FormManager, ScrollRevealManager)
    properties.js         # Property + promotion data (multilingual)
    translations.js       # UI translation strings (es/en/de/pl)
  images/
    optimized/            # Full-size property images
    thumbs/               # Thumbnail images for cards
  Examples/
    Balance.png           # Hero section property image
    Front.png             # Design reference
  LOGO/
    Logo_Living_Malaga_PNG_No_Background.png
```

## Running Locally

```bash
npx serve
```

Then open `http://localhost:3000` in your browser.

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | `#134388` | Brand blue, links, card CTAs |
| Primary Dark | `#0B2D5E` | Footer, hero image rectangle |
| Terracotta | `#C4633A` | Accents, overlines, CTAs, hover states |
| Terra Light | `#D4835E` | Hover variants |
| Terra Accessible | `#A8532F` | Small interactive text (5.1:1 contrast) |
| Sand | `#F5EDE3` | Warm section backgrounds |
| Sand Light | `#FAF7F3` | Page background |
| Golden | `#D4A843` | Featured property price |
| Sea-foam | `#E8F0ED` | Alt section background |
| Services Buyers | `#2F5F8C` | Buyers card accent |
| Services Sellers | `#D97B5E` | Sellers card accent |
| Services Technical | `#E8C89C` | Technical card accent |
| Slate | `#3D4F5F` | Body text |

### Typography

- **Headings:** DM Serif Display, weight 400
- **Body:** Outfit, weights 300-700
- **Hero headline:** `clamp(2rem, 5vw, 3.8rem)`
- **Section titles:** `clamp(2rem, 4vw, 3.2rem)`
- **Overlines:** 0.8rem, uppercase, letter-spacing 0.15em

## Browser Support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). CSS features used include `backdrop-filter`, `clamp()`, CSS Grid, `aspect-ratio`, and `IntersectionObserver`.
