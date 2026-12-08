# Bravic — bravic.trade

One-page website for Bravic Ltda., a Brazilian agricultural commodities company (frozen beef and coffee).

React 19 + TypeScript + Vite, CSS Modules, no UI framework. English, Portuguese and French (switch in the logo bar;
the site opens in the visitor's browser language when it is PT or FR, and remembers their choice).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ locally
```

## Deploy

Hosted on **GitHub Pages**. Every push to `main` rebuilds and publishes the site
(`.github/workflows/deploy.yml`, takes about a minute). `public/CNAME` sets the domain to bravic.trade.

DNS for bravic.trade is managed in Squarespace (Domains → bravic.trade → DNS):

| Type  | Host | Data                 |
|-------|------|----------------------|
| A     | @    | 185.199.108.153      |
| A     | @    | 185.199.109.153      |
| A     | @    | 185.199.110.153      |
| A     | @    | 185.199.111.153      |
| CNAME | www  | azizchniti.github.io |

## The page

The Bravic logo in a white bar on top, then **Connecting Markets** (full-width photo), **Our Products**
(Frozen Beef and Coffee cards), **Generating Opportunities** (full-width photo), **Contact Us** (form) and a small footer with the
contact email. The two photo sections use Bravic's own text; the product descriptions are ours to confirm.

The contact form has no server: pressing Send opens the visitor's email app with the message addressed
to bravic@bravic.trade. To receive messages directly instead, connect a form service (e.g. Formspree)
in `src/components/ContactForm.tsx`.

## Where to change things

```
src/
  content/site.ts     ← all text in EN / PT / FR side by side: sections, products, contact form, email
  i18n.tsx            ← the language switch logic
  content/media.ts    ← the logo and the photos
  styles/global.css   ← colours (navy taken from the logo), fonts, spacing
  components/         ← Header (logo bar), ContactForm, Footer
  pages/Home.tsx      ← the sections and the product cards
public/media/
  bravic-logo.png     ← the supplied logo, trimmed, with a transparent background
  bravic-b.png        ← the "B" from the logo, used as the browser-tab icon
```

Photos hotlink from Unsplash (free commercial licence). To use your own, put them in `public/media/`
and change the URL in `src/content/media.ts`.

## Earlier versions

- `../bravic-backup-multipage-2026-12-07`: the full multi-page site (four desks, product spec sheets, route map, quote builder).
- `../bravic-backup-onepage-2026-12-08`: the one-page version with products, values and a contact form.
