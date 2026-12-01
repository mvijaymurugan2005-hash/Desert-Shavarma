import { ComboOffer, Product, ProductCategory } from "@/types";

export const CATEGORIES: ProductCategory[] = [
  "Burgers",
  "Shawarma",
  "French Fries",
  "Chicken Popcorn",
];

export const INITIAL_PRODUCTS: Product[] = [
  // 1. BURGERS
  {
    id: "burger-classic",
    name: "Classic Chicken Burger",
    category: "Burgers",
    description:
      "Buttermilk-brined crispy chicken fillet, butter lettuce, vine-ripened tomato, and whipped garlic aioli inside a warm toasted brioche bun.",
    price: 110,
    image_url: "/images/burger-classic.jpg",
    is_bestseller: false,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 560,
    sort_order: 1,
  },
  {
    id: "burger-double",
    name: "Double Chicken Burger",
    category: "Burgers",
    description:
      "Two towering spiced crispy chicken fillets layered with aged cheddar, slow-caramelized onions, and smoky house sauce in toasted sesame brioche.",
    price: 140,
    image_url: "/images/burger-double.jpg",
    is_bestseller: true,
    is_special: false,
    is_available: true,
    spice_level: "Medium",
    calories: 840,
    sort_order: 2,
  },
  {
    id: "burger-cheese",
    name: "Cheese Chicken Burger",
    category: "Burgers",
    description:
      "Golden crispy chicken fillet drenched in molten aged cheddar and velvety mozzarella glaze, finished with pickled dill slices on warm brioche.",
    price: 130,
    image_url: "/images/burger-cheese.jpg",
    is_bestseller: false,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 690,
    sort_order: 3,
  },
  {
    id: "burger-desert",
    name: "Special Desert Burger",
    category: "Burgers",
    description:
      "Our flagship creation — Arabic-spiced crispy chicken, saffron-tahini gold glaze, roasted garlic cream, smoked gouda, and crispy shallots.",
    price: 150,
    image_url: "/images/burger-desert.jpg",
    is_bestseller: true,
    is_special: true,
    is_available: true,
    spice_level: "Medium",
    calories: 760,
    sort_order: 4,
  },

  // 2. SHAWARMA
  {
    id: "shawarma-classic",
    name: "Classic Chicken Shawarma",
    category: "Shawarma",
    description:
      "24-hour marinated chicken carved straight from the vertical flame spit, wrapped in toasted artisan saj bread with whipped garlic toum and crisp pickles.",
    price: 100,
    image_url: "/images/shawarma-classic.jpg",
    is_bestseller: true,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 490,
    sort_order: 5,
  },
  {
    id: "shawarma-special",
    name: "Special Chicken Shawarma",
    category: "Shawarma",
    description:
      "Chef's royal shawarma roll toasted in spiced ghee, plated with pomegranate jewels, sumac dust, velvety garlic toum, and roasted tahini drizzle.",
    price: 130,
    image_url: "/images/shawarma-special.jpg",
    is_bestseller: true,
    is_special: true,
    is_available: true,
    spice_level: "Medium",
    calories: 610,
    sort_order: 6,
  },
  {
    id: "shawarma-cheese",
    name: "Cheese Shawarma",
    category: "Shawarma",
    description:
      "Tender spit-roasted shawarma chicken folded with a rich molten blend of cheddar and mozzarella, pressed until golden and brushed with herb butter.",
    price: 120,
    image_url: "/images/shawarma-cheese.jpg",
    is_bestseller: false,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 640,
    sort_order: 7,
  },
  {
    id: "shawarma-loaded",
    name: "Loaded Shawarma",
    category: "Shawarma",
    description:
      "An opulent open-wrap feast overflowing with shaved roasted chicken, crisp golden fries, warm cheese fondue, garlic toum, smoky chipotle, and jalapenos.",
    price: 150,
    image_url: "/images/shawarma-loaded.jpg",
    is_bestseller: true,
    is_special: true,
    is_available: true,
    spice_level: "Spicy",
    calories: 820,
    sort_order: 8,
  },

  // 3. FRENCH FRIES
  {
    id: "fries-classic",
    name: "Classic French Fries",
    category: "French Fries",
    description:
      "Double-cooked hand-cut golden potato fries finished with flaky Maldon sea salt and served with signature house garlic dip.",
    price: 100,
    image_url: "/images/fries-classic.jpg",
    is_bestseller: false,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 360,
    sort_order: 9,
  },
  {
    id: "fries-periperi",
    name: "Peri Peri Fries",
    category: "French Fries",
    description:
      "Crisp golden fries tossed hot in our vibrant smoked bird's-eye chili peri-peri spice blend, served alongside chilled spicy aioli.",
    price: 110,
    image_url: "/images/fries-periperi.jpg",
    is_bestseller: true,
    is_special: false,
    is_available: true,
    spice_level: "Spicy",
    calories: 390,
    sort_order: 10,
  },
  {
    id: "fries-cheese",
    name: "Cheese Fries",
    category: "French Fries",
    description:
      "Golden hand-cut fries crowned with velvety warm aged cheddar fondue and freshly snipped chives.",
    price: 120,
    image_url: "/images/fries-cheese.jpg",
    is_bestseller: false,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 520,
    sort_order: 11,
  },
  {
    id: "fries-loaded",
    name: "Loaded Fries",
    category: "French Fries",
    description:
      "Crispy fries piled high with flame-carved shawarma chicken, molten cheddar sauce, whipped garlic toum, sliced jalapenos, and crispy fried shallots.",
    price: 140,
    image_url: "/images/fries-loaded.jpg",
    is_bestseller: true,
    is_special: true,
    is_available: true,
    spice_level: "Medium",
    calories: 740,
    sort_order: 12,
  },

  // 4. CHICKEN POPCORN
  {
    id: "popcorn-classic",
    name: "Classic Chicken Popcorn",
    category: "Chicken Popcorn",
    description:
      "Tender bite-sized chicken breast marinated in roasted garlic and herbs, fried to a delicate golden crunch with creamy toum dip.",
    price: 100,
    image_url: "/images/popcorn-classic.jpg",
    is_bestseller: false,
    is_special: false,
    is_available: true,
    spice_level: "Mild",
    calories: 410,
    sort_order: 13,
  },
  {
    id: "popcorn-spicy",
    name: "Spicy Chicken Popcorn",
    category: "Chicken Popcorn",
    description:
      "Fiery golden chicken bites dusted in smoked cayenne, Aleppo pepper, and paprika, paired with cooling saffron-garlic crema.",
    price: 115,
    image_url: "/images/popcorn-spicy.jpg",
    is_bestseller: true,
    is_special: false,
    is_available: true,
    spice_level: "Spicy",
    calories: 430,
    sort_order: 14,
  },
  {
    id: "popcorn-crunchy",
    name: "Crunchy Chicken Popcorn",
    category: "Chicken Popcorn",
    description:
      "Double-dredged ultra-crispy chicken popcorn with a shatteringly flaky golden crust, served with honey-mustard and roasted garlic dips.",
    price: 130,
    image_url: "/images/popcorn-crunchy.jpg",
    is_bestseller: false,
    is_special: true,
    is_available: true,
    spice_level: "Mild",
    calories: 470,
    sort_order: 15,
  },
];

