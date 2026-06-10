# KAYY TEA — Luxury Brand Website

A cinematic, editorial luxury tea brand website built with Next.js 14, Tailwind CSS, and Framer Motion.

---

## 🎬 Asset Placement

### 1. Hero Video
Place your hero video at:
```
/public/videos/hero-video.mp4
```
The HeroSection component already references this path. Supports MP4 (H.264 recommended for broadest compatibility).

> Optional: Add a `/public/videos/hero-video.webm` alongside it for better compression on modern browsers.

### 2. Product Images
Place your three product images at:
```
/public/images/kayy_tea_tangawizi.png   → Tangawizi card
/public/images/kayy_tea_lemon.png       → Lemon card
/public/images/kayy_tea_green.png       → Green Tea card
```
These are referenced in `CollectionSection.tsx` and `ExperienceSection.tsx`.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Place your assets (see above)

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production build
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
kayy-tea/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Page assembly
│   └── globals.css         # Global styles, design tokens
│
├── components/
│   ├── ui/
│   │   ├── SmoothScroll.tsx    # Lenis smooth scroll
│   │   ├── CustomCursor.tsx    # Luxury gold cursor
│   │   └── RevealText.tsx      # Animation primitives
│   │
│   └── sections/
│       ├── Navigation.tsx      # Transparent → blur nav
│       ├── HeroSection.tsx     # Full-screen video hero
│       ├── IntroSection.tsx    # Brand statement
│       ├── CollectionSection.tsx  # Tea product cards
│       ├── StorySection.tsx    # Editorial brand story
│       ├── ExperienceSection.tsx  # Cinematic time-of-day rows
│       ├── ManifestoSection.tsx   # Full-screen manifesto CTA
│       └── Footer.tsx          # Elegant footer
│
├── public/
│   ├── images/             ← Place product PNGs here
│   └── videos/             ← Place hero-video.mp4 here
│
├── tailwind.config.js      # Brand color tokens
└── next.config.js
```

---

## 🎨 Brand Tokens

All brand colors are defined in `tailwind.config.js`:

| Token           | Hex       | Usage                    |
|----------------|-----------|--------------------------|
| `obsidian`      | `#080A07` | Main background          |
| `gold-rich`     | `#C9A84C` | Primary gold accent      |
| `gold-light`    | `#E8C97A` | Gold text / highlights   |
| `gold-shimmer`  | `#F5E0A3` | Hero headline            |
| `emerald-rich`  | `#2D6A4F` | Emerald accents          |
| `cream`         | `#F0E8D5` | Body text                |

---

## ✨ Features

- **Cinematic hero** — full-screen video with parallax scale on scroll, dark overlay, and elegant text animation sequence
- **Smooth scrolling** — Lenis-powered with custom easing
- **Custom cursor** — gold dot + ring with hover expand (desktop only)
- **Navigation** — transparent over video, blurs on scroll, mobile slide-in menu
- **Product cards** — glass-effect, per-tea accent color, hover lift + image zoom
- **Editorial story** — two-column magazine layout with grid pillars
- **Experience section** — alternating cinematic rows with parallax images, time-of-day framing
- **Manifesto CTA** — full-height staggered text reveal
- **Performance** — `next/image` optimization, lazy loading, font subsetting

---

## 🔧 Customization

### Changing colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Changing tea products
Edit the `teas` array in `components/sections/CollectionSection.tsx` and `experiences` array in `ExperienceSection.tsx`

### Changing fonts
Edit `app/layout.tsx` — swap `Playfair_Display` / `Cormorant_Garamond` for any Google Font

### Adding pages (e.g. /collection, /story)
Create `app/collection/page.tsx` following the same component pattern

---

## 📱 Responsive
Fully responsive from 375px mobile to 4K desktop. Custom cursor is hidden on touch devices.

---

## ♿ Accessibility
- Reduced motion respected via `prefers-reduced-motion`
- Focus-visible outlines for keyboard navigation
- Semantic HTML (`<nav>`, `<main>`, `<section>`, `<footer>`, `<blockquote>`)
- `alt` text on all images
- `aria-label` on hero section
