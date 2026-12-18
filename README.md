# Sugar & Sage Bakehouse – demo website (HTML / CSS / vanilla JS)

A fully static demo site with a **fictional brand**. It contains no real company data: all names, phone
numbers (555‑01xx), e‑mail (`.example` domain), addresses and social links are made up.
No build step, no framework, no backend and no API calls.

## Run
- Open `index.html`, or run `python3 -m http.server 8080` in this folder and visit http://localhost:8080

## Where the demo data lives
| What | File |
|---|---|
| Brand name, tagline, phone, e‑mail, address, hours, social links, WhatsApp number | `js/site-data.js` (used by header, footer, WhatsApp links, enquiry texts) |
| Cakes / cookies catalogue | `js/data/cakes.js`, `js/data/cookies.js` |
| Page text, contact page details, popup text | the page `.html` files |
| SEO titles/descriptions, canonical URLs, JSON‑LD | `<head>` of each page, `robots.txt`, `sitemap.xml` |

Footer data is static (`js/site-data.js`) – it is never fetched from a database or admin settings.

## Structure
```
index.html, pages/*.html      Home, About, Cakes, Cookies, Gallery, Kids menu, Contact
css/style.css                 fonts, design tokens (:root red palette), base
css/theme.css                 the red design system: header, home, contact, footer, banners, buttons
css/components.css            floating WhatsApp button + festive popup
css/pages.css, catalog.css    about / catalogue / kids menu
css/responsive.css            popup breakpoint (768px)
css/vendor/bootstrap.min.css  grid + utilities
js/site-data.js               static demo data + helpers
js/components.js              header + footer (rendered on every page)
js/navigation.js              mobile menu, scroll shadow
js/contact.js                 enquiry form validation + WhatsApp/email hand-off, FAQ
js/catalog.js, kidsmenu.js, festive-popup.js, data/*.js
assets/images/featured/       the six home/banner photos (see below)
assets/images/logo.svg, favicon.svg, logo.png, og-image.png   brand assets
```

## Brand & theme
Sugar & Sage Bakehouse – "Where every slice feels like a celebration."
Palette (css/style.css `:root`): cherry red `#a91d2f`, deep wine `#3f0d14`, cream `#fcf6ec`, beige `#f2e6d3`, ink `#36171b`.
Fonts: Cormorant Garamond + Poppins (self-hosted).

## Photos
`assets/images/featured/` holds six photos used on the home page and banners:
`hero.jpg`, `birthday-cake.jpg`, `chocolate-cake.jpg`, `desserts.jpg`, `pastries.jpg`, `celebration-cake.jpg`.
They are the site's own product photos. **To use Unsplash (or any) photos, download them and save them over these
filenames** (landscape or square, 1000px+ wide works best); every page updates automatically.
The product catalogue photos in `assets/images/` and `assets/images/cakes|cookies/` are unchanged.

## Contact form
No backend. A valid enquiry (name, phone, message required; e‑mail optional) opens a pre-filled WhatsApp message
to the demo number in `js/site-data.js`, or a mailto: draft. Nothing is stored or sent automatically.

## Notes
- All contact details are fictional (555‑01xx phone, `.example` e‑mail/domain, `example.com` social links).
- `about.png` still shows a real person (the old apron logo was retouched out) – swap it for a fully anonymous demo.
- The contact "map" is an illustration (no Google Maps embed, no real location).
- Gallery page is static (no API) and lists every image in `assets/images/cake_gallary/`.
