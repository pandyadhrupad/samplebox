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
  image: string;
  imageAlt: string;
  ingredients: string;
  allergenNote: string;
  cartonSpecs: string;
  featured?: boolean;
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
    image: "/media/sku-mk-101.jpg",
    imageAlt: "Roasted green fennel, sesame, and cardamom Shahi Mukhwas in stoneware dish",
    ingredients:
      "Roasted green fennel seeds (46%), hulled white sesame seeds (24%), watermelon kernels, split coriander seeds (dhana dal), green cardamom, dry coconut shreds, rock salt.",
    allergenNote: "Contains sesame seeds. Processed in a nut-aware facility.",
    cartonSpecs: "24 x 250g Jars (6.0 kg net) or 40 x 50g Pouches per 5-ply export master.",
    featured: true,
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
    image: "/media/sku-mk-104.jpg",
    imageAlt: "Dried betel leaf, Damask rose petals, and fennel digestive blend",
    ingredients:
      "Dehydrated betel leaf flakes, Damask rose petals, roasted sweet fennel, chopped dry dates, natural menthol crystal infusion, cardamom.",
    allergenNote: "Free from nuts, gluten, tobacco, and areca nut (supari).",
    cartonSpecs: "24 x 200g PET Jars (4.8 kg net) or 2 x 5kg vacuum liners per carton.",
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
    image: "/media/sku-mk-108.jpg",
    imageAlt: "Dry-roasted carom and cumin seeds dusted with rock salt in brass bowl",
    ingredients:
      "Unjha cumin seeds (52%), carom seeds / ajwain (36%), concentrated lemon juice cure, black rock salt (kala namak), dry ginger powder.",
    allergenNote: "Naturally gluten-free, vegan, and allergen-free.",
    cartonSpecs: "24 x 250g Jars (6.0 kg net) or 10 kg bulk foil-lined master carton.",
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
    image: "/media/sku-nf-202.jpg",
    imageAlt: "Fine golden crisp Gujarati nylon sev mounded on ceramic plate",
    ingredients:
      "Chana dal gram flour (72%), filtered high-oleic groundnut oil, iodized salt, turmeric, white pepper, natural asafoetida (hing).",
    allergenNote: "Fried in groundnut (peanut) oil. Naturally gluten-free.",
    cartonSpecs: "20 x 400g Pouches (8.0 kg net) in cushioned 5-ply corrugated master.",
    featured: true,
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
    image: "/media/sku-nf-205.jpg",
    imageAlt: "Golden spiral spiced bhakarwadi pinwheel snacks on stone surface",
    ingredients:
      "Refined wheat flour, gram flour, desiccated coconut, sesame seeds, poppy seeds, tamarind paste, cane sugar, red chilli, cumin, groundnut oil.",
    allergenNote: "Contains wheat (gluten) and sesame seeds; fried in groundnut oil.",
    cartonSpecs: "24 x 200g Pouches (4.8 kg net) or 5 kg bulk tray-packed master.",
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
    image: "/media/sku-nf-209.jpg",
    imageAlt: "Golden fried split yellow moong dal tumbled with crisp green curry leaves",
    ingredients:
      "Split yellow mung lentils (78%), high-oleic groundnut oil, fresh crisped curry leaves, black salt, white pepper.",
    allergenNote: "Fried in groundnut oil. Naturally gluten-free.",
    cartonSpecs: "30 x 200g Nitrogen Pouches (6.0 kg net) per export master carton.",
    featured: true,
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
    image: "/media/sku-sp-301.jpg",
    imageAlt: "Warm ground Gujarati garam masala in brass spoon with whole spices",
    ingredients:
      "Cumin, coriander, Malabar black pepper, Ceylon cinnamon, cloves, green cardamom, black cardamom, bay leaf, mace, star anise.",
    allergenNote: "100% pure spices. Free from fillers, artificial colors, and major allergens.",
    cartonSpecs: "50 x 100g Inner Foil Cartons (5.0 kg net) or 20 x 500g Pouches.",
    featured: true,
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
    image: "/media/sku-sp-306.jpg",
    imageAlt: "Instant masala chai premix powder beside steaming glass of spiced tea",
    ingredients:
      "Skimmed milk solids, natural cane sugar, spray-dried Assam black tea extract, green cardamom, dry ginger, black pepper, clove.",
    allergenNote: "Contains milk (dairy). Unsweetened bulk variant available for OEM.",
    cartonSpecs: "24 x 140g (10-sachet) Display Boxes per 5-ply export carton.",
  },
];
