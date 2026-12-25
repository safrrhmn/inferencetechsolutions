# Inference Tech Solutions — Website

A zero-build, responsive, accessible static website for **Inference Tech Solutions**, an enterprise software engineering, cloud architecture, and reliability consulting firm serving government/public sector agencies and private-sector enterprises.

## What's Inside

- `index.html` — Semantic HTML5 landing page with Hero, Capabilities, Interactive Reference Architecture Blueprint, Filterable Technology Matrix, Government & Private Sector Profiles, Representative Case Studies, Delivery Process, and Consultation Inquiry form.
- `styles.css` — Bespoke design system using CSS custom properties, responsive CSS Grid/Flexbox layouts, crisp typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono` with system fallbacks), and `prefers-reduced-motion` support.
- `script.js` — Progressive interactive enhancements: sticky scroll header, mobile navigation drawer, interactive 5-layer enterprise architecture inspector, filterable technology matrix, sector highlight switcher, case study detail modal, smooth scroll reveals, and client-side form validation with optional webhook endpoint / `mailto:` draft generation.
- `site-config.js` — Centralized configuration for company name, email, optional phone, domain, and optional live form endpoint (e.g., Formspree or AWS API Gateway + SES).
- `assets/` — Custom brand favicon and generated architectural visuals.

## Local Preview

Open `index.html` directly in a browser, or run a local server:

```bash
cd /Users/safrrhmn/antigravity/inferencetechsolutions
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Customization

1. Edit `site-config.js` to set your contact email, optional phone number, social URLs, and optional `formEndpoint`.
2. Update `sitemap.xml` and `robots.txt` if deploying under a different domain.
3. Replace or tune representative case studies in `index.html` as public client references become available.

## Deployment

This site requires no build step and can be deployed directly to:

- **GitHub Pages**: Push to a repository and enable Pages from the root branch (`.nojekyll` is already included).
- **AWS S3 + CloudFront**: Upload the folder contents to your S3 bucket and point CloudFront to `index.html`.
- **Netlify / Vercel / Cloudflare Pages**: Deploy the folder directly as a static site (no build command needed).
