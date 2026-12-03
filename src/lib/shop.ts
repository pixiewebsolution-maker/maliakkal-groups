/**
 * Shop catalogue. Items come from the old bossofindia.com store and pages.
 * `price: null` means "price on request": the old site listed these for
 * enquiry only, so we never invent a price.
 */

export type CategoryId = "nutrition" | "water" | "services" | "registrations";

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  price: number | null;
  /** Shown under the price, e.g. "booking fee" or "per year". */
  priceNote?: string;
  text: string;
  /** Optional product photo in /public. */
  image?: string;
  /** Extra words people might search for. */
  keywords?: string;
};

export const categories: { id: CategoryId; name: string; text: string }[] = [
  { id: "nutrition", name: "Vitamins and nutrition", text: "From our licensed pharmacy. Prices on request." },
  { id: "water", name: "Water", text: "The iBOI Water Filter Plant." },
  { id: "services", name: "Service and maintenance", text: "Annual maintenance and technician visits." },
  { id: "registrations", name: "Registrations", text: "Advisory Board, Water Project and training." },
];

export const products: Product[] = [
  // Vitamins and nutrition (Boss of India Pharmacy and Healthcare list)
  { id: "multivitamin-supreme", name: "Multivitamin Supreme, Zinc, Calcium and Vitamin D Immunity Booster Capsule", category: "nutrition", price: null, text: "Daily immunity support with zinc, calcium and vitamin D.", keywords: "immunity capsule" },
  { id: "healthvit-zinc", name: "HealthVit Zinc Gluconate 50mg Capsule", category: "nutrition", price: null, text: "Zinc supplement capsules.", keywords: "zinc" },
  { id: "muscleblaze-whey", name: "MuscleBlaze MB Fuel One Whey Protein Immunity+ Chocolate", category: "nutrition", price: null, text: "Whey protein with immunity support, chocolate flavour.", keywords: "protein gym" },
  { id: "on-gold-standard-isolate", name: "Optimum Nutrition (ON) Gold Standard 100% Whey Protein Isolate, Double Rich Chocolate", category: "nutrition", price: null, text: "Whey protein isolate powder.", keywords: "protein gym whey" },
  { id: "multivitamin-multimineral", name: "Multivitamin and Multimineral Supplement Tablet", category: "nutrition", price: null, text: "Everyday vitamins and minerals.", keywords: "tablet" },
  { id: "cobadex-czs", name: "Cobadex CZS Tablet", category: "nutrition", price: null, text: "Vitamin B complex with zinc and selenium.", keywords: "b complex" },
  { id: "vitamin-c-d3-zinc-amla", name: "Vitamin C + Vitamin D3, Zinc and Amla Extract Chewable Tablet", category: "nutrition", price: null, text: "Chewable immunity tablet with amla.", keywords: "immunity chewable" },
  { id: "fastup-charge", name: "Fast&Up Charge Natural Vitamin C and Zinc Effervescent Tablet", category: "nutrition", price: null, text: "Effervescent vitamin C and zinc.", keywords: "effervescent immunity" },
  { id: "boldfit-multivitamin-probiotics", name: "Boldfit Immunity Multi Vitamins with Probiotics Tablet", category: "nutrition", price: null, text: "Multivitamins with probiotics.", keywords: "probiotic" },
  { id: "hair-nail-biotin", name: "Hair and Nail Vitamins with Biotin", category: "nutrition", price: null, text: "Biotin for hair, skin and nails.", keywords: "biotin hair skin" },
  { id: "melatonin-10mg", name: "Melatonin 10mg Vegetarian Capsule for Calm and Restful Sleep", category: "nutrition", price: null, text: "Sleep support capsules.", keywords: "sleep" },
  { id: "shelcal-iso", name: "Shelcal-ISO Soft Gelatin Capsule", category: "nutrition", price: null, text: "Calcium supplement.", keywords: "calcium bones" },
  { id: "salmon-omega-3", name: "Salmon Omega 3 Fish Oil Capsule", category: "nutrition", price: null, text: "Omega 3 fish oil.", keywords: "fish oil heart" },
  { id: "seacod-cod-liver-oil", name: "Seacod Cod Liver Oil Capsule", category: "nutrition", price: null, text: "Cod liver oil capsules.", keywords: "fish oil" },
  { id: "calcium-d3-zinc-magnesium", name: "Calcium + Vitamin D3, Zinc, Magnesium and Alfalfa Tablets", category: "nutrition", price: null, text: "For joint health and immunity.", keywords: "joint bones calcium" },
  { id: "seven-seas-cod-liver-oil", name: "Seven Seas Original Cod Liver Oil Capsule", category: "nutrition", price: null, text: "Cod liver oil capsules.", keywords: "fish oil" },

  // Water
  { id: "water-filter-plant-booking", name: "iBOI Water Filter Plant: book with cash on delivery", category: "water", image: "/images/site/water-filter-plant.jpg", price: 5024, priceNote: "booking fee", text: "900 litres an hour, no electricity, no chemicals. Pay the balance on delivery; the fee is adjusted against your invoice and not returned if you cancel.", keywords: "filter plant purifier water treatment" },
  { id: "water-filter-plant-po", name: "iBOI Water Filter Plant: purchase order", category: "water", image: "/images/site/water-filter-plant.jpg", price: null, priceNote: "quoted on proforma invoice", text: "Send a purchase order and pay 100% against our proforma invoice.", keywords: "filter plant purifier quote" },

  // Services
  { id: "annual-maintenance", name: "Annual maintenance contract", category: "services", price: 4999, priceNote: "per year, incl. GST", text: "24×7 customer service and free, unlimited service for product defects.", keywords: "amc service warranty" },
  { id: "technician-visit", name: "Paid technician visit", category: "services", price: null, priceNote: "actual cost only", text: "No warranty or annual maintenance? Pay only the actual cost of the visit and repair.", keywords: "repair service technician" },

  // Registrations
  { id: "advisory-board", name: "Advisory Board registration", category: "registrations", price: 2048, priceNote: "not refundable", text: "Join the board that guides our projects.", keywords: "register board" },
  { id: "water-project-registration", name: "Water Project registration (producer, distributor or retailer)", category: "registrations", price: 1024, priceNote: "not refundable", text: "Take part in the Fresh and Alkaline Water Project.", keywords: "register water producer distributor retailer" },
  { id: "training-application", name: "Training and internship application", category: "registrations", price: 124, priceNote: "not refundable", text: "Application fee for training and internships.", keywords: "internship training careers" },
];

export const productById = (id: string) => products.find((p) => p.id === id);

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Minimum order value for home delivery of shop products (Janamithra policy). */
export const MIN_DELIVERY_ORDER = 500;
