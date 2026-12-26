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
 * The phone number, spaced the same everywhere: "+91  73 73    831 831".
 * Non-breaking spaces keep the wide gaps (browsers squash normal ones) and keep it on one line.
 */
const PHONE = "+91  73 73    831 831";

export const site = {
  name: "Maliakkal Groups",
  /** The registered company that runs the website and takes payments (Razorpay account holder). */
  legalName: "Maliakkal International Group Pvt. Ltd.",
  shortName: "Maliakkal",
  tagline: "Together for a sustainable and equitable future",
  description:
    "Maliakkal Groups works in renewable energy, drinking water from air (AWG), and ready-to-eat and ready-to-cook food to improve the livelihood of common people in India and abroad.",
  url: "https://www.maliakkalgroup.com",
  /** For the copyright line in the footer and search engines. Not shown as "Serving since", by request. */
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
  /** The registered office: the only address used anywhere on the site. */
  address: {
    label: "Registered office",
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
  address: "Vidya Nagar, Vidya Nagar Colony, Kalamassery, Kochi, Keralam 682022, India",
  /** Not shown for now, as the client asked. To come back later as "+91-484-2274201/73 73 831 831". */
  landline: "0484 2274201",
  landlineHref: "tel:+914842274201",
};

export const waLink = (text: string) =>
  `${site.whatsappHref}?text=${encodeURIComponent(text)}`;

export type NavLink = { href: string; label: string; children?: { href: string; label: string }[] };

/** Main menu, in the same order as the old bossofindia.com menu. */
export const nav: NavLink[] = [
  { href: "/", label: "Home" },
  {
    href: "/registration-portal",
    label: "Tender Registration",
    /** A drop-down: registration first, then each tender on its own page. */
    children: [
      { href: "/registration-portal", label: "Tender registration" },
      { href: "/tenders/fpo", label: "Tender for Food (Only. FPO)" },
      { href: "/tenders/foods-raw-materials", label: "Tender for Foods (Only. FPO)" },
      { href: "/tenders/power", label: "Tender for Power (Renewable Energy)" },
      { href: "/tenders/water", label: "Tender for Water (Water from Air)" },
      { href: "/tenders", label: "All tenders" },
      { href: "/track", label: "Check Current Stage" },
    ],
  },
  { href: "/registration-portal/advisory-board", label: "Advisory Board" },
  { href: "/donate", label: "Payments & Donations" },
  { href: "/downloads", label: "Downloads" },
  { href: "/about", label: "About Us" },
];

/** The "More" menu. */
export const moreNav = [
  { href: "/membership", label: "Membership Includes Share Investment" },
  { href: "/projects/food", label: "Food (Ready to Eat & Drink) & Foods (Ready to Cook)" },
  { href: "/fpos", label: "FPO (Farmer Producer Organisations)" },
  { href: "/registration-portal/bpl-family", label: "BPL Family Registration" },
  { href: "/track", label: "Check Current Stage" },
  { href: "/complaints", label: "Complaint Cell" },
  { href: "/contact", label: "Contact Us" },
];

/** Small links in the footer's bottom bar. */
export const legalNav = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refunds", label: "Cancellation & Refund Policy" },
  { href: "/shipping", label: "Shipping & Delivery Policy" },
  { href: "/pricing", label: "Pricing" },
  { href: "/complaints", label: "Complaint Cell" },
  { href: "/feedback", label: "Feedback" },
  { href: "/faq", label: "FAQ" },
];

/** Pages that are not in the old menu; linked from the footer. */
export const footerExtra = [
  { href: "/fpos", label: "FPO (Farmer Producer Organisations)" },
  { href: "/tenders", label: "Tenders" },
  { href: "/divisions", label: "Our divisions" },
  { href: "/projects", label: "Our projects" },
  { href: "/projects/food", label: "Food (Ready to Eat & Drink) & Foods (Ready to Cook)" },
  { href: "/projects/food-security", label: "Global Food Security Mission" },
  { href: "/projects/power", label: "Power" },
  { href: "/projects/water", label: "Water" },
  { href: "/projects/e-generator", label: "E-Generator" },
];

