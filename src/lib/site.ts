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
  phone: "+91 73 73 831 831",
  phoneHref: "tel:+917373831831",
  whatsapp: "+91 73 73 831 831",
  whatsappHref: "https://wa.me/917373831831",
  email: "helpworldwide24@gmail.com",
  /** The only address used anywhere on the site. */
  address: {
    lines: [
      "12/R11, Maliakkal Building",
      "Service Line, Near Anganwadi",
      "Kuruvilassery Post, Mala 680732",
      "Thrissur District, Kerala, South India",
    ],
    street: "12/R11, Maliakkal Building, Service Line, Near Anganwadi, Kuruvilassery Post",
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

export const waLink = (text: string) =>
  `${site.whatsappHref}?text=${encodeURIComponent(text)}`;

/** Main menu, in the same order as the old bossofindia.com menu. */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/registration-portal", label: "Registration Portal" },
  { href: "/donate", label: "Payments & Donations" },
  { href: "/downloads", label: "Downloads" },
  { href: "/about", label: "About Us" },
];

/** The "More" menu. */
export const moreNav = [{ href: "/contact", label: "Contact Us" }];

/** Small links in the footer's bottom bar. */
export const legalNav = [
  { href: "/feedback", label: "Feedback" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/faq", label: "FAQ" },
];

/** Pages that are not in the old menu; linked from the footer. */
export const footerExtra = [
  { href: "/tenders", label: "Tenders" },
  { href: "/divisions", label: "Our divisions" },
  { href: "/projects", label: "Current projects" },
  { href: "/projects/food", label: "Food and Foods" },
  { href: "/projects/e-generator", label: "iBOI E-Generator" },
  { href: "/refunds", label: "Shipping, cancellation and refunds" },
];

export type Division = {
  slug: string;
  name: string;
  badge: string;
  summary: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
};

export const divisions: Division[] = [
  {
    slug: "food-agri-mall-24",
    name: "Food & Agri Mall",
    badge: "24",
    summary: "Groceries and food for families, and seeds, inputs and a fair market for the farmers who grow it.",
    body: "Food & Agri Mall 24 brings fresh produce, staples and packaged food to families at fair prices, and connects farmers with inputs, buyers and know-how. Products are quality checked and shipped from our own warehouses, and through AgriBOI FMCG and the Wednesday Market farm produce reaches shops directly, with less waste and fairer returns.",
    points: ["Quality-checked food, shipped from our warehouses", "Farm inputs, seedlings and the Wednesday Market", "AgriBOI FMCG supply chain", "Online ordering, 24×7 support"],
    image: photo("1488459716781-31db52582fe9"),
    alt: "A market stall stacked with fresh fruit and vegetables",
  },
  {
    slug: "one-nation-one-price-24",
    name: "One Nation One Price",
    badge: "24",
    summary: "The same fair price in every state, through Janamithra retail outlets.",
    body: "One Nation One Price 24 means a customer in Kerala and a customer in Punjab pay the same fair price for the same product. Janamithra retail outlets carry the promise to towns across India.",
    points: ["Janamithra retail outlets", "Registered vendors and FPOs", "One fair price across India"],
    image: photo("1542838132-92c53300491e"),
    alt: "Neatly arranged vegetables on the shelves of a grocery store",
  },
  {
    slug: "maliakkal-foundation",
    name: "Maliakkal Foundation",
    badge: "DG",
    summary: "Our charitable arm, serving the deserving community with drinking water, food and livelihood.",
    body: "Led by Mala Johnson, Chairman of the Trust, the Foundation directs donations to where they are needed most. It is recognised and approved under Sections 12A and 80G of the Income Tax Act, 1961.",
    points: ["Approved under 12A and 80G", "Drinking water and food for families", "Livelihood support for families"],
    image: photo("1488521787991-ed7bbaae773c"),
    alt: "A group of smiling children posing together",
  },
  {
    slug: "maliakkal-international-group",
    name: "Maliakkal International Group",
    badge: "Pvt. Ltd",
    summary: "The company behind our trade and manufacturing in India and abroad.",
    body: "Maliakkal International Group Pvt. Ltd runs manufacturing and supply, including AWG Water and the iBOI E-Generator, and works with vendors under supply agreements.",
    points: ["Manufacturing and supply", "Water generators and E-Generators", "Supply agreements with vendors"],
    image: photo("1521791136064-7986c2920216"),
    alt: "Two people shaking hands across a table",
  },
];

/** The four ventures the group works in. */
export const sectors = [
  {
    name: "Power",
    web: "power.maliakkalgroup.com",
    kind: "Renewable energy",
    text: "Solar power and the iBOI E-Generator, a silent battery generator that replaces diesel.",
    href: "/projects/e-generator",
    image: photo("1509391366360-2e959784a276"),
    alt: "Rows of solar panels under a blue sky",
  },
  {
    name: "Water",
    web: "water.maliakkalgroup.com",
    kind: "AWG Water",
    text: "Safe drinking water from the atmosphere, 1000 litres a day, with no well or pipeline.",
    href: "/projects/water",
    image: photo("1522841147685-ec3230fd52f9"),
    alt: "Drops of condensed water on a glass pane",
  },
  {
    name: "Food",
    web: "food.maliakkalgroup.com",
    kind: "Ready to eat and drink",
    text: "Herbal immunity tea, herbal black coffee, pickle and dried fruit. Natural, with a 5-year shelf life.",
    href: "/projects/food#ready-to-eat",
    image: photo("1589778655375-3e622a9fc91c"),
    alt: "A thali of rice, flatbread and small bowls of curries",
  },
  {
    name: "Foods",
    web: "foods.maliakkalgroup.com",
    kind: "Ready to cook",
    text: "Vegetable and green jackfruit noodles, and dried vegetables. Natural, with a 5-year shelf life.",
    href: "/projects/food#ready-to-cook",
    image: photo("1586197103709-a0b1f31b76ff"),
    alt: "Chopped onion, peppers, cabbage and herbs laid out on a wooden board",
  },
];

export const projects = [
  {
    slug: "food",
    name: "Food: ready to eat and drink",
    short: "Herbal immunity tea, herbal black coffee, pickle and dried fruit. Fully organic, with a 5-year shelf life.",
    href: "/projects/food#ready-to-eat",
    image: photo("1589778655375-3e622a9fc91c"),
    alt: "A thali of rice, flatbread and small bowls of curries",
  },
  {
    slug: "foods",
    name: "Foods: ready to cook",
    short: "Vegetable and green jackfruit noodles and dried vegetables. Natural and chemical-free.",
    href: "/projects/food#ready-to-cook",
    image: photo("1586197103709-a0b1f31b76ff"),
    alt: "Chopped onion, peppers, cabbage and herbs laid out on a wooden board",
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
    name: "iBOI E-Generator",
    short: "A silent, battery-powered replacement for diesel generators, from 24 kWh to 124 kWh.",
    href: "/projects/e-generator",
    image: photo("1589276534126-adef63a95e05"),
    alt: "Solar panels in a field beside battery storage units",
  },
];

/** Products, services and projects offered under the iBOI™ brand. */
export const productLines = [
  { name: "iBOI Fresh Water", text: "Fresh and alkaline drinking water made from the air and bottled locally.", href: "/projects/water" },
  { name: "AWG Water", text: "Safe drinking water from the atmosphere, up to 1000 litres a day.", href: "/projects/water#generator" },
  { name: "iBOI E-Generator", text: "Battery-powered, silent and emission-free generators from 24 kWh to 124 kWh.", href: "/projects/e-generator" },
  { name: "iBOI Fresh Chicken and Meat", text: "Quality frozen meat processed and packed by Meat Products of India Ltd, a Government of Kerala undertaking.", href: "https://www.iboi24.com/iboi-fresh-chicken/page-59412472" },
  { name: "Food and Foods", text: "Organic ready-to-eat and ready-to-cook food with a 5-year shelf life, ₹124 a pack.", href: "/projects/food" },
  { name: "iBOI Home", text: "Products for the home.", href: "/homeboi" },
  { name: "iBOI Agro and Organic Farming (AgriBOI)", text: "Inputs and produce from organic and traditional farming.", href: "/agriboi" },
  { name: "iBOI Power", text: "Renewable energy projects: solar and wind.", href: "/projects/e-generator" },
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

/** Food (ready to eat and drink) and Foods (ready to cook). Prices are per pack. */
export const foodRange = {
  price: 124,
  basePrice: 120,
  packing: 4,
  bplPrice: 24,
  shelfLife: "5 years",
  promises: [
    "Fully organic",
    "Herbs that build immunity",
    "Natural and chemical-free",
    "Shelf life of at least 5 years, thanks to retort packing",
    "One Nation One Price: the same price worldwide",
  ],
  readyToEat: [
    { name: "Immunity herbal tea", text: "21 immunity herbs, stevia, goat milk powder and natural tea: 24 ingredients in every cup." },
    { name: "Herbal black coffee", text: "22 herbs, stevia and coffee powder made from jackfruit seeds." },
    { name: "Vegetable pickle", text: "A pickle made from 24 dehydrated vegetables." },
    { name: "Dried mixed fruits", text: "Dehydrated mixed fruits, including jackfruit." },
  ],
  readyToCook: [
    { name: "Vegetable and jackfruit noodles", text: "23 vegetables, rice and whole green jackfruit powder noodles." },
    { name: "Dried vegetables", text: "Vegetables dehydrated naturally, without chemicals, ready to cook." },
  ],
};

/** The iBOI E-Generator. */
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
    ["₹8 to ₹10", "running cost per unit, against ₹40 to ₹50 for diesel"],
    ["Over 90%", "round-trip efficiency"],
    ["15+ years", "lifespan, with replaceable batteries"],
    ["2 hours", "to charge from the grid"],
  ] as [string, string][],
};

