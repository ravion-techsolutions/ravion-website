# Ravion Technologies — Website

A modern, responsive, static marketing website for **Ravion Technologies**, built with React + Vite.

> Building Digital Experiences That Move Businesses Forward.

## Stack

- React 18
- Vite 5
- React Router (Home, Privacy, Terms, 404)
- Lucide React icons
- Plain, well-organized CSS (variables + global + responsive)
- No backend, no database, no paid services — fully static

## Getting started

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Project structure

```
public/                 favicon, og image, robots.txt, sitemap.xml
src/
  components/           Navbar, Footer, Button, cards, FAQ,
                        WhatsApp button, ScrollToTop
  data/site.js          services, values, process, tech, FAQs
  hooks/                useScrollReveal
  pages/                Home, Privacy, Terms, NotFound
  sections/             Hero, About, Services, WhyChooseUs, Process,
                        Technologies, Faq, Contact
  styles/               variables.css, global.css, responsive.css
  utils/whatsapp.js     phone / WhatsApp link helpers
  App.jsx, main.jsx
vercel.json             SPA fallback for client-side routing
```

## Customizing content

- **Services, process, technologies, FAQs:** edit `src/data/site.js`.
- **Phone numbers / WhatsApp:** edit `src/utils/whatsapp.js` (`CONTACT`).
  Both numbers are used across the navbar, contact section, footer and FAQ.
- **Colors & spacing:** edit `src/styles/variables.css`.

## Contact form

This is a static site, so the form has no backend. On submit it:

1. Validates the fields in the browser.
2. Builds a WhatsApp message containing the entered details.
3. Opens WhatsApp so the visitor can review and send it themselves.

Nothing is stored on a server. To use a form backend instead, replace
`handleSubmit` in `src/sections/Contact.jsx` with your provider's endpoint.

## SEO

`index.html` contains the page title, meta description, Open Graph, Twitter card,
and Organization structured data. Before going live:

1. Replace every `https://raviontechnologies.example.com` placeholder with your
   real domain (in `index.html`, `public/robots.txt`, `public/sitemap.xml`).
2. Replace `public/og-image.png` with a real social preview image if desired.
3. Keep `public/favicon.svg` or swap in your final logo.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Vercel auto-detects Vite. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
4. `vercel.json` provides the SPA rewrite so `/privacy` and `/terms` work on
   direct load.

No environment variables are required.

## Accessibility & performance

- Semantic landmarks, skip link, focus-visible styles, keyboard-friendly menus.
- Reduced-motion support via `prefers-reduced-motion`.
- Lightweight CSS animations (no animation libraries).
- System font fallbacks and `font-display: swap` via Google Fonts.
