# Auno Healthcare — Motion concept

An original, mobile-first proposal for Auno Healthcare. This is a local React project, not a live booking system.

## Run on Windows / macOS / Linux

Install Node.js 20.19+ or 22.12+ (LTS recommended). Open a terminal in this extracted project folder:

```sh
npm ci
npm run dev
```

Vite prints the local URL (usually http://localhost:5173). Open that in your browser.

To build deployable static files:

```sh
npm run build
npm run preview
```

`dist/` contains the production files and can be hosted by a static web server. Source files are in `src/`. The ZIP does not include node_modules.

## Libraries
- React + React DOM
- Tailwind CSS, PostCSS, Autoprefixer
- Vite + React plugin
- GSAP + ScrollTrigger
- Lenis smooth scroll
- Lucide React icons
- Fontsource Manrope and Newsreader variable fonts (self-hosted)

All dependencies are declared in package.json and fixed by package-lock.json. No manual library installation is needed.

## Motion and interaction
- Masked typographic hero and image parallax
- Rotating seal and continuous specialty marquee
- Scroll-scrubbed text reveal
- Interactive 3D page-turn care journal
- GSAP pinned horizontal specialty gallery, driven by vertical scrolling
- Responsive navigation and sticky mobile booking CTA
- Two-step appointment simulation, form validation, sample-data autofill and simulated confirmation
- Reduced-motion and short-screen alternatives

## Important
This is an unofficial design proposal, using illustrative AI imagery and a concept wordmark.
The categories reflect publicly described specialties; confirm services, current clinic details, and branding with the clinic before launch.
The form does not transmit or persist data. No actual appointment is booked. Do not enter real patient information.
A production deployment requires a secure booking backend, clinic-approved data handling, verified details and consent/privacy arrangements.