export const registrations = [
  {
    name: "Advisory Board",
    fee: "₹2,024",
    note: "Non-refundable registration fee",
    text: "Join the board that guides our projects and helps us reach the communities that need us.",
  },
];

/** Documents copied from the old site into public/assets. */
export const downloads = [
  { name: "Project Report for Janamithra Retail Outlets", format: "Word", size: "84 KB", file: "/assets/janamithra-retail-outlet-project-report.docx" },
  { name: "NCND agreement", format: "Word", size: "111 KB", file: "/assets/ncnd-agreement.docx", warn: true },
  { name: "MOU template", format: "Word", size: "15 KB", file: "/assets/mou-template-janamithra.docx", warn: true },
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
    q: "What is Maliakkal Groups?",
    a: "Maliakkal Groups brings together Food & Agri Mall 24, One Nation One Price 24, the Maliakkal Foundation and Maliakkal International Group Pvt. Ltd. Together they run four ventures: Power (power.maliakkalgroup.com), Water (water.maliakkalgroup.com), Food, ready to eat and drink (food.maliakkalgroup.com), and Foods, ready to cook (foods.maliakkalgroup.com).",
  },
  {
    q: "Are donations tax exempt?",
    a: "Yes. The organisation is recognised and approved under Sections 12A and 80G of the Income Tax Act, 1961, so donations qualify for exemption under 80G.",
  },
  {
    q: "Can FPOs supply to Maliakkal Groups?",
    a: "Yes. Farmer Producer Organisations are welcome. Register on the tender portal as an FPO, upload your FPO registration certificate, and apply for open tenders for edible products, or fuel and energy. We contact every applicant within 5 days.",
  },
  {
    q: "Can I use the documents in the downloads list?",
    a: "Only after you receive an intimation from us. Agreements must not be altered; fill in only the required details. Ask on WhatsApp and we will send the right document.",
  },
  {
    q: "How can I reach you?",
    a: "Call or WhatsApp +91 73 73 831 831, any time, or email helpworldwide24@gmail.com. The office is open Monday to Saturday, 8 AM to 8 PM.",
  },
];