export type Division = {
  slug: string;
  name: string;
  badge?: string;
  /** Shown after the badge, for a division named after its head (Mala Johnson, DG, Maliakkal Foundation). */
  org?: string;
  /** A short line under the name, such as "(Except Transport and Taxes)". */
  note?: string;
  summary: string;
  body: string;
  points: string[];
  /** Left out for a division that has no photo yet; an envelope is shown instead. */
  image?: string;
  alt?: string;
};

export const divisions: Division[] = [
  {
    slug: "food-and-foods-24",
    name: "Food (Ready to Eat & Drink) & Foods (Ready to Cook)",
    summary: "Food (Ready to Eat & Drink) and Foods (Ready to Cook), for families at a fair price, and a fair market for the farmers who grow it.",
    body: "Food (Ready to Eat & Drink) & Foods (Ready to Cook) brings ready-to-eat meals and drinks, and fresh produce, staples and packaged food to cook at home, to families at fair prices, and connects farmers with inputs, buyers and know-how. Products are quality checked and shipped from our own warehouses, and through AgriBOI FMCG and the Wednesday Market farm produce reaches shops directly, with less waste and fairer returns.",
    points: ["Quality-checked food, shipped from our warehouses", "Farm inputs, seedlings and the Wednesday Market", "AgriBOI FMCG supply chain", "Online ordering, 24×7 support"],
    image: photo("1488459716781-31db52582fe9"),
    alt: "A market stall stacked with fresh fruit and vegetables",
  },
  {
    slug: "one-nation-one-price-24",
    name: "One Nation One Price",
    note: "(Except Transport and Taxes)",
    summary: "One Nation, One Price (Except Transport and Taxes) — ensuring uniform and affordable pricing for our products, especially Food (Ready to Eat & Drink) & Foods (Ready to Cook).",
    body: "One Nation One Price (Except Transport and Taxes) means a customer in Kerala and a customer in Punjab pay the same fair price for the same product. Order online, or, if you can't register online, through a participating local Christian church.",
    points: ["Order online", "Or through participating local Christian churches", "Registered vendors and FPO (Farmer Producer Organisations)", "One fair price across India"],
    image: photo("1542838132-92c53300491e"),
    alt: "Neatly arranged vegetables on the shelves of a grocery store",
  },
  {
    slug: "maliakkal-foundation",
    name: "Mala Johnson",
    badge: "DG",
    org: "Maliakkal Foundation",
    summary: "A public charitable trust, NGO (under construction), serving the deserving community with drinking water, food and livelihood.",
    body: "A public charitable trust and NGO, now under construction. Led by Mala Johnson, DG of the Maliakkal Foundation, it directs donations to where they are needed most.",
    points: ["Drinking water and food for families", "Livelihood support for families", "Meals and food at ₹24 (Except Transport and Taxes) for BPL families"],
    image: photo("1488521787991-ed7bbaae773c"),
    alt: "A group of smiling children posing together",
  },
  {
    slug: "maliakkal-international-group",
    name: "Maliakkal International Group",
    badge: "Pvt. Ltd",
    summary: "The leading group of companies.",
    body: "Maliakkal International Group Pvt. Ltd runs manufacturing and supply, including AWG Water and the E-Generator, and works with vendors under supply agreements.",
    points: ["Manufacturing and supply", "Water generators and E-Generators", "Supply agreements with vendors"],
    image: photo("1521791136064-7986c2920216"),
    alt: "Two people shaking hands across a table",
  },
  {
    slug: "indian-post-office",
    name: "Indian Post Office Franchise",
    badge: "Coming soon",
    summary: "Coming soon.",
    body: "Our Indian Post Office franchise is coming soon.",
    points: [],
  },
];

