/**
 * All site content lives here. Copy is adapted from the previous
 * bossofindia.com site and the Maliakkal brand card.
 */

export const photo = (id: string) => `https://images.unsplash.com/photo-${id}`;

/** Sized, cropped Unsplash URL for next/image. */
/** Sized, cropped Unsplash URL for next/image. Local images (starting with "/") pass through. */
export const img = (src: string, w = 1200) => (src.startsWith("/") ? src : `${src}?w=${w}&q=75&auto=format&fit=crop`);

export const site = {
  name: "Maliakkal Groups",
  shortName: "Maliakkal",
  tagline: "Together for a sustainable and equitable future",
  description:
    "Maliakkal Groups works across food, agriculture, clean water, healthcare, tourism, infrastructure and renewable energy to improve the livelihood of common people in India and abroad.",
  url: "https://maliakkalgroups.com",
  /** Year the organisation was founded (registered in Ernakulam, per the old About page). */
  founded: 2015,
  phone: "+91 73 73 831 831",
  phoneHref: "tel:+917373831831",
  customerCare: "011 6931 2849",
  customerCareHref: "tel:01169312849",
  landline: "0480 289 1102",
  landlineHref: "tel:04802891102",
  whatsapp: "+91 73 73 831 831",
  whatsappHref: "https://wa.me/917373831831",
  email: "helpworldwide24@gmail.com",
  address: {
    line1: "XV/545, C.P Tower",
    line2: "Mala, Thrissur",
    line3: "Kerala 680732, India",
  },
  mapsHref: "https://maps.google.com/?q=C.P+Tower+Mala+Thrissur+Kerala+680732",
  hours: [
    { days: "Monday to Saturday", time: "8:00 AM to 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  /** Legal payee name for cheques / DDs. Update if the registered name changes. */
  payee: "Best Organization Service Society of India",
  payableAt: "Mala",
  /** Department contacts carried over from the old site. */
  departments: [
    { name: "Customer care and payments", whatsapp: "+91 98957 01101", whatsappHref: "https://wa.me/919895701101", email: "care.bossofindia@gmail.com" },
    { name: "Products, service and filter plants", whatsapp: "+91 95626 81101", whatsappHref: "https://wa.me/919562681101", email: "info.bossofindia@gmail.com" },
    { name: "Water Project", email: "help.bossofindia@gmail.com" },
    { name: "Careers and HR", email: "hr.bossofindia@gmail.com" },
    { name: "Pharmacy", phone: "+91 92077 26101 / 26102", phoneHref: "tel:+919207726101", email: "bossofindiapharmacy@gmail.com" },
  ],
  justdial: {
    rating: "4.0",
    href: "https://www.justdial.com/Ernakulam/bossofindia.com-Angamaly/0484PX484-X484-181126112640-V7I4_BZDET",
  },
  pharmacy: {
    phone: "+91 92077 26101",
    phoneHref: "tel:+919207726101",
    whatsappHref: "https://wa.me/919207726101",
    hours: "Monday to Saturday, 9:00 AM to 6:30 PM",
    phone2: "+91 92077 26102",
    phone2Href: "tel:+919207726102",
    email: "bossofindiapharmacy@gmail.com",
  },
};

/**
 * Online accounts are not connected yet. The log in and register pages are
 * designed and validated, but nothing is sent or stored until a backend
 * (for example Better Auth or Supabase) is wired into AuthForm.
 */
export const accountsOpen = false;

export const waLink = (text: string) =>
  `${site.whatsappHref}?text=${encodeURIComponent(text)}`;

/** Main menu, in the same order as the old bossofindia.com menu. */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/registration-portal", label: "Registration Portal" },
  { href: "/donate", label: "Payments & Donations" },
  { href: "/downloads", label: "Downloads" },
  { href: "/careers", label: "Careers" },
  { href: "/about", label: "About Us" },
];

/** The "More" menu, in the old site's order. */
export const moreNav = [
  { href: "/contact", label: "Contact Us" },
  { href: "/healthcare", label: "Maliakkal Healthcare" },
  { href: "/projects/water", label: "Maliakkal Water Project" },
  { href: "/projects/water-filter-plant", label: "iBOI Water Filter Plant" },
  { href: "/service", label: "Product Registration and Service" },
  { href: "/agriboi", label: "AGRIBOI" },
  { href: "/homeboi", label: "HOMEBOI" },
  { href: "/feedback", label: "Feedback/Suggestion/Complaint" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/faq", label: "FAQ" },
];

/** Pages that are not in the old menu; linked from the footer. */
export const footerExtra = [
  { href: "/divisions", label: "Our divisions" },
  { href: "/projects", label: "Current projects" },
  { href: "/shop", label: "Shop" },
  { href: "/track-order", label: "Track an order" },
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
    slug: "food-mall-24",
    name: "Food Mall",
    badge: "24",
    summary: "Everyday groceries and quality-checked food, ordered online and delivered from our warehouses.",
    body: "Food Mall 24 brings fresh produce, staples and packaged goods to families at fair prices. Products are quality checked and shipped from our own warehouses, so you get the right product, faster.",
    points: ["Quality-checked products", "Shipped from our warehouses", "Online ordering, 24×7 support"],
    image: photo("1488459716781-31db52582fe9"),
    alt: "A market stall stacked with fresh fruit and vegetables",
  },
  {
    slug: "agri-mall-24",
    name: "Agri Mall",
    badge: "24",
    summary: "Seeds, inputs and a fair market for farmers, so more of the price reaches the people who grow our food.",
    body: "Agri Mall 24 connects farmers with inputs, buyers and know-how. Through AgriBOI FMCG and the Wednesday Market, farm produce reaches shops directly, with less waste and fairer returns.",
    points: ["Farm inputs and seedlings", "Wednesday Market for local produce", "AgriBOI FMCG supply chain"],
    image: photo("1625246333195-78d9c38ad449"),
    alt: "A green maize crop growing in a farm field",
  },
  {
    slug: "one-nation-one-price-24",
    name: "One Nation One Price",
    badge: "24",
    summary: "The same fair price in every state, through Janamithra retail outlets and franchise partners.",
    body: "One Nation One Price 24 means a customer in Kerala and a customer in Punjab pay the same fair price for the same product. Janamithra retail outlets and franchise partners carry the promise to their towns.",
    points: ["Janamithra retail outlets", "Franchise and distributor network", "One fair price across India"],
    image: photo("1542838132-92c53300491e"),
    alt: "Neatly arranged vegetables on the shelves of a grocery store",
  },
  {
    slug: "maliakkal-foundation",
    name: "Maliakkal Foundation",
    badge: "DG",
    summary: "Our charitable arm, serving the deserving community in healthcare, water and livelihood.",
    body: "Led by Director General Mala Johnson, the Foundation directs donations to where they are needed most. It is recognised and approved under Sections 12A and 80G of the Income Tax Act, 1961.",
    points: ["Approved under 12A and 80G", "Clean water and healthcare work", "Livelihood support for families"],
    image: photo("1488521787991-ed7bbaae773c"),
    alt: "A group of smiling children posing together",
  },
  {
    slug: "maliakkal-international-group",
    name: "Maliakkal International Group",
    badge: "Pvt. Ltd",
    summary: "The company behind our trade, manufacturing and partnerships in India and abroad.",
    body: "Maliakkal International Group Pvt. Ltd runs manufacturing, supply and joint ventures, including the Water Filter Plant and MediBOI B2B healthcare supply, and works with vendors under supply agreements.",
    points: ["Manufacturing and supply", "MediBOI B2B healthcare supply", "Joint ventures and vendor partnerships"],
    image: photo("1521791136064-7986c2920216"),
    alt: "Two people shaking hands across a table",
  },
];

export const sectors = [
  { name: "Healthcare", text: "Essential medicines, health camps and MediBOI B2B supply, closing the gap between the cost of care and those who need it.", image: "/images/site/medicines.jpg", alt: "Strips of tablets and capsules" },
  { name: "Agriculture", text: "Organic crop cultivation, traditional farming practices and fair markets for farmers.", image: "/images/site/agriculture-tea.jpg", alt: "Rows of green crops on a farm" },
  { name: "Clean water", text: "Rain harvesting, bottling and chemical-free filter plants.", image: photo("1497436072909-60f360e1d4b1"), alt: "An aerial view of a river beside green forest" },
  { name: "Tourism", text: "Farm tourism, eco-tourism and health tourism that lift local livelihoods.", image: photo("1602216056096-3b40cc0c9944"), alt: "A houseboat on the Kerala backwaters lined with palm trees" },
  { name: "Infrastructure", text: "Economical buildings using pre-cast construction and low-cost materials.", image: "/images/site/infrastructure.jpg", alt: "Cranes over a building under construction" },
  { name: "Renewable energy", text: "Wind, biogas and solar power for everyone, at the levels they need.", image: "/images/site/iboi-power.jpg", alt: "Wind turbines behind rows of solar panels" },
];

export const projects = [
  {
    slug: "water",
    name: "Fresh Water Project",
    short: "Rain harvest ponds, local bottling and jobs for the families who run them.",
    href: "/projects/water",
    image: "/images/site/water-splash.jpg",
    alt: "Clear water splashing against a blue background",
  },
  {
    slug: "water",
    name: "Alkaline Water Project",
    short: "Alkaline ionised drinking water, produced and sold through a local network.",
    href: "/projects/water",
    image: "/images/site/alkaline-water-poster.jpg",
    fit: "contain",
    alt: "Poster for Best Healthy Water, alkaline ionised water",
  },
  {
    slug: "water-filter-plant",
    name: "Water Filter Plant",
    short: "An indigenously developed plant that needs no electricity, chemicals or cartridges.",
    href: "/projects/water-filter-plant",
    image: "/images/site/water-filter-plant.jpg",
    fit: "contain",
    alt: "The iBOI Water Filter Plant: two steel filter columns with pipes and valves",
  },
];

/** Products, services and projects offered under the iBOI™ brand. */
export const productLines = [
  { name: "iBOI Fresh Water", text: "Fresh water and alkaline ionised water projects, rain-harvested and bottled locally.", href: "/projects/water" },
  { name: "iBOI Water Filter Plant", text: "Indigenously developed: no electricity, no filter replacement, maintenance free for life.", href: "/projects/water-filter-plant" },
  { name: "iBOI Fresh Chicken and Meat", text: "Quality frozen meat processed and packed by Meat Products of India Ltd, a Government of Kerala undertaking.", href: "https://www.iboi24.com/iboi-fresh-chicken/page-59412472" },
  { name: "iBOI Food Products and FMCG", text: "Everyday food and fast-moving consumer goods at fair prices.", href: "/shop" },
  { name: "iBOI Home", text: "Products for the home.", href: "/shop" },
  { name: "iBOI Agro and Organic Farming (AgriBOI)", text: "Inputs and produce from organic and traditional farming.", href: "/divisions#agri-mall-24" },
  { name: "iBOI Power", text: "Renewable energy projects: wind, biogas and solar.", href: "/about" },
  { name: "Pharmacy and Healthcare", text: "A licensed pharmacy for medicines and healthcare products, with retail and wholesale planned.", href: "/healthcare" },
];

export const filterFeatures = [
  "No electricity",
  "No chemicals",
  "No cartridge replacement",
  "Completely maintenance free",
  "One-time investment",
  "Treats colour, odour, mud, turbidity and iron",
];

export const filterUses = [
  "Villas and homes",
  "Hospitals",
  "Apartment buildings",
  "Hotels",
  "Shopping malls",
  "Ice plants",
  "College hostels",
];

export const registrations = [
  {
    name: "Advisory Board",
    fee: "₹2,048",
    note: "Non-refundable registration fee",
    text: "Join the board that guides our projects and helps us reach the communities that need us.",
  },
  {
    name: "Water Project partner",
    fee: "₹1,024",
    note: "Non-refundable registration fee",
    text: "Register as a Water Producer, Distributor or Retailer for the Fresh and Alkaline Water projects.",
  },
  {
    name: "Franchise or distributor",
    fee: "On request",
    note: "Checklist reviewed by our team",
    text: "Open a Janamithra retail outlet or become a service provider, distributor or joint-venture partner.",
  },
];

/** Documents copied from the old site into public/assets. */
export const downloads = [
  { name: "Retail Agreement – Janamithra", format: "Word", size: "172 KB", file: "/assets/janamithra-franchise-agreement.docx", warn: true },
  { name: "Project Report for Janamithra Retail Outlets", format: "Word", size: "84 KB", file: "/assets/janamithra-retail-outlet-project-report.docx" },
  { name: "NCND agreement", format: "Word", size: "111 KB", file: "/assets/ncnd-agreement.docx", warn: true },
  { name: "MOU template", format: "Word", size: "15 KB", file: "/assets/mou-template-janamithra.docx", warn: true },
  { name: "Dealer Authorisation Certificate template", format: "PDF", size: "234 KB", file: "/assets/authorized-dealer-certificate.pdf" },
  { name: "MediBOI B2B and B2C e-commerce project", format: "PDF", size: "505 KB", file: "/assets/mediboi-b2b-b2c-ecommerce-project.pdf" },
  { name: "Janamithra franchise presentation", format: "PowerPoint", size: "211 KB", file: "/assets/janamithra-franchise-presentation.pptx" },
  { name: "Duties and responsibilities of service providers", format: "PDF", size: "145 KB", file: "/assets/duties-and-responsibilities-service-provider.pdf" },
  { name: "AgriBOI FMCG project report (10 March 2023)", format: "PDF", size: "2.7 MB", file: "/assets/agriboi-fmcg-project-report-2023-03-10.pdf" },
  { name: "Supply agreement for manufacturers and vendors", format: "Word", size: "52 KB", file: "/assets/supply-agreement-manufacturers-vendors.docx", warn: true },
  { name: "Wednesday Market presentation", format: "PowerPoint", size: "15.6 MB", file: "/assets/wednesday-market-presentation.pptx" },
  { name: "Water Project brochure", format: "PDF", size: "3 MB", file: "/assets/water-project-brochure.pdf" },
  { name: "iBOI Water Filter Plant brochure", format: "PDF", size: "435 KB", file: "/assets/water-filter-plant-brochure.pdf" },
];

export const bankDetailsFile = { file: "/assets/bank-details.pdf", size: "97 KB" };

export const homeFaqs = [
  {
    q: "What is Maliakkal Groups?",
    a: "Maliakkal Groups brings together Food Mall 24, Agri Mall 24, One Nation One Price 24, the Maliakkal Foundation and Maliakkal International Group Pvt. Ltd. Together they work in healthcare, agriculture, clean water, tourism, infrastructure and renewable energy.",
  },
  {
    q: "Are donations tax exempt?",
    a: "Yes. The organisation is recognised and approved under Sections 12A and 80G of the Income Tax Act, 1961, so donations qualify for exemption under 80G.",
  },
  {
    q: "How do I register as a partner?",
    a: "Choose the registration that fits you on the Registration Portal: Advisory Board, Water Project partner, or franchise and distributor. Our team reviews every application and contacts you with next steps.",
  },
  {
    q: "Can I use the documents in the downloads list?",
    a: "Only after you receive an intimation from us. Agreements must not be altered; fill in only the required details. Ask on WhatsApp and we will send the right document.",
  },
  {
    q: "How can I reach you?",
    a: "Call or WhatsApp +91 73 73 831 831, call customer care on 011 6931 2849, or email helpworldwide24@gmail.com. The office is open Monday to Saturday, 8 AM to 8 PM.",
  },
];

export const filterFaqs = [
  {
    q: "How long does delivery take?",
    a: "About 30 days. Plants are made to order: manufacturing takes around 23 days after your order is confirmed, then about 7 days by courier.",
  },
  {
    q: "What is the capacity?",
    a: "900 litres per hour. Plants are sized to your water quality and the quantity you need.",
  },
  {
    q: "Is there an annual maintenance contract?",
    a: "It is optional at ₹4,999 a year including GST. It covers 24×7 customer service on 011 6931 2849 and free, unlimited service for plant defects. Damage caused from outside the plant is not covered.",
  },
  {
    q: "How do I pay?",
    a: "Either send a purchase order and pay 100% against the proforma invoice we issue, or book with a ₹5,024 booking fee and pay the balance on delivery. The booking fee is adjusted against the final invoice. It is not returned if the order is cancelled, because manufacturing starts as soon as the order is confirmed.",
  },
];

export const moreFaqs = {
  payments: [
    {
      q: "How can I pay or donate?",
      a: "Online by card, net banking, UPI or wallet through a secure payment link we send on WhatsApp, by NEFT, RTGS or IMPS transfer, or by cheque or DD. See the Donate page for details.",
    },
    {
      q: "Are registration fees refundable?",
      a: "No. Registration fees, such as ₹2,048 for the Advisory Board and ₹1,024 for the Water Project, are not refundable.",
    },
  ],
  healthcare: [
    {
      q: "Can I buy medicines online?",
      a: "Medicines are not sold online. Send an enquiry with a valid prescription from a medical practitioner on WhatsApp or by phone, and the pharmacy will arrange doorstep delivery.",
    },
  ],
  careers: [
    {
      q: "Is there a fee to apply for a job?",
      a: "No. Employment enquiries are free. Applications for training and internship have a non-refundable fee of ₹124.",
    },
  ],
  shopping: [
    {
      q: "What can I buy online?",
      a: "Medical and general products, the same range you would find at a Janamithra store and more. Browse the shop, or search for the product you need.",
    },
    {
      q: "How do I place an order?",
      a: "Add products to your cart, open the cart, fill in your delivery details and send the order. It opens WhatsApp with your order filled in; press send and our team confirms it with you.",
    },
    {
      q: "Do I have to be an existing Janamithra customer?",
      a: "No. The shop is open to new and returning customers. Once online accounts open, Janamithra card holders will be able to link their card to see past bills and reorder.",
    },
    {
      q: "How do I submit a prescription for medicines?",
      a: "Send a photo of a valid prescription on WhatsApp with your order, or show it to our delivery or store assistant when you receive the products. Medicines are never handed over without a valid prescription.",
    },
    {
      q: "Is there a delivery charge?",
      a: "No delivery charge for store pickup or home delivery. The minimum order is ₹500.",
    },
    {
      q: "How do I track my order?",
      a: "Open Track order and enter your order number, or pick it from the orders saved on your device. Our team replies with the latest status on WhatsApp.",
    },
  ],
  accounts: [
    {
      q: "Can I create an online account?",
      a: "Online accounts are not open yet. Until they are, registrations, orders and service requests go through WhatsApp or email, and we reply there.",
    },
  ],
};

