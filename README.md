# SWARNIKA — Fine Indian Jewellery

An animation-focused luxury Indian jewellery showcase built with semantic HTML5, modern CSS, and vanilla JavaScript (Web Animations API).

---

## UI Screenshots

### Desktop Hero Showcase
![SWARNIKA Desktop Hero Showcase](assets/screenshots/hero-showcase.png)

### Featured Collection & Categories
![SWARNIKA Featured Collection](assets/screenshots/collection-section.png)

### Mobile Responsive Showcase
<img src="assets/screenshots/mobile-showcase.png" alt="SWARNIKA Mobile Showcase" width="320" />

---

## Key Features

- **4-Piece Interactive Hero Showcase:** *Surya Tikka*, *Ruby Jhumka*, *Kundan Choker*, and *Raja Kada* presented in circular ivory cameo medallions with realistic studio photography and automatic SVG fallbacks.
- **Custom Scroll & Gesture Navigation:** Smooth wheel, trackpad inertia, arrow-key (`←` / `→`), thumbnail rail, and horizontal touch-swipe switching with synchronized theme palettes.
- **Motion & Micro-Interactions:** WAAPI entrance choreography, counter-rotating mandala, breathing radial aura, twinkling stars, 3D mouse parallax + idle float, letter-by-letter headline swap, specular card sheen, and staggered scroll reveals (`prefers-reduced-motion` respected).
- **Non-Colliding Responsive Typography:** 3-column grid headline on desktop and clean vertical stacking on mobile so jewellery never overlaps text.
- **Curated Storefront Sections:** Scroll-revealed navigation bar, Featured Collection with category filters, Shop by Category, Best-Selling Heirlooms, Bridal Atelier, About Swarnika, Craftsmanship, Testimonials, Newsletter Registry, and Piece Details modal.

---

## Run Locally

### Option 1 — Direct File
Double-click `index.html` in any modern browser.

### Option 2 — Local HTTP Server (Recommended)
```bash
python -m http.server 8000 --directory swarnika-jewellery
```
Then open **http://localhost:8000**.

---

## Project Structure

```text
swarnika-jewellery/
├── index.html                    # Semantic HTML5 storefront & piece details modal
├── README.md                     # Documentation & UI screenshots
├── README.txt                    # Quick-start text guide
└── assets/
    ├── styles.css                # Luxury design system (#F5EFE5, #C6A15B, #6B2737, #28221D)
    ├── fonts.css                 # Self-hosted Playfair Display & sans-serif typography
    ├── app.js                    # Showcase engine, scroll navigation, filters & modal logic
    ├── fonts/                    # Self-hosted WOFF2 font files
    ├── photos/                   # Studio product & editorial photography (.jpg)
    ├── screenshots/              # Desktop & mobile UI screenshots (.png)
    └── *.svg                     # Vector jewellery illustrations (fallback assets)
```
