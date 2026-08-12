# Withermount — site

Static marketing site for Withermount (Taiwan market data). Four pages, no build step,
no dependencies. Open the HTML files directly or serve the folder.

```
index.html            Home
products.html         Products
description.html      Descriptions — walkthrough + about
contact.html          Contact — Google Form embed
assets/css/site.css   All styling; design tokens at the top
assets/js/strings.js  EN + 繁中 copy dictionary
assets/js/i18n.js     Language toggle
assets/img/           favicon + screenshots
```

## Run locally

```bash
python3 -m http.server 8080     # then open http://localhost:8080
```

## Before going live

1. **Contact form** — open `contact.html`, set `GOOGLE_FORM_URL` to your form's embed URL
   (in the form: Send → `< >` → copy the `src`, ends in `/viewform?embedded=true`).
   Until it is set the page shows a "not connected yet" notice instead of a broken frame.
2. **Email** — set `CONTACT_EMAIL` in the same block. It is currently the placeholder
   `hello@withermount.com`.
3. **Screenshots** — drop these three PNGs in `assets/img/` and they replace the dashed
   placeholder frames on the Descriptions page automatically. 16:9 crops look best.
   - `warrant-scanner.png`
   - `options-scanner.png`
   - `iv-surface.png`

## Editing

**Copy** lives in `assets/js/strings.js` — every string has an `en` and a `zh` entry, keyed by
the `data-i18n` attribute in the HTML. The English text is also written inline in the HTML so the
page reads correctly before JavaScript runs; if you change English copy, change it in **both**
places. A missing `zh` key falls back to English and logs a warning in the console.

**Colours and type** are tokens at the top of `assets/css/site.css`. Dark is the default; the
light palette is defined twice, once under `prefers-color-scheme: light` and once under
`[data-theme="light"]`. Change a colour in all the places it is declared or one scheme will drift.

**Nav and footer** markup is duplicated in all four HTML files — there is no template layer.
An edit to either has to be repeated four times.

## Deploy

Any static host — push the folder to GitHub Pages, Netlify, Cloudflare Pages or Render's static
site type. No environment variables, no server.
