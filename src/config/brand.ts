import type { SkuCategory } from "../data/catalog";
import type { BuyerType } from "../lib/whatsapp";

export interface OemSpecItem {
  label: string;
  detail: string;
}

export interface OemSpecSection {
  title: string;
  items: OemSpecItem[];
}

export interface CategoryShowcase {
  category: SkuCategory;
  querySlug: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProductionMetric {
  value: string;
  label: string;
  note: string;
}

export interface ManufacturingStage {
  step: string;
  title: string;
  summary: string;
  protocol: string;
}

export interface PartnerTrack {
  buyerType: BuyerType;
  title: string;
  moqRange: string;
  description: string;
  deliverables: string[];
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
  complianceItems: string[];
  oemSpecs: {
    leadNote: string;
    sections: OemSpecSection[];
  };
  heroMedia: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    videoUrl: string;
    posterUrl: string;
    posterAlt: string;
    caption: string;
  };
  categoryShowcases: CategoryShowcase[];
  heritage: {
    headline: string;
    summary: string;
    sourcingParagraphs: string[];
    leadershipQuote: string;
    leadershipAttribution: string;
    galleryImages: { src: string; alt: string; caption: string }[];
    metrics: ProductionMetric[];
  };
  manufacturing: {
    headline: string;
    intro: string;
    facilityImage: string;
    facilityImageAlt: string;
    stages: ManufacturingStage[];
    qaStandards: string[];
  };
  trade: {
    headline: string;
    intro: string;
    portSummary: OemSpecItem[];
    partnerTracks: PartnerTrack[];
  };
  agencyCredit: string;
  agencyUrl: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: "Narmada Heritage Foods",
  origin: "Vadodara, Gujarat • India",
  tagline:
    "Export-grade Indian mukhwas, traditional namkeen, and regional spice blends packed for global retail and private-label distribution.",
  // Demo WhatsApp number (replace with client's live trade desk number in production)
  whatsappNumber: "919825000000",
  contactEmail: "exports@narmadaheritage.example",
  contactPerson: "Export Trade Desk",
  contactTitle: "B2B & Private Label Exports",
  streetAddress: "Plot 42, Makarpura GIDC",
  cityRegion: "Vadodara, Gujarat",
  country: "India",
  boothLabel: "Expo Trade Desk • Hall B",
  accentColor: "#1E3F32",
  complianceItems: [
    "FSSAI Certified",
    "ISO 22000 & HACCP",
    "Export-Ready",
    "OEM / Private Label",
  ],
  oemSpecs: {
    leadNote:
      "All catalog SKUs are available under Narmada Heritage Foods branding or custom OEM / private-label packaging tailored to destination import regulations.",
    sections: [
      {
        title: "Packaging Formats",
        items: [
          {
            label: "Retail Pouches",
            detail:
              "Nitrogen-flushed 3-layer metalized stand-up pouches (50g, 100g, 200g, 400g) with matte or kraft finish.",
          },
          {
            label: "Food-Grade PET Jars",
            detail:
              "Induction-sealed clear PET jars (200g, 250g, 500g) suited for mukhwas and dry-roasted digestives.",
          },
          {
            label: "Bulk & HoReCa Tins",
            detail:
              "Vacuum-sealed inner liners inside 5kg & 10kg laminated tins or 5-ply export master cartons.",
          },
        ],
      },
      {
        title: "Container & MOQ Terms",
        items: [
          {
            label: "Trial & LCL Orders",
            detail:
              "Mixed-SKU palletized air or LCL sea consignments starting from 10 master cartons per SKU.",
          },
          {
            label: "FCL Consolidation",
            detail:
              "20ft and 40ft High-Cube container loading from Mundra or Nhava Sheva (JNPT) on FOB / CIF terms.",
          },
          {
            label: "Private-Label Lead Time",
            detail:
              "21–28 days for custom printed cylinders/labels after artwork sign-off; neutral pouches ship in 10 days.",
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
              "Nutritional panels, allergen callouts, and barcode formatting aligned with US FDA, EU, UK, and GCC norms.",
          },
          {
            label: "Shelf-Life Validation",
            detail:
              "Accelerated stability and moisture-barrier testing conducted per batch prior to container stuffing.",
          },
        ],
      },
    ],
  },
  heroMedia: {
    eyebrow: "Gujarat Craft • Global Export Supply",
    headline: "Authentic Indian pantry staples, standardized for world trade.",
    subheadline:
      "Small-batch roasting meets export-grade moisture control—built for distributors, super stockists, and private-label grocery programs.",
    videoUrl: "/media/hero-craft.webm",
    posterUrl: "/media/hero-poster.jpg",
    posterAlt:
      "Roasted fennel seeds, white sesame, green cardamom pods, and brass tasting vessels on warm stone",
    caption: "Origin Spice Harvest & Farm-Gate Grading — Direct Procurement",
  },
  categoryShowcases: [
    {
      category: "Mukhwas & Digestives",
      querySlug: "mukhwas",
      headline: "Mukhwas & Digestives",
      description:
        "Natural fennel, betel leaf, sesame, and carom blends free from synthetic dyes or tobacco.",
      image: "/media/cat-mukhwas.jpg",
      imageAlt:
        "Indian mukhwas and roasted digestive seeds in ceramic and brass bowls",
    },
    {
      category: "Namkeen & Farsan",
      querySlug: "namkeen",
      headline: "Namkeen & Regional Farsan",
      description:
        "Zero-palm-oil Gujarati sev, bhakarwadi, and lentil mixes nitrogen-flushed for crisp transit.",
      image: "/media/cat-namkeen.jpg",
      imageAlt:
        "Crisp golden nylon sev, spiced bhakarwadi rolls, and moong dal namkeen",
    },
    {
      category: "Spices & Premixes",
      querySlug: "spices",
      headline: "Spices & Beverage Premixes",
      description:
        "Steam-sterilized single-origin masala blends and instant cardamom-ginger chai sachets.",
      image: "/media/cat-spices.jpg",
      imageAlt:
        "Whole cumin, black peppercorns, cinnamon quills, and ground Gujarati garam masala",
    },
  ],
  heritage: {
    headline: "Rooted in Gujarat’s spice & snack trade since Vadodara’s market guilds.",
    summary:
      "Every formulation begins at origin—direct procurement from Unjha seed mandis and Saurashtra groundnut mills, processed without artificial preservatives or shortcuts.",
    sourcingParagraphs: [
      "Gujarat sits at the crossroads of India’s seed, spice, and savory farsan craftsmanship. Rather than sourcing anonymous commodity lots, Narmada Heritage Foods contracts seasonal harvests of green fennel, carom, and bold cumin directly with regional grading cooperatives.",
      "Inside our Makarpura GIDC facility, traditional slow-roasting ratios are paired with optical sortex cleaning, zero-palm-oil frying, and automated nitrogen-flushed barrier packaging so delicate crispness survives sea freight to North America, Europe, and the Gulf.",
    ],
    leadershipQuote:
      "Importers do not just buy taste once—they reorder consistency, clean lab reports, and cartons that arrive crisp on shelf six months later.",
    leadershipAttribution: "Export Quality Charter • Narmada Heritage Foods",
    galleryImages: [
      {
        src: "/media/heritage-sourcing.jpg",
        alt: "Sun-dried whole Indian spices and fennel sorted in woven bamboo and brass trays",
        caption: "01. Origin grading of fennel, cumin, and sesame harvests.",
      },
      {
        src: "/media/facility-roasting.jpg",
        alt: "Stainless-steel roasting and automated food packaging line",
        caption: "02. Hygienic closed-line roasting and barrier pouch filling.",
      },
      {
        src: "/media/cat-spices.jpg",
        alt: "Whole and cold-ground single-origin spices",
        caption: "03. Cold-milling to preserve volatile essential oils.",
      },
    ],
    metrics: [
      {
        value: "12 MT/Day",
        label: "Processing Capacity",
        note: "Dedicated mukhwas, farsan & spice lines",
      },
      {
        value: "35+ SKUs",
        label: "Export Formulations",
        note: "Retail pouches, PET jars & bulk tins",
      },
      {
        value: "12 Months",
        label: "Barrier Shelf Life",
        note: "Nitrogen-flushed metalized film",
      },
      {
        value: "100%",
        label: "Batch Lab-Tested",
        note: "Moisture, peroxide & micro COA",
      },
    ],
  },
  manufacturing: {
    headline: "Controlled processing from raw seed arrival to container stuffing.",
    intro:
      "Designed for stringent retail audits, our Makarpura plant segregates allergen-sensitive lines, maintains positive-pressure packing rooms, and archives retention samples for every export batch.",
    facilityImage: "/media/facility-roasting.jpg",
    facilityImageAlt:
      "Hygienic stainless-steel roasting drums and automated pouch packaging line in Vadodara",
    stages: [
      {
        step: "01",
        title: "Raw Material Grading & Sortex Cleaning",
        summary:
          "Incoming fennel, cumin, pulses, and spices pass through destoners, gravity separators, and optical color sorters to achieve 99.9% purity before entering production.",
        protocol: "Incoming moisture < 8.5% • Magnet & metal trap stage 1",
      },
      {
        step: "02",
        title: "Controlled Roasting & Zero-Palm-Oil Frying",
        summary:
          "Temperature-profiled stainless drums roast digestives evenly, while continuous-filtration groundnut oil kettles fry namkeen with low oil uptake.",
        protocol: "Digital roast curves • Total polar compounds monitored",
      },
      {
        step: "03",
        title: "In-House Lab & Microbiology Verification",
        summary:
          "Every lot undergoes moisture analysis, water activity (Aw), peroxide value checks, and NABL-accredited external screening for aflatoxins and pesticide residues.",
        protocol: "Batch COA issued • Retention samples stored 18 months",
      },
      {
        step: "04",
        title: "Nitrogen-Flushed & Export Carton Packing",
        summary:
          "Multi-head weighers fill high-barrier pouches and induction-sealed PET jars under < 2% residual oxygen, cased in 5-ply export cartons ready for palletization.",
        protocol: "Residual O2 < 2.0% • Inline metal detector & checkweigher",
      },
    ],
    qaStandards: [
      "FSSAI & ISO 22000:2018 Food Safety Management protocols",
      "HACCP critical control points at roasting, cooling, and sealing",
      "ETO-free steam sterilization available for spice exports to EU/UK",
      "Custom barcode, nutrition panel, and importer address printing",
    ],
  },
  trade: {
    headline: "Structured supply for distributors, stockists & private-label buyers.",
    intro:
      "Whether stocking regional Indian retail shelves or launching an overseas ethnic private label, choose your buyer track below or dispatch a curated Sample Box directly to our export desk.",
    portSummary: [
      {
        label: "Seaport Gateways",
        detail: "FOB / CIF Mundra Port (Gujarat) and Nhava Sheva / JNPT (Mumbai).",
      },
      {
        label: "Air Freight Samples",
        detail: "Curated buyer sample boxes dispatched within 72 hours via DHL / FedEx.",
      },
      {
        label: "Container Mixes",
        detail: "Flexible LCL pallets or mixed-SKU 20ft / 40ft High-Cube FCL consolidation.",
      },
    ],
    partnerTracks: [
      {
        buyerType: "Domestic Distributor",
        title: "Domestic Distributors",
        moqRange: "10–25 Master Cartons",
        description:
          "Pan-India general trade and modern-retail partners seeking high-margin festive and daily-pantry SKUs.",
        deliverables: [
          "GST-invoiced dispatch from Vadodara hub",
          "Display-ready retail pouches & PET jar cases",
          "Margin slabs & introductory launch schemes",
        ],
      },
      {
        buyerType: "Super Stockist",
        title: "Regional Super Stockists",
        moqRange: "1–3 Tons Mixed Load",
        description:
          "State and zonal supply hubs managing secondary distributor networks across Tier 1–3 retail corridors.",
        deliverables: [
          "Protected regional territory pricing",
          "Consolidated full-truckload transit schedules",
          "POS catalog sheets and shelf-talker kits",
        ],
      },
      {
        buyerType: "International Importer",
        title: "International Importers",
        moqRange: "LCL Pallet or 20ft / 40ft FCL",
        description:
          "Ethnic grocery chains and wholesale importers across US, UK, EU, UAE, Australia, and East Africa.",
        deliverables: [
          "Complete export dossier (COA, Phyto, COO, Health Cert)",
          "FDA / EU / GCC compliant bilingual nutrition labels",
          "Nitrogen-flushed barrier packs for 9–18 month shelf life",
        ],
      },
      {
        buyerType: "Private Label / OEM",
        title: "Private Label / OEM Brands",
        moqRange: "500 kg per SKU",
        description:
          "Turnkey contract manufacturing for D2C food brands, airlines, hospitality groups, and supermarket own-brands.",
        deliverables: [
          "Custom spice/salt calibration & recipe lock-in",
          "Pre-printed pouches or plain-pack + label application",
          "NDA protection & dedicated production scheduling",
        ],
      },
    ],
  },
  agencyCredit: "B2B Trade Portal Demo • Built by KushLav Technologies",
  agencyUrl: "https://kushlav.tech",
};
