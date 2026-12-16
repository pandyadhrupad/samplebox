import { SubCollection } from "../data/catalog";
import type { BuyerType } from "../lib/whatsapp";

export interface OemSpecItem {
  label: string;
  detail: string;
}

export interface OemSpecSection {
  title: string;
  items: OemSpecItem[];
}

export interface SubCollectionShowcase {
  subCollection: SubCollection;
  querySlug: string;
  color: string;
  shortNote: string;
  image: string;
  imageAlt: string;
}

export interface ComparisonRow {
  criterion: string;
  ours: string;
  conventional: string;
}

export interface ProductionMetric {
  value: string;
  label: string;
  note: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  protocol: string;
}

export interface LocatorEntry {
  id: string;
  region: "Vadodara Factory" | "State Super-Stockists" | "International Export Desk";
  title: string;
  city: string;
  address: string;
  channelNote: string;
  mapUrl: string;
}

export interface SocialServingTile {
  image: string;
  alt: string;
  caption: string;
}

export interface BuyerTestimonial {
  quote: string;
  buyer: string;
  firm: string;
}

export interface BrandConfig {
  brandName: string;
  origin: string;
  tagline: string;
  whatsappNumber: string;
  contactEmail: string;
  contactPerson: string;
  contactTitle: string;
  streetAddress: string;
  cityRegion: string;
  country: string;
  boothLabel: string;
  accentColor: string;
  oliveColor: string;
  complianceItems: string[];
  oemSpecs: {
    leadNote: string;
    sections: OemSpecSection[];
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    platterImage: string;
    platterAlt: string;
    featuredSkuId: string;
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
    footprints: string[];
  };
  socialGallery: {
    eyebrow: string;
    headline: string;
    tiles: SocialServingTile[];
    testimonials: BuyerTestimonial[];
  };
  about: {
    headline: string;
    summary: string;
    paragraphs: string[];
    facilityImage: string;
    facilityAlt: string;
    stages: ProcessStage[];
    metrics: ProductionMetric[];
  };
  expoBanner: {
    eventName: string;
    hallAndBooth: string;
    datesAndCity: string;
    note: string;
  };
  locations: LocatorEntry[];
  partnerTracks: {
    buyerType: BuyerType;
    title: string;
    moq: string;
    summary: string;
  }[];
  agencyCredit: string;
  agencyUrl: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: "Narmada Heritage Foods",
  origin: "Vadodara, Gujarat • India",
  tagline:
    "Pure groundnut-oil Gujarati namkeen and traditional farsan—nitrogen-flushed for global distributors and private-label retail.",
  // Demo WhatsApp number (replace with client's live trade desk number in production)
  whatsappNumber: "919825000000",
  contactEmail: "exports@narmadaheritage.example",
  contactPerson: "Export Trade Desk",
  contactTitle: "B2B Namkeen & Private Label Exports",
  streetAddress: "Plot 42, Makarpura GIDC",
  cityRegion: "Vadodara, Gujarat",
  country: "India",
  boothLabel: "Khadhya Khurak Expo • Hall B, Stall B-14",
  accentColor: "#B83B2B",
  oliveColor: "#3D5A45",
  complianceItems: [
    "FSSAI Certified",
    "ISO 22000 & HACCP",
    "Export-Ready",
    "OEM / Private Label",
  ],
  oemSpecs: {
    leadNote:
      "Every Namkeen & Farsan SKU is available under Narmada Heritage Foods retail pouches or custom OEM / private-label packaging engineered for sea freight.",
    sections: [
      {
        title: "Snack Packaging Formats",
        items: [
          {
            label: "Retail Pouches",
            detail:
              "Nitrogen-flushed 3-layer metalized stand-up & pillow pouches (100g, 150g, 200g, 400g) with < 2.0% residual oxygen.",
          },
          {
            label: "Tray-Cushioned Farsan",
            detail:
              "Rigid food-grade inner blister trays for delicate Chakli and Fafda Gathiya to eliminate transit crumbling.",
          },
          {
            label: "Bulk & HoReCa Cartons",
            detail:
              "Vacuum-sealed 5kg & 10kg foil liners packed inside 5-ply export-grade corrugated master cartons.",
          },
        ],
      },
      {
        title: "Container & MOQ Terms",
        items: [
          {
            label: "Trial & LCL Orders",
            detail:
              "Mixed-SKU palletized air or LCL sea consignments starting from 12 master cartons per SKU.",
          },
          {
            label: "FCL Consolidation",
            detail:
              "20ft and 40ft High-Cube container loading from Mundra or Nhava Sheva (JNPT) on FOB / CIF terms.",
          },
          {
            label: "Private-Label Lead Time",
            detail:
              "21–28 days for custom rotogravure cylinders/labels post-artwork approval; neutral packs ship in 10 days.",
          },
        ],
      },
      {
        title: "Certification & Lab Readiness",
        items: [
          {
            label: "Batch Documentation",
            detail:
              "Certificate of Analysis (COA), Phytosanitary Certificate, Non-GMO declaration, and Certificate of Origin.",
          },
          {
            label: "Destination Labeling",
            detail:
              "US FDA, UK/EU, and GCC bilingual nutrition panels, allergen callouts, and EAN/UPC barcodes.",
          },
          {
            label: "Oil & Stability QA",
            detail:
              "Peroxide value, moisture (< 2.5%), and total polar compound testing logged on every frying shift.",
          },
        ],
      },
    ],
  },
  hero: {
    eyebrow: "Pure Groundnut Oil • Gujarat Farsan Craft",
    headline: "Crisp Gujarati namkeen, packed clean for world shelves.",
    subheadline:
      "Small-batch nylon sev, bhakarwadi, and roasted tea-time snacks fried in 100% pure groundnut oil—zero palm oil, zero synthetic dyes, and export-ready nitrogen pouches.",
    platterImage: "/media/cat-namkeen.jpg",
    platterAlt:
      "Assorted crispy Gujarati nylon sev, bhakarwadi rolls, and moong dal namkeen in ceramic bowls",
    featuredSkuId: "nhf-sg-101",
  },
  subCollections: [
    {
      subCollection: "Sev & Gathiya",
      querySlug: "sev-gathiya",
      color: "#D97706",
      shortNote: "Fine nylon sev & airy besan gathiya",
      image: "/media/sku-nf-202.jpg",
      imageAlt: "Vadodara Crisp Nylon Sev",
    },
    {
      subCollection: "Mixtures & Chivda",
      querySlug: "mixtures-chivda",
      color: "#B83B2B",
      shortNote: "Tangy Gujarat mix & poha chivda",
      image: "/media/sku-mc-201.jpg",
      imageAlt: "Khatta Meetha Gujarat Mixture",
    },
    {
      subCollection: "Traditional Farsan",
      querySlug: "traditional-farsan",
      color: "#C2410C",
      shortNote: "Spiced bhakarwadi & sesame chakli",
      image: "/media/sku-nf-205.jpg",
      imageAlt: "Spiced Bhakarwadi Bite-Size Rolls",
    },
    {
      subCollection: "Roasted & Tea-Time",
      querySlug: "roasted-tea-time",
      color: "#3D5A45",
      shortNote: "Moong dal & dry-roasted sing peanuts",
      image: "/media/sku-nf-209.jpg",
      imageAlt: "Crispy Moong Dal and Curry Leaf",
    },
  ],
  qualityComparison: {
    eyebrow: "Ingredient Transparency",
    headline: "Only the Good Stuff",
    ourColumnTitle: "Narmada Heritage Foods",
    theirColumnTitle: "Conventional Mass-Market Snacks",
    rows: [
      {
        criterion: "Frying Medium",
        ours: "100% Pure Groundnut & Cottonseed Oil (Zero Palm Oil)",
        conventional: "Refined palmolein & recycled industrial oil blends",
      },
      {
        criterion: "Color & Visual Appeal",
        ours: "Natural haldi, Kashmiri chilli & golden besan hue",
        conventional: "Synthetic tartrazine & sunset yellow food dyes",
      },
      {
        criterion: "Seasoning Integrity",
        ours: "Cold-ground whole spices & rock salt (No MSG)",
        conventional: "Artificial flavor enhancers & maltodextrin fillers",
      },
      {
        criterion: "Base Flour Grade",
        ours: "100% Grade-1 Chana Dal Besan & Unjha whole seeds",
        conventional: "Starch-diluted mixed pulses & refined corn meal",
      },
      {
        criterion: "Shelf-Life Barrier",
        ours: "Nitrogen-flushed metalized film (< 2.0% O2, 6–9 mo)",
        conventional: "Standard mono-layer polybags prone to staleness",
      },
    ],
  },
  whereToFindBand: {
    eyebrow: "Distribution & Global Reach",
    headline: "Stocked across Gujarat, modern trade, and international ethnic aisles.",
    summary:
      "Partner directly with our Vadodara manufacturing desk for state super-stockist allocations, LCL/FCL export consolidation via Mundra & Nhava Sheva, or custom private-label launches.",
    footprints: [
      "Gujarat & Maharashtra Retail",
      "GCC / Middle East",
      "UK & Europe",
      "North America",
      "Modern Trade & HoReCa",
    ],
  },
  socialGallery: {
    eyebrow: "Tea-Time & Trade Stories",
    headline: "Let’s Get Social!",
    tiles: [
      {
        image: "/media/serving-chai.jpg",
        alt: "Steaming glass of Indian masala chai paired with savory farsan",
        caption: "4 PM Masala Chai & Farsan",
      },
      {
        image: "/media/serving-platter.jpg",
        alt: "Two bowls of crisp spiced Indian mixture ready for tea time",
        caption: "Chivda & Mixture Tasting Bowls",
      },
      {
        image: "/media/serving-khakhra.jpg",
        alt: "Traditional crisp Gujarati snacks served on ceramic plate",
        caption: "Authentic Gujarat Pantry Craft",
      },
      {
        image: "/media/cat-namkeen.jpg",
        alt: "Brass and ceramic platters of nylon sev, bhakarwadi, and moong dal",
        caption: "Export Sample Box Assortment",
      },
    ],
    testimonials: [
      {
        quote:
          "The zero-palm-oil Nylon Sev and Bhakarwadi hold crispness through 6-week sea transit to Dubai without oily residue on the pouch.",
        buyer: "Imran K.",
        firm: "Gulf Gourmet Imports • UAE",
      },
      {
        quote:
          "Clean COA documentation and consistent Unjha spice calibration made Narmada our go-to private-label partner for three Gujarati farsan SKUs.",
        buyer: "Meera P.",
        firm: "Midlands Ethnic Grocers • UK",
      },
      {
        quote:
          "Our Vadodara and Surat modern-trade stores see rapid repeat sell-through on the Khatta Meetha Mixture and Dry-Roasted Sing Peanuts.",
        buyer: "Rakesh S.",
        firm: "Western Super Stockists • Gujarat",
      },
    ],
  },
  about: {
    headline: "Vadodara farsan heritage, engineered for export consistency.",
    summary:
      "Every batch begins with Grade-1 Chana Dal Besan, Saurashtra groundnut oil, and Unjha whole spices—processed in a closed stainless-steel facility without palm oil or synthetic dyes.",
    paragraphs: [
      "Traditional Gujarati farsan lives or dies by two inputs: the purity of its chickpea besan and the stability of its frying oil. At Narmada Heritage Foods, we mill split chana dal in-house for consistent sieve fineness and fry exclusively in filtered high-oleic groundnut and cottonseed oil.",
      "To take fragile regional snacks like Nylon Sev, Fafda Gathiya, and Bhakarwadi across international borders, our Makarpura plant pairs traditional spice ratios with automated multi-head weighing, nitrogen-flushed barrier pouches, and full batch laboratory traceability.",
    ],
    facilityImage: "/media/facility-roasting.jpg",
    facilityAlt:
      "Clean stainless-steel roasting drums and automated nitrogen pouch packaging line in Vadodara",
    stages: [
      {
        step: "01",
        title: "Besan & Pulse Grading",
        summary:
          "Split chana dal, moong lentils, and poha undergo gravity destoning and optical sorting to 99.9% purity before milling.",
        protocol: "Incoming moisture < 8.5% • In-house sieve check",
      },
      {
        step: "02",
        title: "Zero-Palm-Oil Frying & Dry Roasting",
        summary:
          "Continuous-filtration groundnut oil kettles and digital stainless roasting drums maintain crisp crunch with low oil uptake.",
        protocol: "Total polar compounds logged every 2 hours",
      },
      {
        step: "03",
        title: "Lab & Stability Verification",
        summary:
          "Every lot is tested for moisture, water activity, peroxide value, and NABL-screened aflatoxins before packing release.",
        protocol: "Batch COA issued • 12-month retention archive",
      },
      {
        step: "04",
        title: "Nitrogen-Flushed Export Sealing",
        summary:
          "3-layer metalized pouches and tray-cushioned farsan cartons are sealed under < 2.0% residual O2 and check-weighed inline.",
        protocol: "Residual O2 < 2.0% • Inline metal detection",
      },
    ],
    metrics: [
      {
        value: "12 MT/Day",
        label: "Snack Output",
        note: "Dedicated sev, farsan & roasted lines",
      },
      {
        value: "100%",
        label: "Zero Palm Oil",
        note: "Pure groundnut & cottonseed medium",
      },
      {
        value: "6–9 Mo",
        label: "Barrier Shelf Life",
        note: "Nitrogen-flushed export pouches",
      },
      {
        value: "100%",
        label: "Batch COA Ready",
        note: "Peroxide, moisture & micro tested",
      },
    ],
  },
  expoBanner: {
    eventName: "Khadhya Khurak Exhibition",
    hallAndBooth: "Hall B • Trade Stall B-14",
    datesAndCity: "Gandhinagar / Vadodara Trade Desk",
    note: "Meet our export & private-label team live at the stall for immediate crispness tastings, FOB Mundra rate cards, and custom OEM pack samples.",
  },
  locations: [
    {
      id: "vadodara-factory",
      region: "Vadodara Factory",
      title: "Manufacturing Plant & Trade Tasting Room",
      city: "Vadodara, Gujarat",
      address: "Plot 42, Makarpura GIDC Industrial Estate, Vadodara 390010",
      channelNote: "Direct OEM audits, batch sample dispatches & factory-gate pickups.",
      mapUrl: "https://maps.google.com/?q=Makarpura+GIDC+Vadodara+Gujarat",
    },
    {
      id: "gujarat-maharashtra-stockists",
      region: "State Super-Stockists",
      title: "West India Distribution & Modern Trade Hub",
      city: "Ahmedabad • Surat • Mumbai",
      address: "Regional Supply Network across Gujarat & Maharashtra Corridors",
      channelNote: "48-hour pallet replenishment for supermarkets and regional distributors.",
      mapUrl: "https://maps.google.com/?q=Vadodara+Gujarat+India",
    },
    {
      id: "international-export-desk",
      region: "International Export Desk",
      title: "Global Container & Private-Label Desk",
      city: "Mundra & Nhava Sheva (JNPT) Ports",
      address: "FOB / CIF Consolidation • US, UK, EU, GCC & Australia",
      channelNote: "72-hour DHL/FedEx sample dispatch & 20ft/40ft FCL documentation.",
      mapUrl: "https://maps.google.com/?q=Mundra+Port+Gujarat+India",
    },
  ],
  partnerTracks: [
    {
      buyerType: "Domestic Distributor",
      title: "Domestic Distributors",
      moq: "12–25 Master Cartons",
      summary: "General trade & supermarket allocations with display-ready retail pouches.",
    },
    {
      buyerType: "Super Stockist",
      title: "Regional Super Stockists",
      moq: "1–3 Tons Mixed Load",
      summary: "State-level replenishment hubs with protected territory margin slabs.",
    },
    {
      buyerType: "International Importer",
      title: "International Importers",
      moq: "LCL Pallet or 20ft/40ft FCL",
      summary: "Full export dossier (COA, Phyto, COO) & FDA/EU/GCC compliant labeling.",
    },
    {
      buyerType: "Private Label / OEM",
      title: "Private Label / OEM Brands",
      moq: "500 kg per SKU",
      summary: "Custom spice calibration & printed nitrogen pouches under NDA.",
    },
  ],
  agencyCredit: "B2B Trade Portal Demo • Built by KushLuv.site",
  agencyUrl: "https://kushluv.site",
};
