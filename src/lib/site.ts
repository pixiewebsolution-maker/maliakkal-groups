/**
 * All site content lives here. Copy is adapted from the previous
 * bossofindia.com site and the Maliakkal brand card.
 */

/**
 * A stock photo (originally from Unsplash), served from this site. Masters live in
 * assets/images/photo-<id>.jpg; `npm run images` builds the sizes. To add one, download it
 * there with the same name and run the script.
 */
export const photo = (id: string) => `/images/site/photo-${id}.jpg`;

/** Sized, cropped Unsplash URL for next/image. */
/**
 * Image source for next/image. Sizing happens in src/lib/image-loader.ts, so this
 * returns the source unchanged; the width argument is kept for older call sites.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const img = (src: string, _w?: number) => src;

/**
 * The phone number as printed on the brand card: "+91 73  73   831  831".
 * Non-breaking spaces keep the wide gaps (browsers squash normal ones) and keep it on one line.
 */
const PHONE = "+91 73  73   831  831";

export const site = {
  name: "Maliakkal Groups",
  shortName: "Maliakkal",
  tagline: "Together for a sustainable and equitable future",
  description:
    "Maliakkal Groups works in renewable energy, drinking water from air (AWG), and ready-to-eat and ready-to-cook food to improve the livelihood of common people in India and abroad.",
  url: "https://www.maliakkalgroup.com",
  /** Year shown as "Serving since". */
  founded: 2026,
  /** The only phone number on the site: calls and WhatsApp. */
  phone: PHONE,
  phoneHref: "tel:+917373831831",
  whatsapp: PHONE,
  whatsappHref: "https://wa.me/917373831831",
  email: "maliakkalgroup@gmail.com",
  /** Office numbers shown in the footer. */
  landline: "+91-480-2894974",
  landlineHref: "tel:+914802894974",
  mobile: "+91-9400594974",
  mobileHref: "tel:+919400594974",
  /** The only address used anywhere on the site. */
  address: {
    lines: [
      "12/611 Maliakkal Building",
      "Parudeesa Line, Near Anganwadi",
      "Kuruvilassery Post, Mala 680732",
      "Thrissur District, Kerala, South India",
    ],
    street: "12/611 Maliakkal Building, Parudeesa Line, Near Anganwadi, Kuruvilassery Post",
    locality: "Mala",
    district: "Thrissur",
    region: "Kerala",
    postalCode: "680732",
  },
  mapsHref: "https://maps.google.com/?q=Maliakkal+Building+Kuruvilassery+Mala+Thrissur+Kerala+680732",
  hours: [
    { days: "Monday to Saturday", time: "8:00 AM to 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  /** Legal payee name for cheques / DDs. Update if the registered name changes. */
  payee: "Best Organization Service Society of India",
  payableAt: "Mala",
};

/** Contact for consultancy and administration, shown in the footer. */
export const consultancy = {
  name: "Pixie Webs LLP",
  address: "Vidya Nagar, Vidya Nagar Colony, South Kalamassery, Kalamassery, Kochi, Keralam 682022",
  landline: "0484 2274201",
  landlineHref: "tel:+914842274201",
};

export const waLink = (text: string) =>
  `${site.whatsappHref}?text=${encodeURIComponent(text)}`;

/** Main menu, in the same order as the old bossofindia.com menu. */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/registration-portal", label: "Tender Registration" },
  { href: "/registration-portal/advisory-board", label: "Advisory Board" },
  { href: "/donate", label: "Payments & Donations" },
  { href: "/downloads", label: "Downloads" },
  { href: "/about", label: "About Us" },
];

/** The "More" menu. */
export const moreNav = [
  { href: "/membership", label: "Membership & Share Investment" },
  { href: "/projects/food", label: "Food and Foods" },
  { href: "/fpos", label: "Farmer Producer Organisations (FPOs)" },
  { href: "/registration-portal/bpl-family", label: "BPL Family Registration" },
  { href: "/contact", label: "Contact Us" },
];

/** Small links in the footer's bottom bar. */
export const legalNav = [
  { href: "/feedback", label: "Feedback" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/faq", label: "FAQ" },
];

/** Pages that are not in the old menu; linked from the footer. */
export const footerExtra = [
  { href: "/membership", label: "Membership & Share Investment" },
  { href: "/fpos", label: "Farmer Producer Organisations (FPOs)" },
  { href: "/tenders", label: "Tenders" },
  { href: "/divisions", label: "Our divisions" },
  { href: "/projects", label: "Our projects" },
  { href: "/projects/food", label: "Food and Foods" },
  { href: "/projects/power", label: "Power" },
  { href: "/projects/water", label: "Water" },
  { href: "/projects/e-generator", label: "E-Generator" },
  { href: "/refunds", label: "Shipping, cancellation and refunds" },
];

export type Division = {
  slug: string;
  name: string;
  badge: string;
  /** Shown after the badge, for a division named after its head (Mala Johnson, DG, Maliakkal Foundation). */
  org?: string;
  summary: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
};

export const divisions: Division[] = [
  {
    slug: "food-and-foods-24",
    name: "Food and Foods",
    badge: "24",
    summary: "Food, ready to eat and drink, and Foods, ready to cook, for families at a fair price, and a fair market for the farmers who grow it.",
    body: "Food and Foods 24 brings ready-to-eat meals and drinks, and fresh produce, staples and packaged food to cook at home, to families at fair prices, and connects farmers with inputs, buyers and know-how. Products are quality checked and shipped from our own warehouses, and through AgriBOI FMCG and the Wednesday Market farm produce reaches shops directly, with less waste and fairer returns.",
    points: ["Quality-checked food, shipped from our warehouses", "Farm inputs, seedlings and the Wednesday Market", "AgriBOI FMCG supply chain", "Online ordering, 24×7 support"],
    image: photo("1488459716781-31db52582fe9"),
    alt: "A market stall stacked with fresh fruit and vegetables",
  },
  {
    slug: "one-nation-one-price-24",
    name: "One Nation One Price",
    badge: "24",
    summary: "The same fair price in every state, online or through participating churches.",
    body: "One Nation One Price 24 means a customer in Kerala and a customer in Punjab pay the same fair price for the same product. Order online, or, if you can't register online, through a participating local church.",
    points: ["Order online", "Or through participating local churches", "Registered vendors and FPOs", "One fair price across India"],
    image: photo("1542838132-92c53300491e"),
    alt: "Neatly arranged vegetables on the shelves of a grocery store",
  },
  {
    slug: "maliakkal-foundation",
    name: "Mala Johnson",
    badge: "DG",
    org: "Maliakkal Foundation",
    summary: "Public charitable trust (under construction), serving the deserving community with drinking water, food and livelihood.",
    body: "A public charitable trust, now under construction. Led by Mala Johnson, DG of the Maliakkal Foundation and Chairman of the Trust, it directs donations to where they are needed most.",
    points: ["Drinking water and food for families", "Livelihood support for families", "Meals and food at ₹24 for BPL families"],
    image: photo("1488521787991-ed7bbaae773c"),
    alt: "A group of smiling children posing together",
  },
  {
    slug: "maliakkal-international-group",
    name: "Maliakkal International Group",
    badge: "Pvt. Ltd",
    summary: "The company behind our trade and manufacturing in India and abroad.",
    body: "Maliakkal International Group Pvt. Ltd runs manufacturing and supply, including AWG Water and the E-Generator, and works with vendors under supply agreements.",
    points: ["Manufacturing and supply", "Water generators and E-Generators", "Supply agreements with vendors"],
    image: photo("1521791136064-7986c2920216"),
    alt: "Two people shaking hands across a table",
  },
];

/** The four main projects: Food, Foods, Power and Water. */
export const sectors = [
  {
    name: "Food",
    web: "food.maliakkalgroup.com",
    kind: "Ready to eat and drink",
    text: "Five products at ₹24 each: herbal immunity tea, herbal black coffee, noodles, pickle and dried fruits. Retort packed to keep for years.",
    href: "/projects/food#ready-to-eat",
    image: "/images/site/food-products.webp",
    alt: "Bowls of immunity herbs, stevia, goat milk powder, natural tea, black coffee, jackfruit seed coffee powder, noodles, dehydrated vegetables, pickles, dried fruits, rice, wheat, millets and grains",
  },
  {
    name: "Foods",
    web: "foods.maliakkalgroup.com",
    kind: "Ready to cook",
    text: "Dehydrated millets, rice, wheat, vegetables and fruits, made by FPOs and retort packed. Register online or through a participating church.",
    href: "/projects/food#ready-to-cook",
    image: "/images/site/foods-ready-to-cook-range.webp",
    alt: "Bowls of grains, millets and rice, a basket of fresh vegetables, and a plate of dried fruit slices",
  },
  {
    name: "Power",
    web: "power.maliakkalgroup.com",
    kind: "Clean energy",
    text: "Clean power from wind and sun. Invest through shares, donate, or see the project projections.",
    href: "/projects/power",
    image: "/images/site/power-wind-solar.webp",
    alt: "A row of small vertical wind turbines under a frame of solar panels on a rooftop",
  },
  {
    name: "Water",
    web: "water.maliakkalgroup.com",
    kind: "Fresh and alkaline water from air",
    text: "Safe drinking water made from the air, up to 1000 litres a day, with no well or pipeline.",
    href: "/projects/water",
    image: "/images/site/water-generator.jpg",
    fit: "contain",
    alt: "Three AWG Water machines: 1000, 500 and 100 litres a day",
  },
];

export const projects = [
  {
    slug: "food",
    name: "Food: ready to eat and drink",
    short: "Five products at ₹24 each: herbal immunity tea, herbal black coffee, noodles, pickle and dried fruits. Retort packed.",
    href: "/projects/food#ready-to-eat",
    image: "/images/site/food-products.webp",
    alt: "Bowls of immunity herbs, stevia, goat milk powder, natural tea, black coffee, jackfruit seed coffee powder, noodles, dehydrated vegetables, pickles, dried fruits, rice, wheat, millets and grains",
  },
  {
    slug: "foods",
    name: "Foods: ready to cook",
    short: "Dehydrated millets, rice, wheat, vegetables and fruits, made by FPOs and retort packed.",
    href: "/projects/food#ready-to-cook",
    image: "/images/site/foods-ready-to-cook-range.webp",
    alt: "Bowls of grains, millets and rice, a basket of fresh vegetables, and a plate of dried fruit slices",
  },
  {
    slug: "power",
    name: "Power",
    short: "Clean power from wind and sun. Invest through shares, donate, or see the project projections.",
    href: "/projects/power",
    image: "/images/site/power-wind-solar.webp",
    alt: "A row of small vertical wind turbines under a frame of solar panels on a rooftop",
  },
  {
    slug: "water",
    name: "Fresh and Alkaline Water Project from Air",
    short: "Drinking water made from the moisture in the air, bottled locally by the families who run it.",
    href: "/projects/water",
    image: "/images/site/water-splash.jpg",
    alt: "Clear water splashing against a blue background",
  },
  {
    slug: "water-generator",
    name: "AWG Water",
    short: "1000 litres of safe drinking water a day from the atmosphere. No well, river or pipeline needed.",
    href: "/projects/water#generator",
    image: "/images/site/water-generator.jpg",
    fit: "contain",
    alt: "Three AWG Water machines: 1000, 500 and 100 litres a day",
  },
  {
    slug: "e-generator",
    name: "E-Generator",
    short: "A silent, battery-powered replacement for diesel generators, from 24 kWh to 124 kWh.",
    href: "/projects/e-generator",
    image: "/images/site/power-wind-solar.webp",
    alt: "A row of small vertical wind turbines under a frame of solar panels on a rooftop",
  },
];

/** Who runs the projects. */
export const projectTeam: [string, string][] = [
  ["Project coordination", "FPOs worldwide"],
  ["Management and supervision", "Group 4S"],
  ["Administration and consultation", "Pixie Webs"],
  ["Sales and charity distribution points", "Churches worldwide"],
];

/** Products, services and projects offered under the iBOI™ brand. */
export const productLines = [
  { name: "iBOI Fresh Water", text: "Fresh and alkaline drinking water made from the air and bottled locally.", href: "/projects/water" },
  { name: "AWG Water", text: "Safe drinking water from the atmosphere, up to 1000 litres a day.", href: "/projects/water#generator" },
  { name: "E-Generator", text: "Battery-powered, silent and emission-free generators from 24 kWh to 124 kWh.", href: "/projects/e-generator" },
  { name: "iBOI Fresh Chicken and Meat", text: "Quality frozen meat processed and packed by Meat Products of India Ltd, a Government of Kerala undertaking.", href: "https://www.iboi24.com/iboi-fresh-chicken/page-59412472" },
  { name: "Food and Foods", text: "Organic ready-to-eat and ready-to-cook food, retort packed. Five products for ₹124 in a bucket.", href: "/projects/food" },
  { name: "iBOI Home", text: "Products for the home.", href: "/homeboi" },
  { name: "iBOI Agro and Organic Farming (AgriBOI)", text: "Inputs and produce from organic and traditional farming.", href: "/agriboi" },
  { name: "iBOI Power", text: "Clean energy projects: wind and sun.", href: "/projects/power" },
];

/** AWG Water: atmospheric water generators, for the home page and the water project page. */
export const waterGenerator = {
  name: "AWG Water",
  features: [
    "Needs no water source",
    "Safe drinking water from the atmosphere",
    "Models from 30 to 1000 litres a day",
    "Works from 20 to 45°C",
    "Built-in water treatment on smaller models",
  ],
  /** Rated output at 27°C and 80% relative humidity; it varies with air temperature and humidity. */
  models: [
    { name: "AWG Water 30", litres: 30, power: "0.7 kW", supply: "220 V single phase", weight: "60 kg", treatment: "Built in" },
    { name: "AWG Water 100", litres: 100, power: "1.8 kW", supply: "220 V single phase", weight: "135 kg", treatment: "Built in" },
    { name: "AWG Water 250", litres: 250, power: "3 kW", supply: "220 V single or 380 V three phase", weight: "250 kg", treatment: "Optional, external" },
    { name: "AWG Water 500", litres: 500, power: "4 kW", supply: "220 V single or 380 V three phase", weight: "355 kg", treatment: "Optional, external" },
    { name: "AWG Water 1000", litres: 1000, power: "8.2 kW", supply: "220 V single or 380 V three phase", weight: "455 kg", treatment: "Optional, external" },
  ],
};

/**
 * Food (ready to eat and drink): five products at ₹24 each, sold together in a bucket.
 * Foods (ready to cook): dehydrated millets, rice, wheat, vegetables and fruits.
 */
export const foodRange = {
  /** The package: five products and the bucket. */
  price: 124,
  itemPrice: 24,
  basePrice: 120,
  packing: 4,
  bplPrice: 24,
  shelfLife: "5 years",
  promises: [
    "More than 22 herbs that build immunity",
    "Retort packed to keep for years, with no preservatives",
    "Fully organic, natural and chemical-free",
    "One Nation One Price: the same price worldwide",
    "₹24 for the whole package for registered BPL families",
  ],
  readyToEat: [
    {
      name: "Herbal immunity tea",
      text: "21 herbs, stevia, goat milk powder and natural tea.",
      points: ["A blend of 21 herbs", "Stevia, a natural herbal sweetener", "Goat milk powder", "Natural tea powder", "24 ingredients in all", "Planned shelf life: at least 5 years"],
    },
    {
      name: "Herbal black coffee",
      text: "22 herbs, stevia and jackfruit seed coffee powder.",
      points: ["22 herbs", "Stevia, a natural herbal sweetener", "Jackfruit seed coffee powder", "24 ingredients in all"],
    },
    {
      name: "Noodles",
      text: "23 kinds of rice, including bamboo rice, with green jackfruit powder.",
      points: ["23 kinds of rice, including bamboo rice", "Blended with green jackfruit powder", "A little stevia", "Made by FPOs", "Retort packed"],
    },
    {
      name: "Pickle",
      text: "24 dehydrated vegetables, with pepper instead of chilli.",
      points: ["24 dehydrated vegetables", "No chilli powder", "Pepper powder instead of chilli", "Planned shelf life: 25 years"],
    },
    {
      name: "Dehydrated mixed fruits",
      text: "24 dehydrated fruits, including jackfruit.",
      points: ["24 dehydrated fruits", "Jackfruit in every mix", "Processed and packed to approved quality standards"],
    },
  ],
  readyToCook: [
    { name: "Millets", text: "Dehydrated and retort packed, ready to cook." },
    { name: "Rice", text: "Dehydrated and retort packed, ready to cook." },
    { name: "Wheat", text: "Dehydrated and retort packed, ready to cook." },
    { name: "Vegetables", text: "Dehydrated naturally, with no chemicals." },
    { name: "Fruits", text: "Dehydrated naturally, with no chemicals." },
  ],
};

/** What registered BPL families get, and the rules. */
export const bplBenefits = [
  "The full Food package for ₹24",
  "Registration is needed to get this price",
  "Send valid BPL documents when you register",
  "Packages are given based on the number of family members registered",
];

/** Retort packaging: why the food keeps, and how to make it with hot water. */
export const retort = {
  what: "Retort packing seals food in a pouch, then cooks it inside the sealed pouch at a high temperature. This kills germs, so the food stays safe and fresh for years without a fridge and without preservatives.",
  benefits: [
    ["Keeps for years", "At least 5 years for most products, and up to 25 years for the pickle."],
    ["No preservatives", "Heat inside the sealed pouch keeps the food safe, not chemicals."],
    ["No fridge needed", "Store it at room temperature, at home or on the move."],
    ["Taste and goodness", "The food is sealed in, so it keeps its taste and nutrition."],
    ["Light and strong", "Easy to carry, store and send anywhere in the world."],
  ] as [string, string][],
  prepare: [
    ["Ready to eat and drink", "Put the unopened pack in hot water for a few minutes to warm it. Open it, and it's ready."],
    ["Ready to cook", "Open the pack, add hot water as shown on the pack, cover, and wait until it is soft."],
  ] as [string, string][],
};

/** The E-Generator. */
export const eGenerator = {
  range: "24 kWh to 124 kWh",
  features: [
    "Pure sine wave power, safe for sensitive equipment",
    "Takes over instantly in a power cut, with automatic transfer",
    "Zero emissions and no noise",
    "No oil changes or engine servicing",
    "Charges from the grid in about 2 hours, or from solar panels",
    "Push-button start and mobile app monitoring",
    "Programmable modes to suit how you use power",
    "Portable design that works outdoors",
  ],
  facts: [
    ["Over 90%", "round-trip efficiency"],
    ["15+ years", "lifespan, with replaceable batteries"],
    ["2 hours", "to charge from the grid"],
  ] as [string, string][],
};

/** Registrations other than tenders, each with its own form. */
export const registrations = [
  {
    name: "Advisory Board",
    fee: "₹2,024",
    note: "Non-refundable registration fee",
    text: "Join the board that guides our projects and helps us reach the communities that need us.",
    href: "/registration-portal/advisory-board",
  },
  {
    name: "BPL family",
    fee: "Free",
    note: "Then ₹24 for the full Food package, for life",
    text: "For families below the poverty line. Register with your ration card or other proof, and we verify it.",
    href: "/registration-portal/bpl-family",
  },
];

/** Documents copied from the old site into public/assets. */
export const downloads = [
  { name: "NCND agreement", format: "Word", size: "111 KB", file: "/assets/ncnd-agreement.docx", warn: true },
  { name: "MOU template", format: "Word", size: "15 KB", file: "/assets/mou-template.docx", warn: true },
  { name: "Dealer Authorisation Certificate template", format: "PDF", size: "234 KB", file: "/assets/authorized-dealer-certificate.pdf" },
  { name: "Duties and responsibilities of service providers", format: "PDF", size: "145 KB", file: "/assets/duties-and-responsibilities-service-provider.pdf" },
  { name: "AgriBOI FMCG project report (10 March 2023)", format: "PDF", size: "2.7 MB", file: "/assets/agriboi-fmcg-project-report-2023-03-10.pdf" },
  { name: "Supply agreement for manufacturers and vendors", format: "Word", size: "52 KB", file: "/assets/supply-agreement-manufacturers-vendors.docx", warn: true },
  { name: "Wednesday Market presentation", format: "PowerPoint", size: "15.6 MB", file: "/assets/wednesday-market-presentation.pptx" },
  { name: "Water Project brochure", format: "PDF", size: "3 MB", file: "/assets/water-project-brochure.pdf" },
];

export const bankDetailsFile = { file: "/assets/bank-details.pdf", size: "97 KB" };

export const homeFaqs = [
  {
    q: "What is Maliakkal International Group Pvt. Ltd?",
    a: "Maliakkal International Group Pvt. Ltd is the company behind our trade and manufacturing in India and abroad. Together with Food and Foods 24, One Nation One Price 24 and the Maliakkal Foundation (DG: Mala Johnson, Chairman of the Trust), it runs four ventures: Power (power.maliakkalgroup.com), Water (water.maliakkalgroup.com), Food, ready to eat and drink (food.maliakkalgroup.com), and Foods, ready to cook (foods.maliakkalgroup.com).",
  },
  {
    q: "Can FPOs supply to Maliakkal Groups?",
    a: "Yes. Farmer Producer Organisations are welcome. Register on the tender portal as an FPO, upload your FPO registration certificate, and apply for open FPO tenders for food items. We contact every applicant within 5 days.",
  },
  {
    q: "Can I use the documents in the downloads list?",
    a: "Only after you receive an intimation from us. Agreements must not be altered; fill in only the required details. Ask on WhatsApp and we will send the right document.",
  },
  {
    q: "How can I reach you?",
    a: `Call or WhatsApp ${PHONE}, any time, or email maliakkalgroup@gmail.com. The office is open Monday to Saturday, 8 AM to 8 PM.`,
  },
];

export const productFaqs = [
  {
    q: "How much does the Food package cost?",
    a: "Each of the five products is ₹24, so all five cost ₹120. With ₹4 for the bucket, the package is ₹124, the same price everywhere: One Nation One Price. Registered BPL families pay just ₹24 for the whole package.",
  },
  {
    q: "How do BPL families get the package for ₹24?",
    a: `Register your family online or through a participating church, with valid documents such as your BPL ration card. Registration is required. Once we've checked the documents, you can buy the full package for ₹24. Packages are given based on the number of family members registered. Questions? Call or WhatsApp ${PHONE}.`,
  },
  {
    q: "How long does the food keep?",
    a: "At least 5 years for most products, and up to 25 years for the pickle (planned shelf lives). The food is retort packed: sealed in a pouch and heat-treated, so it needs no preservatives and no fridge.",
  },
  {
    q: "How does AWG Water make water?",
    a: "It draws in air from the atmosphere, cools it so the moisture condenses into water, then filters and treats that water so it is safe to drink. It needs electricity, but no well, river or pipeline.",
  },
  {
    q: "How much water does AWG Water make?",
    a: "Up to 1000 litres a day; smaller models make from 30 litres a day. The rated output is at 27°C and 80% humidity, and it is lower in cooler or drier air.",
  },
  {
    q: "What is the E-Generator?",
    a: "A battery-powered generator that replaces a diesel generator. It runs silently with no emissions, takes over instantly in a power cut, and charges from the grid or from solar panels. It comes from 24 kWh to 124 kWh.",
  },
  {
    q: "How do I get a price?",
    a: `Prices depend on the model and your site. Call or WhatsApp ${PHONE} or email maliakkalgroup@gmail.com, and we'll send a quote.`,
  },
];

export const moreFaqs = {
  fpos: [
    {
      q: "Can an FPO register on the tender portal?",
      a: "Yes. Farmer Producer Organisations, whether registered as a producer company or a co-operative, can register. Choose 'Farmer Producer Organisation (FPO)' as your applicant type when you fill in your registration.",
    },
    {
      q: "What does an FPO need to register?",
      a: "Your FPO's name, registration number and number of farmer members; a team name and contact person; the contact person's photo, qualification and biodata; two referees; and your FPO registration certificate. Add your GST certificate and PAN if you have them, and bank details for EMD refunds.",
    },
    {
      q: "Can an FPO register without a GSTIN?",
      a: "Yes, GST is optional when you register. If a tender needs a GSTIN, it says so under 'Who can apply'.",
    },
    {
      q: "What can FPOs supply?",
      a: "Only food items, such as rice, wheat, millets, pulses, spices, vegetables, fruit and coconut oil. Choose 'Edible products' and the products you supply in your registration.",
    },
    {
      q: "What price do you pay FPOs?",
      a: "We buy food products at the production cost plus a 50% profit margin for the producer.",
    },
    {
      q: "We are a new FPO with no tender experience. Can we apply?",
      a: "Yes. Choose 'Fresher' in your registration. We review every registration, and new FPOs are welcome.",
    },
    {
      q: "How are FPOs paid?",
      a: "Payment is secured through a Letter of Credit (LC): purchase orders are paid by 100% inland LC. Each tender says whether an EMD or bank guarantee is needed, and how much.",
    },
  ],
  payments: [
    {
      q: "How can I pay or donate?",
      a: "Online by card, net banking, UPI or wallet through a secure payment link we send on WhatsApp, by NEFT, RTGS or IMPS transfer, or by cheque or DD. See the Donate page for details.",
    },
    {
      q: "Are registration fees refundable?",
      a: "No. Registration fees, such as ₹2,024 for the Advisory Board, are not refundable.",
    },
  ],

  accounts: [
    {
      q: "How do I register for tenders?",
      a: "Create an account on the Tender Registration page, then complete your vendor registration: organisation or FPO details, team name, qualification and biodata, two referees, GST, and your documents. Submit it, and we contact you within 5 days by telephone, WhatsApp, email or post.",
    },
    {
      q: "What do your tenders ask for?",
      a: "Each tender lists the product, quantity, time to finish and the EMD or bank guarantee needed. Payment is by product purchase order with 100% inland letter of credit (LC). There are two kinds: tenders for FPOs (food items only) and tenders for others (electricity and water), each with its own terms.",
    },
    {
      q: "I'm new to tenders. Can I still apply?",
      a: "Yes. Choose 'Fresher' in your registration. Freshers and experienced vendors, FPOs, companies, firms and individuals can all register.",
    },
  ],
};

