# Maliakkal Groups website

The new website for Maliakkal Groups (formerly bossofindia.com), built with Next.js 16 (App Router), Tailwind CSS v4 and Lucide icons, with a tender portal backed by PostgreSQL.

To put it live on DigitalOcean, follow [DEPLOY.md](DEPLOY.md).

## Run it

```bash
npm install
cp .env.example .env   # then set ADMIN_EMAIL and ADMIN_PASSWORD
npm run db:local       # PostgreSQL on port 55432, in its own terminal
npm run dev            # http://localhost:3000
```

The first request runs the database migrations and creates the admin account.

## Tender portal

| Who | Where | What they do |
| --- | --- | --- |
| Public | `/tenders`, `/registration-portal` | See open tenders and how to register |
| Vendors | `/register`, `/login`, `/portal` | Create an account, complete the vendor registration (organisation or FPO, team, qualification and biodata, two referees, experience, GST, EMD/BG ability, inland LC acceptance, documents), submit it, and apply for tenders |
| Admins | `/admin` | Review registrations, record calls, WhatsApp messages, emails and letters, approve or reject, create tenders, review applications, download registrations as CSV |

- **Stack:** PostgreSQL with Drizzle ORM (`src/db/schema.ts`, migrations in `drizzle/`), Server Actions, Zod validation.
- **Accounts:** email and password. Passwords are hashed with scrypt; sessions are random tokens stored hashed in the database, in an HTTP-only cookie. Login, sign-up and password resets are rate limited.
- **Documents:** PDF, JPG, PNG or WebP up to 10 MB, checked by their content, not their name. Stored privately on disk (`UPLOAD_DIR`) or in DigitalOcean Spaces (`S3_*`), and served only to the owner and admins through `/api/files/[id]`.
- **The 5-day promise:** submitting a registration starts the clock. The admin overview flags anyone waiting more than 5 days without a recorded contact.
- **Emails** go out through SMTP (`SMTP_*`). Without it they're printed to the server log.
- **Changing the database:** edit `src/db/schema.ts`, run `npm run db:generate`, and commit the new file in `drizzle/`. It runs on the next start.

## Where things live

| What | Where |
| --- | --- |
| All text, phone numbers, emails, divisions, projects, FAQs | `src/lib/site.ts` |
| Colours, fonts, shared utilities | `src/app/globals.css` (`@theme` block) |
| Header, footer, buttons, logo, contact form | `src/components/` |
| Pages | `src/app/**/page.tsx` |
| Old bossofindia.com URL redirects | `next.config.ts` |

## Design

- **Colours:** sage paper `#EEF0E4`, forest `#133A2A`, leaf `#2F8A4C`, lime `#B8DB7A`, saffron `#F26B1D` (from the brand card's cross; used only for donate actions), water `#DFE9EE`.
- **Type:** Barlow Condensed (headings, uppercase) and Barlow (body). Kalam is used for the mission line on the About page.
- **Signature element:** the Maliakkal brand card, shown large in the home page hero.

## Logo

The logo is the Maliakkal brand card. The original file is `assets/brand/logo.jpg`. `assets/images/brand-logo.png` is the same card, cropped, with the white outside the card made transparent, and `npm run images` builds the sizes the site uses.

- `src/components/Logo.tsx` shows it in the header, footer, home page hero and 404 page.
- The favicon and Apple touch icon (`src/app/icon.svg`, `src/app/apple-icon.png`) use the orange cross from the card. The card's text can't be read at icon size.
- The social sharing image (`src/app/opengraph-image.png`) is the card on the site's sage background.

To update the logo, replace `assets/brand/logo.jpg`, cut it out again into `assets/images/brand-logo.png` (give it a new file name, so browsers don't keep showing the old one for a week), then run `npm run images`.

## Products, search and languages

- **Ventures:** Power (power.maliakkalgroup.com), Water (water.maliakkalgroup.com), Food (food.maliakkalgroup.com) and Foods (foods.maliakkalgroup.com). Their text is in `sectors`, `foodRange`, `waterGenerator` and `eGenerator` in `src/lib/site.ts`. These names are shown on the site; the subdomains are not set up.
- **Food and Foods** (`/projects/food`): ₹124 a pack, ₹24 for registered BPL families. Orders and BPL registrations go through WhatsApp.
- **There is no online shop.** Old shop, cart and wishlist links redirect to `/projects`.
- **Search** (icon in the header, or Ctrl/⌘ + K) covers pages, FAQ answers and downloads (`src/lib/search-index.ts`).
- **Languages**: the language menu uses Google Translate, like the old site, for English plus nine Indian languages. Google's script loads only after a visitor picks another language.
- **Documents** copied from the old site are in `public/assets/`.

## Images

Images never go through Vercel's on-demand image optimiser (the free plan caps it, and images stop loading once the cap is hit).

- **Stock photos** (from Unsplash) are stored as masters in `assets/images/photo-<id>.jpg` and served from the site, like our own images.
- **Our own images** have full-quality masters in `assets/images/` (not deployed). Run `npm run images` to rebuild the WebP sizes in `public/images/opt/`, then commit them.
- To add an image: put the master in `assets/images/`, run `npm run images`, and use it as `<Image src="/images/site/<name>.jpg" … />`. The loader in `src/lib/image-loader.ts` picks the right size.

## Before going live

- Some photos are free Unsplash images. Replace them with your own photos when you have them.
- The contact form opens WhatsApp or the visitor's email app with the message already written. To receive messages directly, connect a form service or an email API.
- Donations, registration fees and shop orders are confirmed over WhatsApp for now. Connect a payment gateway and an order database when ready.
- Check the contact details and the cheque payee name in `src/lib/site.ts`. The site uses one phone number for calls and WhatsApp: +91 73  73   831  831 (written with wide gaps, as on the brand card).
- Have the privacy policy and terms (`/privacy`, `/terms`) checked before launch. They are adapted from the old site.
