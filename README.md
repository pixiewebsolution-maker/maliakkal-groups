# Maliakkal Groups website

The new website for Maliakkal Groups (formerly bossofindia.com), built with Next.js 16 (App Router), Tailwind CSS v4, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Where things live

| What | Where |
| --- | --- |
| All text, phone numbers, emails, divisions, projects, FAQs | `src/lib/site.ts` |
| Colours, fonts, shared utilities | `src/app/globals.css` (`@theme` block) |
| Header, footer, buttons, hero cross, contact form | `src/components/` |
| Pages | `src/app/**/page.tsx` |
| Old bossofindia.com URL redirects | `next.config.ts` |
| Director portrait (cropped from the brand card) | `public/images/mala-johnson.jpg` |

## Design

- **Colours:** sage paper `#EEF0E4`, forest `#133A2A`, leaf `#2F8A4C`, lime `#B8DB7A`, saffron `#F26B1D` (from the brand card's cross; used only for donate actions), water `#DFE9EE`.
- **Type:** Barlow Condensed (headings, uppercase) and Barlow (body). Kalam is used only for "Praise the Lord".
- **Signature element:** the hero photo is cut into the rounded cross from the Maliakkal brand card, with the five ventures placed around it the way the card places them.

## Logo

The logo is a cross made of three leaves and a water drop around a saffron centre: faith, food and farming, clean water, and one shared heart for the five ventures. The wordmark is Barlow Condensed ExtraBold with Barlow SemiBold, converted to outlines so the files look the same everywhere.

| File in `public/brand/` | Use |
| --- | --- |
| `maliakkal-logo.svg` / `.png` | Main logo on light backgrounds |
| `maliakkal-logo-reversed.svg` / `.png` | On dark green or photos |
| `maliakkal-logo-stacked*.svg` | Square spaces, signage, social profiles |
| `maliakkal-mark*.svg`, `maliakkal-mark.png` | The symbol on its own |
| `maliakkal-app-icon.svg`, `maliakkal-app-icon-512.png` | App and social avatar |

On the site, `src/components/Logo.tsx` draws the same artwork from `src/components/logo-data.ts`. The favicon (`src/app/icon.svg`), Apple touch icon and social sharing image (`src/app/opengraph-image.png`) use it too. Keep clear space around the logo of at least the height of the orange centre.

## Shop, search and languages

- **Shop** (`/shop`): products live in `src/lib/shop.ts`. Items the old site listed for enquiry only have `price: null` and show "Price on request".
- **Cart, wishlist and orders** are kept in the visitor's browser (`src/lib/store.ts`). Checkout opens WhatsApp with the order and an order number such as `MG-261203-1234`; `/track-order` asks for the status on WhatsApp.
- **Search** (icon in the header, or Ctrl/⌘ + K) covers pages, products, FAQ answers and downloads (`src/lib/search-index.ts`).
- **Languages**: the language menu uses Google Translate, like the old site, for English plus nine Indian languages. Google's script loads only after a visitor picks another language.
- **Documents** copied from the old site are in `public/assets/`.

## Before going live

- Photos are free Unsplash images served from `images.unsplash.com`. Replace them with your own photos when you have them.
- The contact form opens WhatsApp or the visitor's email app with the message already written. To receive messages directly, connect a form service or an email API.
- Donations, registration fees and shop orders are confirmed over WhatsApp for now. Connect a payment gateway and an order database when ready.
- Check the contact details and the cheque payee name in `src/lib/site.ts`.
- Log in and Register (`/login`, `/register`) are designed and validated but store nothing yet. To turn on accounts, connect an auth backend (for example Better Auth with a database, or Supabase) in `src/components/AuthForm.tsx` and set `accountsOpen` to `true` in `src/lib/site.ts`.
- Have the privacy policy and terms (`/privacy`, `/terms`) checked before launch. They are adapted from the old site.