export const INITIAL_OFFERS: ComboOffer[] = [
  {
    id: "combo-royal-desert",
    title: "The Royal Desert Feast",
    subtitle: "SIGNATURE DUO EXPERIENCE",
    description:
      "Our most iconic pairing crafted for true connoisseurs — combining the flagship Special Desert Burger with our slow-roasted Special Chicken Shawarma and Peri Peri Fries.",
    items: [
      "1× Special Desert Burger",
      "1× Special Chicken Shawarma",
      "1× Peri Peri Fries",
      "2× Signature Garlic & Saffron Dips",
    ],
    original_price: 390,
    offer_price: 320,
    badge: "MOST POPULAR",
    image_url: "/images/combo-feast.jpg",
    is_active: true,
  },
  {
    id: "combo-shawarma-royale",
    title: "Shawarma Connoisseur Box",
    subtitle: "AUTHENTIC FLAME-CARVED BOX",
    description:
      "Indulge in our Loaded Shawarma paired with golden Cheese Fries and Spicy Chicken Popcorn for an unforgettable late-night luxury feast.",
    items: [
      "1× Loaded Shawarma",
      "1× Cheese Fries",
      "1× Spicy Chicken Popcorn",
      "2× Whipped Garlic Toum",
    ],
    original_price: 385,
    offer_price: 310,
    badge: "CHEF'S SELECTION",
    image_url: "/images/shawarma-loaded.jpg",
    is_active: true,
  },
  {
    id: "combo-golden-burger",
    title: "Golden Crunch Burger Trio",
    subtitle: "DOUBLE CRUNCH EDITION",
    description:
      "Built for maximum indulgence — a towering Double Chicken Burger, Loaded Fries topped with shawarma chicken, and Crunchy Chicken Popcorn.",
    items: [
      "1× Double Chicken Burger",
      "1× Loaded Fries",
      "1× Crunchy Chicken Popcorn",
      "2× Smoked House Aioli",
    ],
    original_price: 410,
    offer_price: 330,
    badge: "LIMITED EDITION",
    image_url: "/images/burger-double.jpg",
    is_active: true,
  },
];

