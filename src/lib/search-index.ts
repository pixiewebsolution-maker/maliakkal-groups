import { categories, products } from "./shop";
import { divisions, downloads, filterFaqs, homeFaqs, moreFaqs, productLines, sectors } from "./site";

export type SearchItem = { title: string; text: string; href: string; kind: string; keywords?: string };

const pages: SearchItem[] = [
  { title: "Home", text: "Together for a sustainable and equitable future.", href: "/", kind: "Page" },
  { title: "About us", text: "Mission, vision, values, aims and our iBOI product lines.", href: "/about", kind: "Page", keywords: "history founded 2015 mission vision values mala johnson" },
  { title: "Our divisions", text: "Food Mall 24, Agri Mall 24, One Nation One Price 24, Maliakkal Foundation, Maliakkal International Group.", href: "/divisions", kind: "Page" },
  { title: "Current projects", text: "Fresh Water, Alkaline Water and the Water Filter Plant.", href: "/projects", kind: "Page" },
  { title: "Water Project", text: "Rain harvest ponds, local bottling, and registration as producer, distributor or retailer.", href: "/projects/water", kind: "Page", keywords: "alkaline fresh water register 1024" },
  { title: "Water Filter Plant", text: "900 litres an hour, no electricity, no chemicals, maintenance free.", href: "/projects/water-filter-plant", kind: "Page", keywords: "filter purifier booking 5024 amc" },
  { title: "Registration portal", text: "Advisory Board, Water Project and franchise registrations.", href: "/registration-portal", kind: "Page", keywords: "register advisory board franchise distributor get involved" },
  { title: "Downloads", text: "Agreements, project reports, presentations, brochures and bank details.", href: "/downloads", kind: "Page", keywords: "documents files pdf agreement mou ncnd" },
  { title: "AGRIBOI", text: "iBOI agro and organic farming, AgriBOI FMCG and the Wednesday Market.", href: "/agriboi", kind: "Page", keywords: "agro organic farming agri" },
  { title: "HOMEBOI", text: "iBOI products for the home, food products and FMCG.", href: "/homeboi", kind: "Page", keywords: "home products fmcg" },
  { title: "Donate", text: "Give online, by bank transfer or by cheque. Tax exempt under 80G.", href: "/donate", kind: "Page", keywords: "payment donation bank cheque 80g 12a" },
  { title: "Bank details", text: "Download our bank details for NEFT, RTGS or IMPS transfers.", href: "/donate#bank", kind: "Page", keywords: "account ifsc axis transfer neft rtgs imps payment" },
  { title: "Contact us", text: "Phone, WhatsApp, email, address, hours and department contacts.", href: "/contact", kind: "Page", keywords: "phone email address whatsapp map" },
  { title: "Careers", text: "Jobs, training, internships and industrial visits.", href: "/careers", kind: "Page", keywords: "job vacancy hr internship" },
  { title: "Pharmacy and healthcare", text: "Licensed pharmacy. Enquire with your prescription for doorstep delivery.", href: "/healthcare", kind: "Page", keywords: "medicine prescription pharmacy" },
  { title: "Product registration and service", text: "Warranty registration, annual maintenance and technician booking.", href: "/service", kind: "Page", keywords: "warranty amc technician repair" },
  { title: "Shop", text: "Vitamins, the Water Filter Plant, maintenance and registrations.", href: "/shop", kind: "Page", keywords: "buy order cart" },
  { title: "Your cart", text: "Review your items and send the order.", href: "/cart", kind: "Page", keywords: "checkout basket" },
  { title: "Wishlist", text: "Products you saved for later.", href: "/wishlist", kind: "Page", keywords: "saved favourites heart" },
  { title: "Track your order", text: "Check the status of an order.", href: "/track-order", kind: "Page", keywords: "order status delivery" },
  { title: "Questions and answers", text: "Answers about us, shopping, payments, the filter plant and more.", href: "/faq", kind: "Page", keywords: "faq help" },
  { title: "Feedback, suggestions and complaints", text: "Tell us what you think.", href: "/feedback", kind: "Page", keywords: "complaint suggestion" },
  { title: "Shipping, cancellation and refunds", text: "Delivery times, cancellations, returns and refunds.", href: "/refunds", kind: "Page", keywords: "return refund delivery shipping" },
  { title: "Privacy policy", text: "How we collect, use and protect your information.", href: "/privacy", kind: "Page", keywords: "gdpr data cookies" },
  { title: "Terms of service", text: "The terms for using this website.", href: "/terms", kind: "Page" },
  { title: "Log in", text: "Log in to your account.", href: "/login", kind: "Page", keywords: "sign in account" },
  { title: "Create an account", text: "Register for an account.", href: "/register", kind: "Page", keywords: "sign up register account" },
];

const faqs = [
  ...homeFaqs.map((f) => ({ ...f, g: "general" })),
  ...moreFaqs.shopping.map((f) => ({ ...f, g: "shopping" })),
  ...moreFaqs.payments.map((f) => ({ ...f, g: "payments" })),
  ...filterFaqs.map((f) => ({ ...f, g: "water-filter-plant" })),
  ...moreFaqs.healthcare.map((f) => ({ ...f, g: "healthcare" })),
  ...moreFaqs.careers.map((f) => ({ ...f, g: "careers" })),
  ...moreFaqs.accounts.map((f) => ({ ...f, g: "accounts" })),
];

export const searchIndex: SearchItem[] = [
  ...pages,
  ...divisions.map((d) => ({
    title: `${d.name}${d.badge === "24" ? " 24" : ""}`,
    text: d.summary,
    href: `/divisions#${d.slug}`,
    kind: "Division",
    keywords: d.points.join(" "),
  })),
  ...products.map((p) => ({
    title: p.name,
    text: p.text,
    href: `/shop?q=${encodeURIComponent(p.name.split(/[,:(]/)[0].trim())}#${p.id}`,
    kind: categories.find((c) => c.id === p.category)?.name ?? "Product",
    keywords: p.keywords,
  })),
  ...productLines.map((p) => ({ title: p.name, text: p.text, href: p.href, kind: "iBOI" })),
  ...sectors.map((s) => ({ title: s.name, text: s.text, href: "/about", kind: "Sector" })),
  ...downloads.map((d) => ({ title: d.name, text: `${d.format}, ${d.size}`, href: d.file, kind: "Download" })),
  ...faqs.map((f) => ({ title: f.q, text: f.a, href: `/faq#${f.g}`, kind: "Question" })),
];

const norm = (s: string) => s.toLowerCase().normalize("NFKD");

export function search(query: string, limit = 12): SearchItem[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return searchIndex
    .map((item) => {
      const title = norm(item.title);
      const rest = norm(`${item.text} ${item.keywords ?? ""} ${item.kind}`);
      let score = 0;
      for (const w of words) {
        if (title.startsWith(w)) score += 6;
        else if (title.includes(w)) score += 4;
        else if (rest.includes(w)) score += 1;
        else return { item, score: 0 };
      }
      if (item.kind === "Page") score += 1;
      return { item, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}