/** The four main projects: Food, Foods, Power and Water. */
export const sectors = [
  {
    name: "Food",
    web: "food.maliakkalgroup.com",
    kind: "(Ready to Eat & Drink)",
    text: "₹24 (Except Transport and Taxes) each: herbal immunity tea, herbal black coffee (made from dried jackfruit seeds), noodles, pickle and dehydrated mixed fruits. Retort packed, with a proposed shelf life of 5 to 25 years.",
    href: "/projects/food#ready-to-eat",
    image: "/images/site/food-range-packs.jpg",
    alt: "The Food (Ready to Eat & Drink) packs: immunity tea, herbal black coffee, noodles, vegetable pickle and dehydrated mixed fruits, each ₹24",
  },
  {
    name: "Foods",
    web: "foods.maliakkalgroup.com",
    kind: "(Ready to Cook)",
    text: "Dehydrated items, 1 kg each at ₹124 (Except Transport and Taxes): mixed millets and pulses, mixed rice, vegetables and fruits. ₹534 (Except Transport and Taxes) for the full package, ₹124 for registered BPL families (Except Transport and Taxes). Retort packed.",
    href: "/projects/food#ready-to-cook",
    image: "/images/site/foods-range-packs.jpg",
    alt: "The four Foods (Ready to Cook) packs: mixed millets and pulses, mixed rice, dehydrated vegetables and dehydrated fruits, each 1 kg for ₹124",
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
    name: "Food (Ready to Eat & Drink)",
    short: "₹24 (Except Transport and Taxes) each: herbal immunity tea, herbal black coffee (made from dried jackfruit seeds), noodles, pickle and dehydrated mixed fruits. Retort packed.",
    href: "/projects/food#ready-to-eat",
    image: "/images/site/food-range-packs.jpg",
    fit: "contain",
    alt: "The Food (Ready to Eat & Drink) packs: immunity tea, herbal black coffee, noodles, vegetable pickle and dehydrated mixed fruits, each ₹24",
  },
  {
    slug: "foods",
    name: "Foods (Ready to Cook)",
    short: "Dehydrated items, 1 kg each at ₹124 (Except Transport and Taxes): mixed millets and pulses, mixed rice, vegetables and fruits. ₹534 (Except Transport and Taxes) for the full package, ₹124 for registered BPL families (Except Transport and Taxes). Retort packed.",
    href: "/projects/food#ready-to-cook",
    image: "/images/site/foods-range-packs.jpg",
    fit: "contain",
    alt: "The four Foods (Ready to Cook) packs: mixed millets and pulses, mixed rice, dehydrated vegetables and dehydrated fruits, each 1 kg for ₹124",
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
    name: "Fresh & Alkaline Water Project from Air",
    short: "Drinking water made from the moisture in the air, bottled locally by the families who run it.",
    href: "/projects/water",
    image: "/images/site/awg-machine-1000l.png",
    alt: "An AWG Water machine that makes up to 1000 litres of drinking water a day from the air",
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
    image: "/images/site/e-gen.png",
    fit: "contain",
    alt: "The E Gen generator set: a blue and grey cabinet marked power.maliakkalgroup.com, with a control panel and power sockets",
  },
];

/** Share investment, shown on the home page, the membership page and the Power page. */
export const shares = {
  value: "1.24 paise to ₹1.24 lakh",
  text: "The proposed share value ranges from 1.24 paise to ₹1.24 lakh per share (Except Transport and Taxes).",
  facts: [
    ["Proposed share value", "1.24 paise to ₹1.24 lakh per share (Except Transport and Taxes)"],
    ["Who can invest", "Individuals above 18"],
    ["Annual profit share", "Up to 45%, subject to actual profits"],
    ["How to pay", "Cheque or digital payment"],
  ] as [string, string][],
  interestText: "Hello, I am interested in share investment with Maliakkal Groups. Please send me the details.",
};

/** The nine management divisions, shown at the bottom of every page. */
export const managementDivisions = {
  title: "Our Nine Departments and Management",
  intro:
    "Our operations are structured across nine divisions, working together to ensure effective management, sustainable development and public welfare.",
  items: [
    ["Food (Ready to Eat & Drink)", "Ready-to-eat food and ready-to-drink beverages: noodles, vegetable pickle, dehydrated mixed fruits, immunity tea and immunity black coffee. Retort packed, so nothing needs cooking or a fridge."],
    ["Foods (Ready to Cook)", "Ready-to-cook food products, the raw material of natural food: mixed millets and pulses, mixed rice, dehydrated vegetables and dehydrated fruits, in 1 kg packs."],
    ["Power", "Renewable energy solutions from sun and wind, with battery storage and the silent E-Generator that replaces diesel generators."],
    ["Water", "Production of clean, alkaline drinking water from air. The machines make up to 1000 litres a day, with no well, river or pipeline."],
    ["FPO (Farmer Producer Organisation)", "Agricultural production, manufacturing and worldwide project coordination. Farmers' organisations grow and make our Food & Foods, and are paid the production cost plus a 50% profit margin."],
    ["Group 4S (Ex-Military Teams)", "Management, supervision, monitoring and security. They supervise production units and quality, check raw materials and packing, and oversee BPL family registrations."],
    ["Pixie Webs LLP", "Administration & consultancy. They run the website, the tender portal and online registrations, keep the records, and give technical support."],
    ["Christian Churches Worldwide", "Public registration, product purchases and charity distribution through participating Christian churches. They help people who can't register online and give food packages to registered BPL families."],
    ["Maliakkal International Group Pvt. Ltd.", "Corporate governance and finalisation of the Board of Directors. The company runs manufacturing and supply, and works with vendors under supply agreements."],
  ] as [string, string][],
  /** After the nine, numbered "9+1". */
  extra: { number: "9+1", name: "NGO (Under Construction)" },
};

