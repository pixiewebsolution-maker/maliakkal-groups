import { divisions, downloads, homeFaqs, moreFaqs, productFaqs, productLines, sectors } from "./site";

export type SearchItem = { title: string; text: string; href: string; kind: string; keywords?: string };

const pages: SearchItem[] = [
  { title: "Home", text: "Together for a sustainable and equitable future.", href: "/", kind: "Page" },
  { title: "About us", text: "Mission, vision, values, aims and our iBOI product lines.", href: "/about", kind: "Page", keywords: "history mission vision values mala johnson" },
  { title: "Tenders", text: "Five kinds of tender: Food (Ready to Eat & Drink), raw material for Foods (Ready to Cook), power (renewable energy) and AWG water (water from air), all only from FPO (Farmer Producer Organisations), and others such as land, vehicles and machinery. Apply online.", href: "/tenders", kind: "Page", keywords: "tender emd bank guarantee lc purchase order bid" },
  { title: "Tender for Food (Ready to Eat & Drink)", text: "FPO (Farmer Producer Organisations) supply the raw materials to make our Food (Ready to Eat & Drink): herbal immunity tea, herbal black coffee (made from dried jackfruit seeds), noodles, dehydrated vegetable pickle and dehydrated mixed fruits. Verified production cost + 50% profit margin, paid through an Inland Letter of Credit. Terms and conditions.", href: "/tenders/fpo", kind: "Page", keywords: "fpo tender food tea coffee noodles pickle fruits terms conditions farmer producer organisation lc profit margin" },
  { title: "Tender for Foods (Ready to Cook)", text: "Foods (Ready to Cook) raw materials: millets, rice, vegetables and fruits. Bank guarantee of 100% of the project cost. Terms and conditions.", href: "/tenders/foods-raw-materials", kind: "Page", keywords: "foods raw materials millets rice wheat vegetables fruits bank guarantee tender terms conditions" },
  { title: "Tender for Power (Renewable Energy)", text: "Only for FPO (Farmer Producer Organisations). Renewable energy from sun and wind, and battery storage: supply, installation and maintenance. Terms and conditions.", href: "/tenders/power", kind: "Page", keywords: "electricity power solar wind generator e-generator battery storage tender terms conditions" },
  { title: "Tender for Water (AWG Water)", text: "Only for FPO (Farmer Producer Organisations). AWG machines that make drinking water from air, and water purification and bottling: supply, installation and maintenance. Terms and conditions.", href: "/tenders/water", kind: "Page", keywords: "water awg drinking purification bottling alkaline tender terms conditions" },
  { title: "Tender for Others", text: "Land, vehicles, machinery, and other materials and services. Terms and conditions.", href: "/tenders/others", kind: "Page", keywords: "land vehicles machinery services tender terms conditions" },
  { title: "Vendor registration", text: "Register as a vendor or Farmer Producer Organisation (FPO) to apply for tenders.", href: "/registration-portal", kind: "Page", keywords: "register vendor fpo supplier gst biodata" },
  { title: "Our divisions", text: "Food & Foods 24, One Nation One Price 24, Mala Johnson DG Maliakkal Foundation, Maliakkal International Group, Indian Post Office Franchise (coming soon).", href: "/divisions", kind: "Page" },
  { title: "Food (Ready to Eat & Drink) & Foods (Ready to Cook)", text: "Food (Ready to Eat & Drink): ₹24 each, ₹154 for the full kit (Except Transport and Taxes). Foods (Ready to Cook): dehydrated items, 1 kg each at ₹124 (mixed millets and pulses, mixed rice including black rice and Rakthashali, vegetables and fruits), ₹534 for the full package (Except Transport and Taxes). Retort packed, with a proposed shelf life of 5 to 25 years. BPL families: ₹24 for Food, ₹124 for Foods (Except Transport and Taxes).", href: "/projects/food", kind: "Product", keywords: "tea coffee herbs immunity noodles pickle jackfruit dehydrated rice black rice rakthashali millets vegetables fruits retort bpl" },
  { title: "Our projects", text: "Our four main projects: Food (Ready to Eat & Drink) & Foods (Ready to Cook), Power & Water. Also AWG Water and the E-Generator.", href: "/projects", kind: "Page" },
  { title: "Power project", text: "Clean power from wind and sun. Investor shares, donations and project projections.", href: "/projects/power", kind: "Page", keywords: "power energy wind solar invest shares donate projections" },
  { title: "E-Generator", text: "Battery generator from 24 kWh to 124 kWh. Silent, emission-free, replaces diesel.", href: "/projects/e-generator", kind: "Product", keywords: "generator battery power backup solar diesel inverter kwh" },
  { title: "AWG Water", text: "Safe drinking water from the atmosphere, 1000 litres a day capacity.", href: "/projects/water#generator", kind: "Product", keywords: "awg water from air drinking water machine" },
  { title: "Global Food Security Mission", text: "Proposed food supply and food material storage programmes for BPL families worldwide: storage categories, dals, storage facilities, the food security plan and how donors can help.", href: "/projects/food-security", kind: "Page", keywords: "storage warehouse donors sponsors dals pulses procurement" },
  { title: "Community Water Security & Public Welfare Mission", text: "Community drinking water stations with 1,000 litres a day AWG machines, ₹45,00,000 a machine including a 10-year AMC. Sponsor a machine, a station or a district.", href: "/projects/water#donors", kind: "Page", keywords: "awg water donors sponsor station alkaline" },
  { title: "Buy Food & Foods", text: "Food (Ready to Eat & Drink) ₹154: 5 packs × ₹24 plus ₹34 packing materials. Foods (Ready to Cook) ₹534: 4 packs × ₹124 plus ₹38 packing materials. Single items: ₹24 each for Food, ₹124 each for Foods. All prices (Except Transport and Taxes).", href: "/#buy", kind: "Page", keywords: "buy purchase order donate bucket price" },
  { title: "Fresh & Alkaline Water Project from Air", text: "Drinking water made from the atmosphere and bottled locally.", href: "/projects/water", kind: "Page", keywords: "alkaline fresh water register 1024" },
  { title: "FPO (Farmer Producer Organisations)", text: "Register your FPO and supply grains, pulses, spices, vegetables and fruit through our tenders.", href: "/fpos", kind: "Page", keywords: "fpo farmer producer organisation farmers group supply register agriculture" },
  { title: "Membership Includes Share Investment", text: "Membership includes share investment. The proposed share value ranges from 1.24 paise to ₹1.24 lakh per share (Except Transport and Taxes). Up to 45% annual profit share, subject to actual profits.", href: "/membership", kind: "Page", keywords: "membership share investment invest shareholder profit member" },
  { title: "Kissan Ki Jawan", text: "With retired military personnel and Farmer Producer Organisations (FPO) worldwide.", href: "/fpos#kisan-ki-jawan", kind: "Page", keywords: "kissan kisan ki jawan retired military ex-servicemen soldier farmer fpo panchayat district head state head volunteer join" },
  { title: "Tender registration", text: "Tender registration for vendors and FPO (Farmer Producer Organisations).", href: "/registration-portal", kind: "Page", keywords: "register fpo vendor tender get involved" },
  { title: "Advisory Board registration", text: "Register for the Trust Advisory Board: legal, finance, business, agriculture, export and import, research.", href: "/registration-portal/advisory-board", kind: "Page", keywords: "advisory board advisor trust register legal finance" },
  { title: "BPL family registration", text: "Families below the poverty line: register with a ration card for meals and food at ₹24 (Except Transport and Taxes).", href: "/registration-portal/bpl-family", kind: "Page", keywords: "bpl poor family ration card ₹24 meal food register" },
  { title: "Downloads", text: "Agreements, project reports, presentations, brochures and bank details.", href: "/downloads", kind: "Page", keywords: "documents files pdf agreement mou ncnd" },
  { title: "AGRIBOI", text: "iBOI agro and organic farming, AgriBOI FMCG and the Wednesday Market.", href: "/agriboi", kind: "Page", keywords: "agro organic farming agri" },
  { title: "HOMEBOI", text: "iBOI products for the home, food products and FMCG.", href: "/homeboi", kind: "Page", keywords: "home products fmcg" },
  { title: "Donate", text: "Give online, by bank transfer or by cheque.", href: "/donate", kind: "Page", keywords: "payment donation bank cheque" },
  { title: "Bank details", text: "Download our bank details for NEFT, RTGS or IMPS transfers.", href: "/donate#bank", kind: "Page", keywords: "account ifsc axis transfer neft rtgs imps payment" },
  { title: "Contact us", text: "Phone, WhatsApp, email, address, hours and department contacts.", href: "/contact", kind: "Page", keywords: "phone email address whatsapp map" },
  { title: "Product registration and service", text: "Warranty registration, annual maintenance and technician booking.", href: "/service", kind: "Page", keywords: "warranty amc technician repair" },
  { title: "Questions and answers", text: "Answers about us, payments, our products, tenders and FPO (Farmer Producer Organisations).", href: "/faq", kind: "Page", keywords: "faq help" },
  { title: "Complaint Cell", text: "Send a complaint about an order, payment, tender or registration, and get a complaint number.", href: "/complaints", kind: "Page", keywords: "complaint grievance problem refund" },
  { title: "Current Stage", text: "Check how your tender, registration or complaint is going with its number and your mobile number.", href: "/track", kind: "Page", keywords: "track status stage pending approval" },
  { title: "Feedback and suggestions", text: "Tell us what you think.", href: "/feedback", kind: "Page", keywords: "suggestion" },
  { title: "Cancellation & Refund Policy", text: "When payments can be cancelled or refunded, how to ask, and how long it takes.", href: "/refunds", kind: "Page", keywords: "return refund cancel cancellation razorpay payment" },
  { title: "Shipping & Delivery Policy", text: "Where we deliver, how long delivery takes, and how online services are delivered.", href: "/shipping", kind: "Page", keywords: "shipping delivery courier india post dispatch" },
  { title: "Pricing", text: "Prices for Food & Foods, tender application fees, registrations and annual maintenance.", href: "/pricing", kind: "Page", keywords: "price prices fee fees cost rupees gst" },
  { title: "Privacy Policy", text: "How we collect, use, share and protect your information, including payments through Razorpay.", href: "/privacy", kind: "Page", keywords: "privacy data cookies dpdp gdpr razorpay" },
  { title: "Terms & Conditions", text: "The terms for using this website, the tender portal, orders, donations and payments.", href: "/terms", kind: "Page", keywords: "terms conditions agreement" },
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
