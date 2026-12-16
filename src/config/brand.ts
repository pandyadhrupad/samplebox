import { SubCollection } from "../data/catalog";

export interface SubCollectionShowcase {
  subCollection: SubCollection;
  querySlug: string;
  color: string;
  image: string;
  imageAlt: string;
}

export interface ComparisonRow {
  criterion: string;
  ours: string;
  conventional: string;
}

export interface QuickCommerceChannel {
  id: "blinkit" | "zepto" | "instamart" | "zomato" | "bigbasket" | "retail";
  name: string;
  tagline: string;
  deliveryEta: string;
  url: string;
}

export interface StoreLocatorEntry {
  id: string;
  city: "Vadodara" | "Ahmedabad & Surat" | "Mumbai & Pune" | "Bengaluru & Delhi NCR";
  storeName: string;
  neighborhood: string;
  availability: string;
  mapUrl: string;
}

export interface SocialServingTile {
  image: string;
  alt: string;
}

export interface ConsumerReview {
  quote: string;
  reviewer: string;
  city: string;
}

export interface CraftMetric {
  value: string;
  label: string;
  note: string;
}

export interface CraftStage {
  step: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BrandConfig {
  brandName: string;
  origin: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  streetAddress: string;
  cityRegion: string;
  country: string;
  accentColor: string;
  oliveColor: string;
  hero: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    heroImage: string;
    heroAlt: string;
  };
  subCollections: SubCollectionShowcase[];
  qualityComparison: {
    eyebrow: string;
    headline: string;
    ourColumnTitle: string;
    theirColumnTitle: string;
    rows: ComparisonRow[];
  };
  whereToFindBand: {
    eyebrow: string;
    headline: string;
    summary: string;
    ctaLabel: string;
  };
  quickCommerce: QuickCommerceChannel[];
  socialGallery: {
    eyebrow: string;
    headline: string;
    tiles: SocialServingTile[];
    reviews: ConsumerReview[];
  };
  about: {
    headline: string;
    summary: string;
    paragraphs: string[];
    facilityImage: string;
    facilityAlt: string;
    stages: CraftStage[];
    metrics: CraftMetric[];
  };
  storeLocations: StoreLocatorEntry[];
  faqs: FaqItem[];
  socialLinks: {
    label: "Instagram" | "Facebook" | "YouTube" | "X";
    href: string;
  }[];
  copyright: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: "Narmada Heritage Foods",
  origin: "Vadodara, Gujarat",
  tagline:
    "Small-batch Gujarati namkeen and farsan made with 100% pure groundnut oil, fresh-ground whole spices, and zero artificial colors.",
  supportEmail: "hello@narmadaheritage.example",
  supportPhone: "+91 265 263 0140",
  streetAddress: "Plot 42, Makarpura Road",
  cityRegion: "Vadodara, Gujarat 390010",
  country: "India",
  accentColor: "#9B111E",
  oliveColor: "#3D5A45",
  hero: {
    headline: "SIMPLE INGREDIENTS. HONEST CRUNCH.",
    subheadline:
      "Traditional Gujarati namkeen and farsan fried in 100% pure groundnut oil with whole Unjha spices—zero palm oil, zero artificial dyes.",
    ctaLabel: "View Our Products",
    heroImage: "/media/cat-namkeen.jpg",
    heroAlt:
      "Bowl of golden crispy Vadodara nylon sev, mixture, and bhakarwadi surrounded by roasted peanuts, fresh curry leaves, and whole red chillies",
  },
  subCollections: [
    {
      subCollection: "Sev & Gathiya",
      querySlug: "sev-gathiya",
      color: "#E29A21",
      image: "/media/sku-nf-202.jpg",
      imageAlt: "Golden crisp Vadodara nylon sev",
    },
    {
      subCollection: "Mixtures & Chivda",
      querySlug: "mixtures-chivda",
      color: "#9B111E",
      image: "/media/sku-mc-201.jpg",
      imageAlt: "Khatta Meetha Gujarat mixture with peanuts and sev",
    },
    {
      subCollection: "Traditional Farsan",
      querySlug: "traditional-farsan",
      color: "#C85A17",
      image: "/media/sku-nf-205.jpg",
      imageAlt: "Spiced golden bhakarwadi spiral rolls",
    },
    {
      subCollection: "Roasted & Tea-Time",
      querySlug: "roasted-tea-time",
      color: "#3D5A45",
      image: "/media/sku-nf-209.jpg",
      imageAlt: "Crispy moong dal tumbled with curry leaves",
    },
  ],
  qualityComparison: {
    eyebrow: "Real Pantry Standards",
    headline: "Only the Good Stuff",
    ourColumnTitle: "Narmada Heritage Foods",
    theirColumnTitle: "Leading Mass-Market Brands",
    rows: [
      {
        criterion: "100% Pure Groundnut Oil",
        ours: "Cold-pressed & filtered Gujarat groundnut oil only",
        conventional: "Refined palmolein & cheap blended vegetable oils",
      },
      {
        criterion: "Zero Artificial Colors",
        ours: "Natural golden hue from haldi, Kashmiri chilli & besan",
        conventional: "Synthetic tartrazine & sunset yellow food dyes",
      },
      {
        criterion: "No MSG or Synthetic Flavors",
        ours: "Balanced rock salt, amchoor & authentic kitchen seasoning",
        conventional: "Artificial flavor enhancers & maltodextrin fillers",
      },
      {
        criterion: "Fresh-Ground Whole Spices",
        ours: "Unjha cumin, ajwain, fennel & Malabar black pepper",
        conventional: "Pre-extracted oleoresins & generic spice dust",
      },
      {
        criterion: "Small-Batch Roasted",
        ours: "Crisp small-kettle batches sealed fresh for 4 PM chai",
        conventional: "High-speed industrial lines stored for months",
      },
    ],
  },
  whereToFindBand: {
    eyebrow: "Where to Find Us",
    headline: "Delivered in 10 minutes or stocked near you.",
    summary:
      "Order Narmada Heritage Foods straight to your tea table on India's top quick-commerce apps or pick up fresh pouches at leading neighborhood grocers.",
    ctaLabel: "Find Stores & Quick Delivery →",
  },
  quickCommerce: [
    {
      id: "blinkit",
      name: "Blinkit",
      tagline: "10-minute doorstep delivery across major metro pin codes",
      deliveryEta: "10–15 Mins",
      url: "https://blinkit.com/s/?q=Narmada%20Heritage%20Foods",
    },
    {
      id: "zepto",
      name: "Zepto",
      tagline: "Fresh pouches stocked at Zepto SuperSavers & dark stores",
      deliveryEta: "10 Mins",
      url: "https://www.zeptonow.com/search?query=Narmada+Heritage+Foods",
    },
    {
      id: "instamart",
      name: "Swiggy Instamart",
      tagline: "Available in snacks & chai-time essentials aisles",
      deliveryEta: "10–20 Mins",
      url: "https://www.swiggy.com/instamart",
    },
    {
      id: "zomato",
      name: "Zomato",
      tagline: "Order curated farsan combos & tea-time platters nearby",
      deliveryEta: "25–35 Mins",
      url: "https://www.zomato.com",
    },
    {
      id: "bigbasket",
      name: "BigBasket",
      tagline: "400g family value packs & monthly pantry refills",
      deliveryEta: "Same-Day",
      url: "https://www.bigbasket.com",
    },
    {
      id: "retail",
      name: "Retail Stores",
      tagline: "Gourmet supermarkets & neighborhood kiranas across India",
      deliveryEta: "In-Store",
      url: "/find-us",
    },
  ],
  socialGallery: {
    eyebrow: "Chai-Time Moments",
    headline: "Let’s Get Social!",
    tiles: [
      {
        image: "/media/serving-chai.jpg",
        alt: "Steaming glass of Indian masala chai paired with savory snacks",
      },
      {
        image: "/media/serving-platter.jpg",
        alt: "Afternoon Indian tea-time spread with chivda, nylon sev, peanuts, and masala chai",
      },
      {
        image: "/media/serving-khakhra.jpg",
        alt: "Traditional Gujarati farsan platter with spiral chakli, bhakarwadi, and khakhra",
      },
      {
        image: "/media/cat-namkeen.jpg",
        alt: "Ceramic bowls of crispy nylon sev, bhakarwadi, and moong dal",
      },
    ],
    reviews: [
      {
        quote:
          "Finally a Nylon Sev and Bhakarwadi that taste like homemade Vadodara farsan—zero heavy palm-oil aftertaste on your fingers.",
        reviewer: "Neha Desai",
        city: "Ahmedabad",
      },
      {
        quote:
          "Ordered the Khatta Meetha Mixture and Roasted Sing Peanuts on Blinkit for guests and finished both packs in one evening with chai.",
        reviewer: "Rohan Kulkarni",
        city: "Mumbai",
      },
      {
        quote:
          "The Crisp Poha Chivda and Moong Dal are staples in our kitchen now. Clean ingredients you can actually read and trust.",
        reviewer: "Ananya Iyer",
        city: "Bengaluru",
      },
    ],
  },
  about: {
    headline: "Honest Gujarati farsan, made the way home kitchens expect.",
    summary:
      "Every batch starts with Grade-1 Chana Dal Besan, pure Saurashtra groundnut oil, and Unjha whole spices—cooked in small batches without palm oil, artificial colors, or synthetic flavors.",
    paragraphs: [
      "Great namkeen needs nothing complicated: fresh-milled chickpea flour, clean groundnut oil, and spices roasted whole right before grinding. Most supermarket snacks cut corners with refined palmolein, artificial dyes, and MSG-heavy seasoning dust.",
      "At Narmada Heritage Foods in Vadodara, we keep the ingredient list short and unmistakable. Whether it is hairline-crisp Nylon Sev, carom-scented Fafda Gathiya, or dry-roasted black-pepper sing peanuts, every pouch is nitrogen-sealed fresh so the crunch arrives intact at your table.",
    ],
    facilityImage: "/media/facility-roasting.jpg",
    facilityAlt:
      "Clean stainless-steel roasting drums and pouch sealing line at our Vadodara kitchen",
    stages: [
      {
        step: "01",
        title: "Stone-Milled Besan & Whole Pulses",
        summary:
          "Split chana dal, yellow moong lentils, and thin poha are cleaned and milled in-house for natural golden flavor and light crunch.",
        highlight: "Zero starch fillers or bleached flours",
      },
      {
        step: "02",
        title: "100% Pure Groundnut Oil Kettles",
        summary:
          "We cook exclusively in filtered Gujarat groundnut oil and dry-roast our peanuts in stainless drums for clean, non-greasy snacking.",
        highlight: "Zero palm oil • Fresh oil rotation",
      },
      {
        step: "03",
        title: "Fresh-Ground Unjha Spices",
        summary:
          "Whole cumin, ajwain, fennel, turmeric, and Kashmiri chillies are cold-ground per batch for bright aroma without synthetic flavors.",
        highlight: "No MSG • No artificial colors",
      },
      {
        step: "04",
        title: "Sealed Crisp for Everyday Snacking",
        summary:
          "Barrier pouches lock out humidity immediately after cooling so every bite stays crunchy from our Vadodara kitchen to your pantry.",
        highlight: "6-month natural freshness seal",
      },
    ],
    metrics: [
      {
        value: "100%",
        label: "Pure Groundnut Oil",
        note: "Zero palm oil or cheap blends",
      },
      {
        value: "0",
        label: "Artificial Colors",
        note: "Natural turmeric & chilli hue",
      },
      {
        value: "8",
        label: "Signature Snacks",
        note: "Sev, Mixtures, Farsan & Roasted",
      },
      {
        value: "10 Min",
        label: "Quick Delivery",
        note: "Across Blinkit, Zepto & Instamart",
      },
    ],
  },
  storeLocations: [
    {
      id: "vadodara-kitchen-store",
      city: "Vadodara",
      storeName: "Narmada Heritage Tasting Counter & Store",
      neighborhood: "Plot 42, Makarpura Road, Vadodara",
      availability: "Full 8-SKU range • Fresh daily batches (9 AM – 8 PM)",
      mapUrl: "https://maps.google.com/?q=Makarpura+Road+Vadodara+Gujarat",
    },
    {
      id: "vadodara-alkapuri",
      city: "Vadodara",
      storeName: "Alkapuri & Race Course Gourmet Grocers",
      neighborhood: "Alkapuri Main Road, Vadodara",
      availability: "150g–400g pouches + festive farsan packs",
      mapUrl: "https://maps.google.com/?q=Alkapuri+Vadodara+Gujarat",
    },
    {
      id: "ahmedabad-surat",
      city: "Ahmedabad & Surat",
      storeName: "Prahlad Nagar & Vesu Fine Foods",
      neighborhood: "SG Highway, Ahmedabad • Vesu Canal Road, Surat",
      availability: "Complete Sev, Mixture & Chakli collection",
      mapUrl: "https://maps.google.com/?q=Prahlad+Nagar+Ahmedabad+Gujarat",
    },
    {
      id: "mumbai-pune",
      city: "Mumbai & Pune",
      storeName: "Bandra, Powai & Koregaon Park Nature Markets",
      neighborhood: "Mumbai Suburban • Koregaon Park, Pune",
      availability: "Clean-label snack aisle & Blinkit / Zepto dark stores",
      mapUrl: "https://maps.google.com/?q=Bandra+West+Mumbai",
    },
    {
      id: "bengaluru-delhi",
      city: "Bengaluru & Delhi NCR",
      storeName: "Indiranagar, Khan Market & CyberHub Artisanal Aisles",
      neighborhood: "Bengaluru • New Delhi • Gurugram",
      availability: "Available on Blinkit, Zepto, Swiggy Instamart & BigBasket",
      mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
    },
  ],
  faqs: [
    {
      id: "oil-used",
      question: "What oil do you use to make your namkeen and farsan?",
      answer:
        "We fry exclusively in 100% pure, filtered Gujarat groundnut (peanut) oil—never palm oil, palmolein, or recycled industrial blends. Our Black-Pepper Sing Peanuts are completely dry-roasted with zero added oil.",
    },
    {
      id: "clean-label",
      question: "Do your snacks contain artificial colors, MSG, or preservatives?",
      answer:
        "Never. Our golden and crimson tones come solely from natural turmeric (haldi), Kashmiri red chilli, and chickpea besan. We season exclusively with rock salt, whole spices, amchoor, and natural herbs—with zero MSG or synthetic flavorings.",
    },
    {
      id: "shelf-life",
      question: "How do the snacks stay crispy without preservatives?",
      answer:
        "We cook in small batches, control moisture tightly, and immediately seal our pouches in multi-layer food-grade barrier packaging flushed with food-safe nitrogen. Unopened packs stay crisp for 6 months; once opened, store in an airtight jar.",
    },
    {
      id: "gluten-free",
      question: "Which Narmada Heritage snacks are gluten-free?",
      answer:
        "Vadodara Crisp Nylon Sev, Crisp Poha & Peanut Chivda, Jeera & Sesame Crisp Chakli, Crispy Moong Dal & Curry Leaf, and Roasted Black-Pepper Sing Peanuts are crafted without wheat ingredients. Check individual product pages for allergen details.",
    },
    {
      id: "where-to-buy",
      question: "Where can I buy Narmada Heritage Foods online and in stores?",
      answer:
        "You can get 10-to-20-minute delivery across major cities via Blinkit, Zepto, and Swiggy Instamart, order combos via Zomato, stock up on 400g packs on BigBasket, or pick up pouches at partner gourmet grocers listed on our Find Us page.",
    },
    {
      id: "spice-levels",
      question: "How spicy are the snacks for kids and families?",
      answer:
        "Each product is rated Mild, Chatpata, or Teekha. Our Nylon Sev, Fafda Gathiya, and Moong Dal are Mild and kid-friendly, Khatta Meetha Mixture and Chivda are balanced Chatpata, and Spiced Bhakarwadi delivers a bold Teekha kick.",
    },
  ],
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "X", href: "https://x.com" },
  ],
  copyright: "© 2026 Narmada Heritage Foods. Crafted in Vadodara, Gujarat.",
};