/** Who runs the projects: each partner's role and responsibilities. */
export const projectTeam: { org: string; role: string; duties: string[] }[] = [
  {
    org: "Farmer Producer Organisations (FPO) worldwide",
    role: "Project management and coordination",
    duties: [
      "Produce Food (Ready to Eat & Drink) & Foods (Ready to Cook), and coordinate production in their area",
      "Disclose production costs transparently, with the documents to support them",
      "Keep to quality, hygiene and food safety rules in CCTV-monitored units",
      "Deliver on time, to the quantity and packing in each tender",
    ],
  },
  {
    org: "Group 4S (Ex-Military Teams) worldwide",
    role: "Management and supervision",
    duties: [
      "Supervise production units and quality control",
      "Check raw materials, water sources, production and packing",
      "Supervise BPL registrations at participating Christian churches",
    ],
  },
  {
    org: "Pixie Webs LLP",
    role: "Administration and consultation",
    duties: [
      "Run the website, the tender portal and online registrations",
      "Handle vendor, Farmer Producer Organisation (FPO) and BPL family records",
      "Give consultation and technical support on request",
    ],
  },
  {
    org: "Christian Churches worldwide",
    role: "Charity distribution points",
    duties: [
      "Act as distribution points for Food (Ready to Eat & Drink) & Foods (Ready to Cook)",
      "Give Food (Ready to Eat & Drink) packages to registered BPL families",
      "Help people who can't register online",
    ],
  },
];

/** Products, services and projects offered under the iBOI™ brand. */
export const productLines = [
  { name: "iBOI Fresh Water", text: "Fresh and alkaline drinking water made from the air and bottled locally.", href: "/projects/water" },
  { name: "AWG Water", text: "Safe drinking water from the atmosphere, up to 1000 litres a day.", href: "/projects/water#generator" },
  { name: "E-Generator", text: "Battery-powered, silent and emission-free generators from 24 kWh to 124 kWh.", href: "/projects/e-generator" },
  { name: "iBOI Fresh Chicken & Meat", text: "Quality frozen meat processed and packed by Meat Products of India Ltd, a Government of Kerala undertaking.", href: "https://www.iboi24.com/iboi-fresh-chicken/page-59412472" },
  { name: "Food (Ready to Eat & Drink) & Foods (Ready to Cook)", text: "Organic ready-to-eat and ready-to-cook food, retort packed. The full Food kit is ₹154 (Except Transport and Taxes).", href: "/projects/food" },
  { name: "iBOI Home", text: "Products for the home.", href: "/homeboi" },
  { name: "iBOI Agro & Organic Farming (AgriBOI)", text: "Inputs and produce from organic and traditional farming.", href: "/agriboi" },
  { name: "iBOI Power", text: "Clean energy projects: wind and sun.", href: "/projects/power" },
];

