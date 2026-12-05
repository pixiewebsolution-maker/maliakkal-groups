import { divisions, downloads, homeFaqs, moreFaqs, productFaqs, productLines, sectors } from "./site";

export type SearchItem = { title: string; text: string; href: string; kind: string; keywords?: string };

const pages: SearchItem[] = [
  { title: "Home", text: "Together for a sustainable and equitable future.", href: "/", kind: "Page" },
  { title: "About us", text: "Mission, vision, values, aims and our iBOI product lines.", href: "/about", kind: "Page", keywords: "history mission vision values mala johnson" },
  { title: "Tenders", text: "Tenders for FPOs (food items) and for others (electricity and water). Apply online.", href: "/tenders", kind: "Page", keywords: "tender emd bank guarantee lc purchase order bid" },
  { title: "Tender for FPOs", text: "Food items from FPOs. Production cost + 50% profit margin, paid by Letter of Credit. Terms and conditions.", href: "/tenders/fpo", kind: "Page", keywords: "fpo tender food terms conditions farmer producer organisation lc profit margin" },
  { title: "Tender for Others: Electricity and Water", text: "Solar, wind, battery generators and drinking water machines. Terms and conditions.", href: "/tenders/electricity-and-water", kind: "Page", keywords: "electricity water power solar wind generator awg tender terms conditions" },
  { title: "Vendor registration", text: "Register as a vendor or FPO to apply for tenders.", href: "/registration-portal", kind: "Page", keywords: "register vendor fpo supplier gst biodata" },
  { title: "Our divisions", text: "Food and Foods 24, One Nation One Price 24, Mala Johnson DG Maliakkal Foundation, Maliakkal International Group.", href: "/divisions", kind: "Page" },
  { title: "Food and Foods", text: "Five ready-to-eat products at ₹24 each, ₹124 with the bucket; ready-to-cook millets, rice, wheat, vegetables and fruits. Retort packed. ₹24 for registered BPL families.", href: "/projects/food", kind: "Product", keywords: "tea coffee herbs immunity noodles pickle jackfruit dehydrated rice wheat millets grains retort bpl" },
  { title: "Our projects", text: "Our four main projects: Food, Foods, Power and Water. Also AWG Water and the E-Generator.", href: "/projects", kind: "Page" },
  { title: "Power project", text: "Clean power from wind and sun. Investor shares, donations and project projections.", href: "/projects/power", kind: "Page", keywords: "power energy wind solar invest shares donate projections" },
  { title: "E-Generator", text: "Battery generator from 24 kWh to 124 kWh. Silent, emission-free, replaces diesel.", href: "/projects/e-generator", kind: "Product", keywords: "generator battery power backup solar diesel inverter kwh" },
  { title: "AWG Water", text: "Safe drinking water from the atmosphere, 1000 litres a day capacity.", href: "/projects/water#generator", kind: "Product", keywords: "awg water from air drinking water machine" },
  { title: "Fresh and Alkaline Water Project from Air", text: "Drinking water made from the atmosphere and bottled locally.", href: "/projects/water", kind: "Page", keywords: "alkaline fresh water register 1024" },
  { title: "Farmer Producer Organisations (FPOs)", text: "Register your FPO and supply grains, pulses, spices, vegetables and fruit through our tenders.", href: "/fpos", kind: "Page", keywords: "fpo farmer producer organisation farmers group supply register agriculture" },
  { title: "Membership & Share Investment", text: "Become a member by buying shares of ₹1,24,000 each. Up to 45% annual profit share, subject to actual profits.", href: "/membership", kind: "Page", keywords: "membership share investment invest shareholder profit member" },
  { title: "Kissan Ki Jawan", text: "Around 2 lakh Jawans for 2 lakh panchayats, 800 district heads, state heads and a country head.", href: "/fpos#kisan-ki-jawan", kind: "Page", keywords: "kissan kisan ki jawan farmer fpo panchayat district head state head volunteer join" },
  { title: "Tender registration", text: "Tender registration for vendors and FPOs.", href: "/registration-portal", kind: "Page", keywords: "register fpo vendor tender get involved" },
  { title: "Advisory Board registration", text: "Register for the Trust Advisory Board: legal, finance, business, agriculture, export and import, research.", href: "/registration-portal/advisory-board", kind: "Page", keywords: "advisory board advisor trust register legal finance" },
  { title: "BPL family registration", text: "Families below the poverty line: register with a ration card for meals and food at ₹24.", href: "/registration-portal/bpl-family", kind: "Page", keywords: "bpl poor family ration card ₹24 meal food register" },
  { title: "Downloads", text: "Agreements, project reports, presentations, brochures and bank details.", href: "/downloads", kind: "Page", keywords: "documents files pdf agreement mou ncnd" },
  { title: "AGRIBOI", text: "iBOI agro and organic farming, AgriBOI FMCG and the Wednesday Market.", href: "/agriboi", kind: "Page", keywords: "agro organic farming agri" },
  { title: "HOMEBOI", text: "iBOI products for the home, food products and FMCG.", href: "/homeboi", kind: "Page", keywords: "home products fmcg" },
  { title: "Donate", text: "Give online, by bank transfer or by cheque.", href: "/donate", kind: "Page", keywords: "payment donation bank cheque" },
  { title: "Bank details", text: "Download our bank details for NEFT, RTGS or IMPS transfers.", href: "/donate#bank", kind: "Page", keywords: "account ifsc axis transfer neft rtgs imps payment" },
  { title: "Contact us", text: "Phone, WhatsApp, email, address, hours and department contacts.", href: "/contact", kind: "Page", keywords: "phone email address whatsapp map" },
  { title: "Product registration and service", text: "Warranty registration, annual maintenance and technician booking.", href: "/service", kind: "Page", keywords: "warranty amc technician repair" },
  { title: "Questions and answers", text: "Answers about us, payments, our products, tenders and FPOs.", href: "/faq", kind: "Page", keywords: "faq help" },
  { title: "Feedback, suggestions and complaints", text: "Tell us what you think.", href: "/feedback", kind: "Page", keywords: "complaint suggestion" },
  { title: "Shipping, cancellation and refunds", text: "Delivery times, cancellations, returns and refunds.", href: "/refunds", kind: "Page", keywords: "return refund delivery shipping" },
  { title: "Privacy policy", text: "How we collect, use and protect your information.", href: "/privacy", kind: "Page", keywords: "gdpr data cookies" },
  { title: "Terms of service", text: "The terms for using this website.", href: "/terms", kind: "Page" },
  { title: "Log in", text: "Log in to your account.", href: "/login", kind: "Page", keywords: "sign in account" },
  { title: "Create an account", text: "Register for an account.", href: "/register", kind: "Page", keywords: "sign up register account" },
];

const faqs = [
  ...homeFaqs.map((f) => ({ ...f, g: "general" })),
  ...moreFaqs.payments.map((f) => ({ ...f, g: "payments" })),
  ...productFaqs.map((f) => ({ ...f, g: "products" })),
  ...moreFaqs.accounts.map((f) => ({ ...f, g: "accounts" })),
  ...moreFaqs.fpos.map((f) => ({ ...f, g: "fpos" })),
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
  ...productLines.map((p) => ({ title: p.name, text: p.text, href: p.href, kind: "iBOI" })),
  ...sectors.map((s) => ({ title: `${s.name}: ${s.web}`, text: `${s.kind}. ${s.text}`, href: s.href, kind: "Venture", keywords: "awg water power food foods ready to eat ready to cook" })),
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
