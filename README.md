# Mise — experiential site

Static single page (plain HTML/CSS/JS, no build). Cloudflare Workers serves `public/` as it is (`wrangler.jsonc`).

- Screenshot journey: edit `journey-data.js` only. `src: null` shows a "Coming soon" placeholder; a missing file shows "Screenshot pending".
- Site lives in `public/`; images in `public/screens/` (filenames provisional — see `journey-data.js`).
- Contact button: set `MISE_CONTACT_HREF` in `journey-data.js`.
- Local preview: `python3 -m http.server -d public` then open http://localhost:8000
