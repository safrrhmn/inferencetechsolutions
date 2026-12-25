# Inference Tech Solutions — Website

Static website for **Inference Tech Solutions**, a software, cloud and reliability consulting firm for government agencies and private companies. Plain HTML, CSS and JavaScript with no build step.

## Files

- `index.html`: the whole page, including all copy. Everything is readable without JavaScript.
- `styles.css`: light theme. Colors and fonts are variables at the top.
- `script.js`: mobile menu, contact form, and the values from `site-config.js`.
- `site-config.js`: email, phone, location, social links and form endpoint.
- `404.html`: not-found page. It uses root-relative paths, so the site must be served from a domain root.
- `assets/`: `logo.svg` (header and footer), `favicon.svg` (browser tab, adapts to dark mode), office photo, and `social-preview.jpg`, the link preview image. The preview shows the logo, so remake it if the logo changes.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Customization

- Set `formEndpoint` in `site-config.js` to a URL that accepts a JSON POST (Formspree, API Gateway and so on). While it's empty, the form opens a filled-in draft in the visitor's email app.
- The email address also appears in `index.html` for visitors without JavaScript. Change it in both places.
- If the domain changes, update `CNAME`, `robots.txt`, `sitemap.xml`, and the canonical and `og:` tags in `index.html`.

## Deployment

This site requires no build step and can be deployed directly to:

- **GitHub Pages**: Push to a repository and enable Pages from the root branch (`.nojekyll` is already included).
- **AWS S3 + CloudFront**: Upload the folder contents to your S3 bucket and point CloudFront to `index.html`.
- **Netlify / Vercel / Cloudflare Pages**: Deploy the folder directly as a static site (no build command needed).