export const productFaqs = [
  {
    q: "How much do Food and Foods packs cost?",
    a: "₹124 a pack (₹120 plus ₹4 for packing), the same price everywhere: One Nation One Price. Families below the poverty line pay ₹24 a pack once they register with valid documents.",
  },
  {
    q: "How do BPL families register for ₹24 packs?",
    a: "Message us on WhatsApp or call +91 73 73 831 831, and send valid documents such as your BPL ration card and an ID proof. Once we've checked them, every pack is ₹24.",
  },
  {
    q: "How long does the food keep?",
    a: "At least 5 years. The food is retort packed, and the vegetables and fruits are dehydrated naturally, with no chemicals.",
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
    q: "What is the iBOI E-Generator?",
    a: "A battery-powered generator that replaces a diesel generator. It runs silently with no emissions, takes over instantly in a power cut, and charges from the grid or from solar panels. It comes from 24 kWh to 124 kWh.",
  },
  {
    q: "How do I get a price?",
    a: "Prices depend on the model and your site. Call or WhatsApp +91 73 73 831 831 or email helpworldwide24@gmail.com, and we'll send a quote.",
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
      a: "Our tenders are for edible products, such as rice, pulses, spices, vegetables, fruit and coconut oil, and for fuel and energy. Choose the products you supply in your registration.",
    },
    {
      q: "We are a new FPO with no tender experience. Can we apply?",
      a: "Yes. Choose 'Fresher' in your registration. We review every registration, and new FPOs are welcome.",
    },
    {
      q: "How are FPOs paid?",
      a: "Purchase orders are paid by 100% inland letter of credit (LC). Each tender says whether an EMD or bank guarantee is needed, and how much.",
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
      a: "Create an account on the Registration Portal, then complete your vendor registration: organisation or FPO details, team name, qualification and biodata, two referees, GST, and your documents. Submit it, and we contact you within 5 days by telephone, WhatsApp, email or post.",
    },
    {
      q: "What do your tenders ask for?",
      a: "Each tender lists the product, quantity, time to finish and the EMD or bank guarantee needed. Payment is by product purchase order with 100% inland letter of credit (LC). We buy edible products, and fuel and energy.",
    },
    {
      q: "I'm new to tenders. Can I still apply?",
      a: "Yes. Choose 'Fresher' in your registration. Freshers and experienced vendors, FPOs, companies, firms and individuals can all register.",
    },
  ],
};