export const GALLERY_IMAGES = [
  {
    id: "gal-1",
    src: "/images/burger-desert.jpg",
    caption: "Special Desert Burger — Saffron-Tahini Glaze",
    likes: "2.4k",
  },
  {
    id: "gal-2",
    src: "/images/shawarma-special.jpg",
    caption: "Flame-Carved Special Chicken Shawarma",
    likes: "3.1k",
  },
  {
    id: "gal-3",
    src: "/images/fries-loaded.jpg",
    caption: "Loaded Shawarma & Cheddar Fries",
    likes: "1.9k",
  },
  {
    id: "gal-4",
    src: "/images/popcorn-spicy.jpg",
    caption: "Smoked Chili Chicken Popcorn",
    likes: "1.6k",
  },
  {
    id: "gal-5",
    src: "/images/combo-feast.jpg",
    caption: "The Royal Desert Feast",
    likes: "4.2k",
  },
  {
    id: "gal-6",
    src: "/images/craft-spit.jpg",
    caption: "24-Hour Spiced Vertical Rotisserie",
    likes: "2.8k",
  },
];

export const TESTIMONIALS = [
  {
    id: "t-1",
    name: "Tariq Al-Mansoor",
    role: "Culinary Critic & Food Writer",
    quote:
      "Desert Shawarma elevates street-food heritage into fine-dining indulgence. The saffron-tahini glaze on the Special Desert Burger and the crisp blistered saj of the Shawarma are unmatched.",
    rating: 5,
    dish: "Special Desert Burger",
  },
  {
    id: "t-2",
    name: "Elena Rostova",
    role: "Hospitality Director",
    quote:
      "Every detail feels intentional — from the dramatic matte-black packaging to the first bite of the Loaded Shawarma. The garlic toum is cloud-light and deeply aromatic.",
    rating: 5,
    dish: "Loaded Shawarma",
  },
  {
    id: "t-3",
    name: "Zayd Al-Harbi",
    role: "Regular Guest",
    quote:
      "We ordered The Royal Desert Feast via WhatsApp and it arrived piping hot in 20 minutes. The Peri Peri Fries and Crunchy Chicken Popcorn stay ridiculously crisp.",
    rating: 5,
    dish: "The Royal Desert Feast",
  },
];
