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
- **Property cards** — Dynamic rendering with featured card editorial layout
- **Interactive map** — Leaflet markers with click-to-detail popups
- **Property modal** — Image carousel with touch/swipe, full specs, and enquiry form
- **Scroll reveal animations** — Fade, slide, and scale reveals with staggered timing
- **Glass-morphism navbar** — Backdrop blur on scroll
- **Responsive** — Mobile-first design, 640px / 768px / 1024px breakpoints
- **Accessibility** — Focus-visible outlines, `prefers-reduced-motion` support, 44px touch targets, ARIA attributes, focus trapping in modal

## Project Structure

```
Project_A/
  index.html              # Main page
  css/
    styles.css            # Full stylesheet (Mediterranean Editorial Luxury)
  js/
    app.js                # App logic (LangManager, PropertyManager, MapManager, NavManager, FormManager, ScrollRevealManager)
    properties.js         # Property data (multilingual)
    translations.js       # UI translation strings (es/en/de/pl)
  images/
    optimized/            # Full-size property images
    thumbs/               # Thumbnail images for cards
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
| Primary Dark | `#0B2D5E` | Footer, hero overlay |
| Terracotta | `#C4633A` | Accents, overlines, CTAs, hover states |
| Terra Light | `#D4835E` | Hover variants |
| Terra Accessible | `#A8532F` | Small interactive text (5.1:1 contrast) |
| Sand | `#F5EDE3` | Warm section backgrounds |
| Sand Light | `#FAF7F3` | Page background |
| Golden | `#D4A843` | Featured property price |
| Sea-foam | `#E8F0ED` | Alt section background |
| Slate | `#3D4F5F` | Body text |

### Typography

- **Headings:** DM Serif Display, weight 400
- **Body:** Outfit, weights 300-700
- **Hero headline:** `clamp(2.8rem, 6vw, 5.5rem)`
- **Section titles:** `clamp(2rem, 4vw, 3.2rem)`
- **Overlines:** 0.8rem, uppercase, letter-spacing 0.15em

## Browser Support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). CSS features used include `backdrop-filter`, `clamp()`, CSS Grid, `aspect-ratio`, and `IntersectionObserver`.
