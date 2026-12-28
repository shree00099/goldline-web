# Goldline I Tech Solutions: website redesign

A full redesign of goldline.in, built as a multi-page corporate site for an established B2B IT products distributor in Mumbai (founded 1993).

- **Stack:** React 19, Vite 8, React Router 7 and plain CSS with design tokens. The only other dependencies are self-hosted fonts (Manrope, Inter) and lucide-react for a few line icons.
- **Output:** fully static. Every route is prerendered to HTML at build time, so search engines and link previews get real content. React then hydrates the page for interactivity.
- **Backend:** none required. See [Enquiry form](#enquiry-form).

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build + prerender + sitemap → dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # oxlint
```

Node 20 or newer is recommended (built and tested on Node 24).

## Deploy

`dist/` is a static site that works on any static host: Netlify, Vercel, Cloudflare Pages, S3/CloudFront, or Apache/Nginx.

- Each page exists as both `about/index.html` and `about.html`, so `/about` resolves correctly whatever the host's convention.
- Use `404.html` as the not-found page (Netlify and Cloudflare Pages do this automatically).
- **HTTPS:** enable it on the host and redirect `http://` to `https://`. The old site had no HTTPS.
- Before launch, set the production domain in `src/config/company.js` (`siteUrl`). It feeds canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`.

---

## Project structure

```
src/
  config/company.js        ← ALL business info (address, phones, emails, social, open questions)
  data/categories.js       ← 8 product categories
  data/products.js         ← product lines (not SKUs), with original imagery
  data/brands.js           ← brands, split into 'authorised' and 'portfolio'
  routes.js                ← routes to prerender and include in the sitemap
  components/              ← Navbar (mega menu + mobile sheet), Footer, PageHeader, SectionHeading,
                             ProductCard, BrandStrip, GenuineBand, CTA, Button, Reveal, Seo, Layout
  pages/                   ← Home, About, Products, ProductCategory, Brands, WhyGoldline, Contact, NotFound
  styles/tokens.css        ← colour, type, spacing, motion tokens
  styles/base.css          ← reset, layout primitives, shared helpers
  entry-server.jsx         ← used only by the prerender step
scripts/prerender.mjs      ← renders each route to static HTML, writes sitemap.xml and robots.txt
public/images/             ← optimised assets that are actually used (deployed)
source-assets/             ← NOT deployed: untouched originals from goldline.in, kept for reference
```

To change a phone number, email or address, edit `src/config/company.js` and nothing else.
To add a product line, add an entry to `src/data/products.js`.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero with catalogue plate, stats, introduction, product categories, Genuine band, brands, Why Goldline, CTA |
| `/about` | About Us: history, who we are, mission and values, infrastructure, originals commitment, relationships |
| `/products` | Catalogue index with category navigation |
| `/products/:slug` | 8 category pages: computers-laptops, printers, apple, samsung, storage, targus-accessories, consumables-paper, peripherals-software |
| `/brands` | Authorised brands (with logos) and portfolio brands |
| `/why-goldline` | Seven long-form reasons, with a sticky contents list |
| `/contact` | Contact details, click-to-load map, enquiry form |
| `*` | 404 page |

---

## Design decisions worth knowing

- **Product lines, not models.** The old catalogue listed 2015–16 models (iPhone 6S, Galaxy S6 and so on). Showing them as current stock would mislead buyers, so the catalogue lists product lines (for example "HP LaserJet multifunction printers"). The original photos show what each line looks like, and each line links to an enquiry for current models. There are no prices, specs or checkout.
- **Small originals, honest presentation.** The original product photos are only about 148×180 px. They are never upscaled: they sit at or below native size in tinted "wells", using `mix-blend-mode: multiply` so the white JPEG backgrounds disappear. The large visuals are hand-cropped from the old homepage banners, with baked-in slogans, a stock-photo model, a "free delivery" badge and a shopping cart removed.
- **Green is an accent**, used for marks, rules, links and the primary action. The one full-green surface is the "Only Original. Always Genuine." band, the site's signature section.
- **Motion is minimal.** A short hero entrance, gentle fade-ups on scroll, and the strike-through lines drawing across "Compatibles / Refills / Refurbished". All of it is disabled under `prefers-reduced-motion`.

## Assets reused from the original site

All imagery comes from goldline.in. No stock photography, AI images or redrawn logos are used.

- **Logo:** `goldline-logo-original.png` (380×100); a 298×75 version for the header; a white-wordmark variant for the dark footer; the "G" mark used for the favicons.
- **Banner crops** (from `images/img/131–137.png`): laptops, HP OfficeJet, HP LaserJet toner range, Samsung MFP, Samsung toner, Canon PIXMA, Canon toner, Seagate portable drives, Targus bags, Galaxy Note Edge.
- **Product photographs:** 64 original catalogue images across HP, Dell and Lenovo computers; HP, Samsung, Canon, Brother, Epson and Ricoh printers; Apple; Samsung; Seagate; SanDisk, Sony and HP storage; and Targus bags.
- **Consumables:** HP ink and toner cartridge images.
- **Manufacturer logos:** HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate, shown in monochrome. Brands with no logo file are shown as plain text.
- **Generated from the above:** `og-image.jpg` (social share image), `favicon.ico`, `favicon-32.png` and `apple-touch-icon.png`.

Not used, but kept in `source-assets/`: the low-resolution category and intro graphics (143×279 and 250×150), alternate product angles, and the full original banners. `products/hplap2.jpg` was corrupt on the original server, and `hplap3` was already missing there.

Deployed images were recompressed from 2.4 MB to 0.9 MB with no visible loss. Untouched copies are in `source-assets/original-used/`.

---

## Enquiry form

The form validates on the client: required fields, email and phone format, inline errors, an error summary that receives focus, `aria-invalid` and `aria-describedby`. It also has a honeypot field against spam bots.

**No backend is configured, so the form never claims an enquiry was "sent".** On submit it opens the visitor's email app with the enquiry prefilled and addressed to `company.enquiryEmail`, and tells them to press send there.

To receive enquiries directly, set an endpoint at build time:

```bash
VITE_ENQUIRY_ENDPOINT=https://your-endpoint.example/enquiry npm run build
```

The form then sends a `POST` with JSON `{ name, email, phone, company, product, message }`. It shows a success state only on a 2xx response, and an error state with an email fallback otherwise. Options include a small serverless function (Netlify or Vercel functions, Cloudflare Workers) that emails the team, or a form service such as Formspree or Basin. Whichever you choose should also handle spam filtering and confirmation emails.

"Enquire about this range" links pass `?product=…` to the contact page, which prefills the "Product or service" field.

---

## Needs client confirmation

These are listed in `needsConfirmation` in `src/config/company.js`. Nothing below was invented: where the old site was unclear, the information was left out.

1. **Enquiry email.** The old homepage used `enquiry@`, and the old contact page used `sales@` and `admin@`. The site shows `enquiry@` and `sales@`, and the form sends to `enquiry@`. `admin@` is hidden.
2. **Fax number** `088-85412369` doesn't look like a Mumbai number, so it is omitted.
3. **Authorised distributor status** for HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate. This is claimed on the old site and shown as such. Please confirm each one is still current.
4. **Portfolio brands** (Dell, Lenovo, Apple, Epson, Ricoh, Targus, SanDisk, Sony): are they still supplied?
5. **Networking products** were requested in the brief but never appeared on the old site, so they are left out. The home category grid uses "Consumables & Paper" in that slot.
6. **Office and warehouse locations**, if they should be shown.
7. **Social profiles:** the Facebook and X/Twitter links exist in config but are hidden (`enabled: false`). Google+ and the personal LinkedIn link were removed.
8. **Business hours, GSTIN and certifications.**
9. **Production domain and HTTPS.**
10. **Testimonials** from the old site were not reused: one appeared twice under different titles, and one praised the web agency instead of Goldline. Real, approved client testimonials can be added later.
11. **Map:** it uses the address from the old site and loads only when a visitor clicks "Show map". Please confirm the pin is right.