/** AWG Water: atmospheric water generators, for the home page and the water project page. */
export const waterGenerator = {
  name: "AWG Water",
  image: "/images/site/awg-machine-1000l.png",
  alt: "An AWG Water machine that makes up to 1000 litres of drinking water a day from the air",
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
 * Food (Ready to Eat & Drink): five products at ₹24 each, sold together in a bucket.
 * Foods (Ready to Cook): four dehydrated items, 1 kg each: mixed millets and pulses, mixed rice, vegetables and fruits.
 */
export const foodRange = {
  /** The bucket the Food & Foods packs are given out in. */
  bucket: { image: "/images/site/bucket-we-serve.png", alt: "The Food (Ready to Eat & Drink) & Foods (Ready to Cook) bucket: a clear plastic bucket with a lid and handle, with a picture of Jesus, the words \"we serve food and foods\" and the Bible verse Matthew 11:28" },
  /** The package: five products and the bucket. */
  price: 154,
  itemPrice: 24,
  /** The bucket and packing: 5 × ₹24 = ₹120, plus ₹34 = ₹154. */
  bucketPrice: 34,
  /** The five packs and both sides of the bucket, shown together: the buckets behind, the packs in front. */
  set: { image: "/images/site/food-kit-set.jpg", alt: "The Food (Ready to Eat & Drink) set: behind, both sides of the bucket, one with \"we serve food and foods\" and Matthew 11:28, the other with Acts 16:31 and Acts 4:12; in front, the Immunity Tea, Herbal Black Coffee, Noodles, Vegetable Pickle and Dehydrated Mixed Fruits packs, ₹24 each" },
  bplPrice: 24,
  /** Foods (Ready to Cook): items of 1 kg each. */
  foods: {
    itemPrice: 124,
    weight: "1 kg",
    price: 534,
    bplPrice: 124,
    /** The bucket and packing: 4 × ₹124 = ₹496, plus ₹38 = ₹534. */
    bucketPrice: 38,
    set: { image: "/images/site/foods-kit-set.jpg", alt: "The Foods (Ready to Cook) set: behind, both sides of the bucket, one with \"we serve food and foods\" and Matthew 11:28, the other with Acts 16:31 and Acts 4:12; in front, the Mixed Rice, Dehydrated Vegetables, Mixed Millets & Pulses and Dehydrated Fruits packs, 1 kg and ₹124 each" },
  },
  /** Proposed, depending on the product and the validated preservation process. */
  shelfLife: { min: 5, max: 25, text: "Proposed shelf life: a minimum of 5 years and a maximum of 25 years, depending on the product and validated preservation process." },
  promises: [
    "More than 22 herbs that build immunity",
    "Retort packed, with a proposed shelf life of 5 to 25 years",
    "Fully organic, natural and chemical-free",
    "One Nation One Price (Except Transport and Taxes): the same price worldwide",
    "₹24 (Except Transport and Taxes) for the whole package for registered BPL families",
  ],
  /** Herbal immunity tea: every ingredient and its share of the blend. Adds up to 100%. */
  teaIngredients: [
    ["Tulsi", 12],
    ["Ginger", 8],
    ["Amla", 8],
    ["Lemongrass", 8],
    ["Cinnamon", 6],
    ["Turmeric", 5],
    ["Licorice Root", 5],
    ["Moringa Leaves", 5],
    ["Hibiscus", 5],
    ["Orange Peel", 5],
    ["Black Pepper", 3],
    ["Green Tea", 5],
    ["Cardamom", 3],
    ["Cloves", 2],
    ["Fennel Seeds", 3],
    ["Coriander Seeds", 3],
    ["Ashwagandha Root", 3],
    ["Neem Leaves", 2],
    ["Brahmi", 2],
    ["Rose Petals", 3],
    ["Black Cumin (Kalonji)", 4],
  ] as [string, number][],
  readyToEat: [
    {
      name: "Herbal immunity tea",
      kind: "drink",
      image: "/images/site/food-pack-tea.jpg",
      alt: "The Immunity Tea pack: ready to drink, 100 ml, ₹24, with its list of ingredients",
      text: "21 herbs and spices: Tulsi, Ginger, Amla, Lemongrass, Cinnamon, Turmeric, Licorice Root, Moringa Leaves, Hibiscus, Orange Peel, Black Pepper, Green Tea, Cardamom, Cloves, Fennel Seeds, Coriander Seeds, Ashwagandha Root, Neem Leaves, Brahmi, Rose Petals, Black Cumin (Kalonji)",
      points: ["21 herbs and spices", "Tulsi, ginger, amla and lemongrass", "With green tea", "Full ingredients below"],
    },
    {
      name: "Herbal black coffee (made from dried jackfruit seeds)",
      kind: "drink",
      image: "/images/site/food-pack-coffee.jpg",
      alt: "The Herbal Black Coffee pack, made from dried jackfruit seeds: ready to drink, 100 ml, ₹24, with its list of ingredients",
      text: "Dried jackfruit seed coffee with 23 herbs, including mint leaf.",
      points: ["24 ingredients in all", "Dried jackfruit seeds as the coffee base", "23 herbs, including mint leaf and stevia", "100 ml pack"],
    },
    {
      name: "Noodles",
      kind: "eat",
      image: "/images/site/food-pack-noodles.jpg",
      alt: "The Noodles pack: ready to eat, 100 g, ₹24",
      text: "23 kinds of rice, including bamboo rice, with green jackfruit powder.",
      points: ["23 kinds of rice, including bamboo rice", "Blended with green jackfruit powder", "A little stevia", "Made by FPO (Farmer Producer Organisations)", "Retort packed", "100 g pack"],
    },
    {
      name: "Pickle",
      kind: "eat",
      image: "/images/site/food-pack-pickle.jpg",
      alt: "The Vegetable Pickle pack: ready to eat, 100 ml, ₹24",
      text: "24 dehydrated vegetables, with pepper instead of chilli.",
      points: ["24 dehydrated vegetables", "No chilli powder", "Pepper powder instead of chilli", "100 ml pack"],
    },
    {
      name: "Dehydrated mixed fruits",
      kind: "eat",
      image: "/images/site/food-pack-fruits.jpg",
      alt: "The Dehydrated Mixed Fruits pack: ready to eat, 100 g, ₹24",
      text: "24 dehydrated fruits, including jackfruit.",
      points: ["24 dehydrated fruits", "Jackfruit in every mix", "Processed and packed to approved quality standards", "100 g pack"],
    },
  ],
  /** Foods (Ready to Cook): four items, 1 kg each. */
  foodsDescription: "Dehydrated items produced by Farmer Producer Organisations (FPO): mixed millets and pulses, mixed rice, vegetables and fruits. All are dehydrated and packed using suitable retort packaging technology to preserve their quality.",
  foodsDetails: [
    ["Price per item", "₹124 (Except Transport and Taxes)"],
    ["Net weight per item", "1 kg"],
    ["Full package (every item)", "₹534 (Except Transport and Taxes)"],
    ["Registered BPL families", "₹124 (Except Transport and Taxes) for the full package"],
    ["Product type", "Ready to cook"],
    ["Packaging", "Retort packaging"],
  ] as [string, string][],
  readyToCook: [
    { name: "Mixed millets & pulses", text: "Dehydrated. 1 kg, ₹124 (Except Transport and Taxes).", image: "/images/site/foods-pack-millets.jpg", alt: "The Foods (Ready to Cook) Mixed Millets & Pulses pack: 1 kg, ₹124" },
    { name: "Mixed dehydrated rice", text: "Including black rice and Rakthashali. 1 kg, ₹124 (Except Transport and Taxes).", image: "/images/site/foods-pack-rice.jpg", alt: "The Foods (Ready to Cook) Mixed Rice pack, with black rice and Rakthashali: 1 kg, ₹124" },
    { name: "Dehydrated vegetables", text: "1 kg, ₹124 (Except Transport and Taxes).", image: "/images/site/foods-pack-vegetables.jpg", alt: "The Foods (Ready to Cook) Dehydrated Vegetables pack: 1 kg, ₹124" },
    { name: "Dehydrated fruits", text: "1 kg, ₹124 (Except Transport and Taxes).", image: "/images/site/foods-pack-fruits.jpg", alt: "The Foods (Ready to Cook) Dehydrated Fruits pack: 1 kg, ₹124" },
  ],
};

/** What registered BPL families get, and the rules. */
export const bplBenefits = [
  "The full Food (Ready to Eat & Drink) package for ₹24 (Except Transport and Taxes)",
  "The full Foods (Ready to Cook) package for ₹124 (Except Transport and Taxes)",
  "Registration is needed to get this price",
  "Send valid BPL documents when you register",
  "Packages are given based on the number of family members registered",
];

/** Retort packaging: why the food keeps, and how to make it with hot water. */
export const retort = {
  what: "Retort packing seals food in a pouch, then cooks it inside the sealed pouch at a high temperature. This kills germs, so the food stays safe and fresh for years without a fridge and without preservatives.",
  benefits: [
    ["Keeps for years", "A proposed shelf life of a minimum of 5 years and a maximum of 25 years, depending on the product and validated preservation process."],
    ["No preservatives", "Heat inside the sealed pouch keeps the food safe, not chemicals."],
    ["No fridge needed", "Store it at room temperature, at home or on the move."],
    ["Taste and goodness", "The food is sealed in, so it keeps its taste and nutrition."],
    ["Light and strong", "Easy to carry, store and send anywhere in the world."],
  ] as [string, string][],
  prepare: [
    ["Ready to eat & drink", "Put the unopened pack in hot water for a few minutes to warm it. Open it, and it's ready."],
    ["Ready to cook", "Open the pack, add hot water as shown on the pack, cover, and wait until it is soft."],
  ] as [string, string][],
};

/** The E-Generator. */
export const eGenerator = {
  image: "/images/site/e-gen.png",
  alt: "The E Gen generator set: a blue and grey cabinet marked power.maliakkalgroup.com, with a control panel and power sockets",
  range: "24 kWh to 124 kWh",
  /** From the E-Gen proposal: running cost per unit of electricity. */
  runningCost: "It costs about ₹8 to ₹10 a unit to run, against ₹40 to ₹50 for a diesel generator.",
  features: [
    "Pure sine wave power, safe for sensitive equipment",
    "Takes over instantly in a power cut, with automatic transfer",
    "Zero emissions and no noise",
    "No oil changes or engine servicing",
    "Charges from the grid in about 2 hours, or from solar panels",
    "Push-button start and mobile app monitoring",
    "Programmable modes to suit how you use power",
    "Portable design that works outdoors",
    "About ₹8 to ₹10 a unit to run, against ₹40 to ₹50 for a diesel generator",
  ],
  facts: [
    ["Over 90%", "round-trip efficiency"],
    ["15+ years", "lifespan, with replaceable batteries (changed about every 5 years)"],
    ["2 hours", "to charge from the grid"],
  ] as [string, string][],
};

/** What's in each package, in plain words, for short lists such as the home page hero. */
export const foodItems = {
  eat: ["noodles", "vegetable pickle", "dehydrated mixed fruits"],
  drink: ["herbal immunity tea", "herbal black coffee"],
  cook: ["mixed millets and pulses", "mixed rice", "dehydrated vegetables", "dehydrated fruits"],
};


/** Registrations other than tenders, each with its own form. */
/** The Advisory Board terms and conditions, linked from each Advisory Board division. */
export const advisoryTermsPdf = "/assets/trust-advisory-board-terms-and-conditions.pdf";

export const registrations = [
  {
    name: "Advisory Board",
    short: "Advisory Board",
    fee: "₹2,024",
    note: "Non-refundable registration fee",
    text: "Join the board that guides our projects and helps us reach the communities that need us.",
    href: "/registration-portal/advisory-board",
  },
  {
    name: "Registration for BPL family for subsidised products",
    /** For the button, which already starts with "Register". */
    short: "BPL family for subsidised products",
    /** No price shown on this card, as the client asked. */
    fee: "",
    note: "For the full Food (Ready to Eat & Drink) package, for life, once your documents are verified",
    text: "For families below the poverty line. Register online or through a participating local Christian church under the supervision of our authorised Group 4S (Ex-Military Teams) representatives.",
    href: "/registration-portal/bpl-family",
  },
];

/** Documents copied from the old site into public/assets. */
export const downloads = [
  { name: "NCND agreement", format: "PDF", size: "1.3 MB", file: "/assets/ncnd-agreement.pdf", warn: true },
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
    a: "Maliakkal International Group Pvt. Ltd is the company behind our trade and manufacturing in India and abroad. Together with Food & Foods 24, One Nation One Price 24 and the Maliakkal Foundation (DG: Mala Johnson), it runs five ventures: Power (power.maliakkalgroup.com), Water (water.maliakkalgroup.com), Food (Ready to Eat & Drink) at food.maliakkalgroup.com, Foods (Ready to Cook) at foods.maliakkalgroup.com, and an Indian Post Office franchise, which is coming soon.",
  },
  {
    q: "Can FPO (Farmer Producer Organisations) supply to Maliakkal Groups?",
    a: "Yes. Farmer Producer Organisations are welcome. Register on the tender portal as a Farmer Producer Organisation (FPO), upload your registration certificate, and apply for open tenders for food items. We contact every applicant within 5 days.",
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
    q: "How much does the Food (Ready to Eat & Drink) package cost?",
    a: "The full package, with every Food product in one kit, is ₹154 (Except Transport and Taxes), the same price everywhere: One Nation One Price (Except Transport and Taxes). Registered BPL families pay just ₹24 (Except Transport and Taxes) for the whole package.",
  },
  {
    q: "How do BPL families get the package for ₹24 (Except Transport and Taxes)?",
    a: `Register your family online or through a participating local Christian church under the supervision of our authorised Group 4S (Ex-Military Teams) representatives, with valid documents such as your BPL ration card. Registration is required. Once we've checked the documents, you can buy the full package for ₹24 (Except Transport and Taxes). Packages are given based on the number of family members registered. Questions? Call or WhatsApp ${PHONE}.`,
  },
  {
    q: "How long does the food keep?",
    a: "The proposed shelf life is a minimum of 5 years and a maximum of 25 years, depending on the product and validated preservation process. The food is retort packed: sealed in a pouch and heat-treated, so it needs no preservatives and no fridge.",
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
      q: "Can a Farmer Producer Organisation (FPO) register on the tender portal?",
      a: "Yes. Farmer Producer Organisations, whether registered as a producer company or a co-operative, can register. Choose 'Farmer Producer Organisation (FPO)' as your applicant type when you fill in your registration.",
    },
    {
      q: "What does a Farmer Producer Organisation (FPO) need to register?",
      a: "Your organisation's name, registration number and number of farmer members; a team name and contact person; the contact person's photo, qualification and biodata; two referees; and your FPO registration certificate. Add your GST certificate, PAN, and bank details for EMD refunds.",
    },
    {
      q: "What can FPO (Farmer Producer Organisations) supply?",
      a: "Our Food (Ready to Eat & Drink) products (herbal immunity tea, herbal black coffee (made from dried jackfruit seeds), noodles, pickle and dehydrated mixed fruits) through the FPO tender for Food (Ready to Eat & Drink), and raw materials for Foods (Ready to Cook), such as millets, rice, vegetables and fruits, through the Foods (FPO) tender for raw material for Foods (Ready to Cook). Both tenders are only for Farmer Producer Organisations (FPO). Choose them under 'What you supply' in your registration.",
    },
    {
      q: "We are a new Farmer Producer Organisation (FPO) with no tender experience. Can we apply?",
      a: "Yes. Choose 'Fresher' in your registration. We review every registration, and new FPO (Farmer Producer Organisations) are welcome.",
    },
    {
      q: "How are FPO (Farmer Producer Organisations) paid?",
      a: "100% payment is secured through an Inland Letter of Credit (LC) issued by our bank, subject to the agreed banking terms. Each tender says whether an EMD or bank guarantee is needed, and how much.",
    },
  ],
  payments: [
    {
      q: "How can I pay or donate?",
      a: "Online by card, net banking, UPI or wallet through a secure payment link we send on WhatsApp, by NEFT, RTGS or IMPS transfer, or by cheque or DD. See the Donate page for details.",
    },
    {
      q: "Are registration fees refundable?",
      a: "No. Registration fees, such as ₹2,024 (Except Taxes) for the Advisory Board, are not refundable.",
    },
  ],

  accounts: [
    {
      q: "How do I register for tenders?",
      a: "Create an account on the Tender Registration page, then complete your vendor registration: organisation or Farmer Producer Organisation (FPO) details, team name, qualification and biodata, two referees, GST, and your documents. Submit it, and we contact you within 5 days by telephone, WhatsApp, email or post.",
    },
    {
      q: "What do your tenders ask for?",
      a: "Each tender lists the product, quantity, time to finish and the EMD or bank guarantee needed. Payment is by product purchase order with 100% inland letter of credit (LC). There are five kinds, each with its own terms: tenders for FPO (Farmer Producer Organisations) for our Food (Ready to Eat & Drink) products, tenders for Foods (Ready to Cook) raw materials, tenders for power (electricity), tenders for water, and tenders for others, such as land, vehicles and machinery.",
    },
    {
      q: "I'm new to tenders. Can I still apply?",
      a: "Yes. Choose 'Fresher' in your registration. Freshers and experienced vendors, FPO (Farmer Producer Organisations), companies, firms and individuals can all register.",
    },
  ],
};

