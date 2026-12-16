export type SkuCategory =
  | "Mukhwas & Digestives"
  | "Namkeen & Farsan"
  | "Spices & Premixes";

export const SKU_CATEGORIES: SkuCategory[] = [
  "Mukhwas & Digestives",
  "Namkeen & Farsan",
  "Spices & Premixes",
];

export interface CatalogSku {
  id: string;
  skuCode: string;
  hsnCode: string;
  name: string;
  category: SkuCategory;
  profileNote: string;
  packFormats: string[];
  shelfLife: string;
  moq: string;
  exportNotes: string;
}

export const CATALOG_SKUS: CatalogSku[] = [
  {
    id: "nhf-mk-101",
    skuCode: "NHF-MK-101",
    hsnCode: "21069099",
    name: "Roasted Royal Shahi Mukhwas",
    category: "Mukhwas & Digestives",
    profileNote:
      "Slow-roasted green fennel, white sesame, melon seeds, coriander splits, and cardamom essence; crisp finish without synthetic dyes.",
    packFormats: ["50g Pouch", "250g PET Jar", "10kg Master Carton"],
    shelfLife: "12 Months",
    moq: "100 kg / 10 Cartons",
    exportNotes: "Low-moisture nitrogen pack; EU/GCC compliant natural color profile.",
  },
  {
    id: "nhf-mk-104",
    skuCode: "NHF-MK-104",
    hsnCode: "21069099",
    name: "Banarasi Paan & Rose-Petal Digestive",
    category: "Mukhwas & Digestives",
    profileNote:
      "Sun-dried betel leaf cuts layered with Damask rose gulkand notes, sweet fennel, dry dates, and cooling menthol crystals.",
    packFormats: ["100g Pouch", "200g PET Jar", "5kg Bulk Liner"],
    shelfLife: "9 Months",
    moq: "100 kg / 10 Cartons",
    exportNotes: "Tobacco-free & supari-free formulation cleared for US/UK grocery retail.",
  },
  {
    id: "nhf-mk-108",
    skuCode: "NHF-MK-108",
    hsnCode: "09093129",
    name: "Dry-Roasted Ajwain & Jeera Digestive",
    category: "Mukhwas & Digestives",
    profileNote:
      "Lightly salted carom and cumin seeds cured in fresh lemon juice and black rock salt for clean post-meal digestion.",
    packFormats: ["50g Pouch", "250g PET Jar", "10kg Master Carton"],
    shelfLife: "12 Months",
    moq: "120 kg / 12 Cartons",
    exportNotes: "Zero added sugar; high-turnover ethnic & health-aisle SKU.",
  },
  {
    id: "nhf-nf-202",
    skuCode: "NHF-NF-202",
    hsnCode: "19059090",
    name: "Vadodara Crisp Nylon Sev",
    category: "Namkeen & Farsan",
    profileNote:
      "Ultra-fine gram flour vermicelli fried in high-oleic groundnut oil with mild turmeric and black pepper seasoning.",
    packFormats: ["150g Pouch", "400g Pouch", "5kg Master Carton"],
    shelfLife: "9 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes: "Zero palm oil; nitrogen-flushed barrier film prevents rancidity in transit.",
  },
  {
    id: "nhf-nf-205",
    skuCode: "NHF-NF-205",
    hsnCode: "19059090",
    name: "Spiced Bhakarwadi Bite-Size Rolls",
    category: "Namkeen & Farsan",
    profileNote:
      "Flaky spiral pastry stuffed with roasted sesame, dry coconut, tamarind glaze, and warm Gujarati masala.",
    packFormats: ["200g Pouch", "400g Pouch", "5kg Bulk Carton"],
    shelfLife: "6 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes: "Uniform bite-size calibration for retail pouches and airline/snack service.",
  },
  {
    id: "nhf-nf-209",
    skuCode: "NHF-NF-209",
    hsnCode: "20081990",
    name: "Crispy Moong Dal & Curry Leaf Mix",
    category: "Namkeen & Farsan",
    profileNote:
      "Dehusked split yellow mung lentils tumbled with crisped curry leaves, rock salt, and white pepper.",
    packFormats: ["100g Pouch", "200g Pouch", "10kg Master Carton"],
    shelfLife: "9 Months",
    moq: "120 kg / 12 Cartons",
    exportNotes: "Naturally gluten-free, high-protein savory snack for mainstream retail.",
  },
  {
    id: "nhf-sp-301",
    skuCode: "NHF-SP-301",
    hsnCode: "09109100",
    name: "Single-Origin Gujarati Garam Masala",
    category: "Spices & Premixes",
    profileNote:
      "Cold-ground blend of Unjha cumin, Malabar black pepper, Ceylon cinnamon, cloves, and green cardamom retaining volatile oils.",
    packFormats: ["100g Carton", "500g Pouch", "10kg Laminated Bag"],
    shelfLife: "18 Months",
    moq: "100 kg / 10 Cartons",
    exportNotes: "ETO-free steam-sterilized spices with batch aflatoxin & pesticide COA.",
  },
  {
    id: "nhf-sp-306",
    skuCode: "NHF-SP-306",
    hsnCode: "21012090",
    name: "Instant Masala Chai Premix",
    category: "Spices & Premixes",
    profileNote:
      "Assam CTC tea extract blended with dairy creamer, crushed green cardamom, dry ginger, and natural cane sugar.",
    packFormats: ["10x14g Sachet Box", "250g Pouch", "10kg Bulk Liner"],
    shelfLife: "12 Months",
    moq: "100 kg / 10 Cartons",
    exportNotes: "Hot-water soluble in 10 seconds; ready for HORECA & specialty retail.",
  },
];
