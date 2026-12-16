export type SubCollection =
  | "Sev & Gathiya"
  | "Mixtures & Chivda"
  | "Traditional Farsan"
  | "Roasted & Tea-Time";

export type SpiceLevel = "Mild" | "Chatpata" | "Teekha";

export const SUB_COLLECTIONS: SubCollection[] = [
  "Sev & Gathiya",
  "Mixtures & Chivda",
  "Traditional Farsan",
  "Roasted & Tea-Time",
];

export const SUB_COLLECTION_COLORS: Record<SubCollection, string> = {
  "Sev & Gathiya": "#D97706",
  "Mixtures & Chivda": "#B83B2B",
  "Traditional Farsan": "#C2410C",
  "Roasted & Tea-Time": "#3D5A45",
};

export interface NutritionFacts {
  servingSize: string;
  energyKcal: number;
  proteinG: string;
  carbsG: string;
  sugarG: string;
  totalFatG: string;
  saturatedFatG: string;
  sodiumMg: number;
}

export interface MacroIngredientTile {
  label: string;
  image: string;
  alt: string;
}

export interface CatalogSku {
  id: string;
  slug: string;
  skuCode: string;
  hsnCode: string;
  name: string;
  subCollection: SubCollection;
  variantColor: string;
  tagline: string;
  spiceLevel: SpiceLevel;
  dietaryTags: string[];
  packFormats: string[];
  netWeightLabel: string;
  shelfLife: string;
  moq: string;
  exportNotes: string;
  ingredients: string;
  allergens: string;
  cartonSpecs: string;
  nutritionFacts: NutritionFacts;
  macroIngredients: MacroIngredientTile[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const CATALOG_SKUS: CatalogSku[] = [
  {
    id: "nhf-sg-101",
    slug: "vadodara-crisp-nylon-sev",
    skuCode: "NHF-SG-101",
    hsnCode: "1905.90",
    name: "Vadodara Crisp Nylon Sev",
    subCollection: "Sev & Gathiya",
    variantColor: "#D97706",
    tagline:
      "Ultra-fine gram-flour vermicelli fried in 100% pure groundnut oil with mild turmeric and hing.",
    spiceLevel: "Mild",
    dietaryTags: ["Zero Palm Oil", "Gluten-Free", "No Artificial Color"],
    packFormats: ["150g Retail Pouch", "400g Family Pouch", "5kg Master Carton"],
    netWeightLabel: "150g / 400g",
    shelfLife: "9 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes:
      "Nitrogen-flushed barrier pouch preserves hairline crunch through 45-day sea freight.",
    ingredients:
      "Grade-1 Chana Dal Besan (72%), Cold-Pressed Groundnut Oil (24%), Iodized Salt, Haldi (Turmeric), White Pepper, Natural Asafoetida (Hing).",
    allergens: "Fried in Groundnut (Peanut) Oil. Naturally gluten-free.",
    cartonSpecs:
      "20 x 400g Pouches (8.0 kg net) or 40 x 150g Pouches in 5-ply export corrugated master.",
    nutritionFacts: {
      servingSize: "30g (Approx. 1 Cup)",
      energyKcal: 162,
      proteinG: "4.8g",
      carbsG: "14.2g",
      sugarG: "0.4g",
      totalFatG: "9.6g",
      saturatedFatG: "1.9g",
      sodiumMg: 185,
    },
    macroIngredients: [
      {
        label: "Crisp Besan",
        image: "/media/macro-besan.jpg",
        alt: "Fresh stone-milled chickpea besan flour",
      },
      {
        label: "Pure Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "Roasted Saurashtra groundnuts used for filtered peanut oil",
      },
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Sorted whole turmeric, pepper, and aromatic spices",
      },
    ],
    image: "/media/sku-nf-202.jpg",
    imageAlt: "Golden crisp Vadodara nylon sev mounded on ceramic plate",
    featured: true,
  },
  {
    id: "nhf-sg-104",
    slug: "gujarati-fafda-besan-gathiya",
    skuCode: "NHF-SG-104",
    hsnCode: "1905.90",
    name: "Gujarati Fafda & Besan Gathiya",
    subCollection: "Sev & Gathiya",
    variantColor: "#D97706",
    tagline:
      "Light, airy carom-scented besan ribbons crafted in the classic Vadodara morning farsan tradition.",
    spiceLevel: "Mild",
    dietaryTags: ["Zero Palm Oil", "No Soda Bicarb Overload", "Vegan"],
    packFormats: ["200g Retail Pouch", "400g Family Pouch", "5kg Master Carton"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes:
      "Low oil-absorption formulation packaged in cushioned nitrogen trays to prevent breakage.",
    ingredients:
      "Coarse Besan (Chickpea Flour, 70%), Pure Groundnut Oil, Unjha Carom Seeds (Ajwain), Crushed Black Pepper, Rock Salt, Turmeric.",
    allergens: "Fried in Groundnut (Peanut) Oil. Made in a wheat-handling facility.",
    cartonSpecs:
      "24 x 200g Cushioned Pouches (4.8 kg net) per double-wall export carton.",
    nutritionFacts: {
      servingSize: "30g (Approx. 12 Strips)",
      energyKcal: 158,
      proteinG: "4.6g",
      carbsG: "15.1g",
      sugarG: "0.3g",
      totalFatG: "9.0g",
      saturatedFatG: "1.8g",
      sodiumMg: 195,
    },
    macroIngredients: [
      {
        label: "Crisp Besan",
        image: "/media/macro-besan.jpg",
        alt: "Coarse ground Gujarati chickpea besan flour",
      },
      {
        label: "Ajwain Seeds",
        image: "/media/heritage-sourcing.jpg",
        alt: "Hand-sorted carom and cumin seeds",
      },
      {
        label: "Pure Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "High-oleic groundnuts pressed for clean frying",
      },
    ],
    image: "/media/sku-sg-104.jpg",
    imageAlt: "Crisp golden Gujarati fafda and besan gathiya platter",
  },
  {
    id: "nhf-mc-201",
    slug: "khatta-meetha-gujarat-mixture",
    skuCode: "NHF-MC-201",
    hsnCode: "2106.90",
    name: "Khatta Meetha Gujarat Mixture",
    subCollection: "Mixtures & Chivda",
    variantColor: "#B83B2B",
    tagline:
      "Tangy-sweet symphony of crisp boondi, gathiya sticks, green peas, puffed rice, and roasted peanuts.",
    spiceLevel: "Chatpata",
    dietaryTags: ["No MSG", "No Synthetic Dyes", "Zero Palm Oil"],
    packFormats: ["200g Retail Pouch", "400g Family Pouch", "10kg Master Carton"],
    netWeightLabel: "200g / 400g",
    shelfLife: "9 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes:
      "Top-velocity ethnic grocery SKU across US, UK, Canada, and GCC retail chains.",
    ingredients:
      "Chickpea Flour Sev & Boondi, Flattened Rice (Poha), Roasted Peanuts, Green Peas, Cane Sugar, Dry Mango Powder (Amchoor), Groundnut Oil, Black Salt, Fennel.",
    allergens: "Contains Peanuts. Free from artificial tartrazine or sunset yellow dyes.",
    cartonSpecs:
      "24 x 200g Pouches (4.8 kg net) or 20 x 400g Pouches (8.0 kg net) per export master.",
    nutritionFacts: {
      servingSize: "30g (Approx. 1/2 Cup)",
      energyKcal: 152,
      proteinG: "4.1g",
      carbsG: "16.8g",
      sugarG: "3.4g",
      totalFatG: "7.8g",
      saturatedFatG: "1.5g",
      sodiumMg: 175,
    },
    macroIngredients: [
      {
        label: "Crisp Besan",
        image: "/media/macro-besan.jpg",
        alt: "Golden chickpea flour for sev and boondi",
      },
      {
        label: "Roasted Peanuts",
        image: "/media/sku-rt-405.jpg",
        alt: "Crunchy roasted red-skin peanuts",
      },
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Amchoor, fennel, and tangy spice blend",
      },
    ],
    image: "/media/sku-mc-201.jpg",
    imageAlt: "Colorful Khatta Meetha Gujarat mixture with peanuts, peas, and sev",
    featured: true,
  },
  {
    id: "nhf-mc-205",
    slug: "crisp-poha-peanut-chivda",
    skuCode: "NHF-MC-205",
    hsnCode: "2106.90",
    name: "Crisp Poha & Peanut Chivda",
    subCollection: "Mixtures & Chivda",
    variantColor: "#B83B2B",
    tagline:
      "Lightly toasted flattened rice flakes tossed with roasted peanuts, curry leaves, and mild green chilli.",
    spiceLevel: "Chatpata",
    dietaryTags: ["Light Roasted", "Gluten-Free", "Zero Cholesterol"],
    packFormats: ["150g Retail Pouch", "350g Family Pouch", "5kg Master Carton"],
    netWeightLabel: "150g / 350g",
    shelfLife: "9 Months",
    moq: "120 kg / 12 Cartons",
    exportNotes:
      "Low-fat roasted chivda profile popular in health-forward supermarkets and HoReCa.",
    ingredients:
      "Thin Flattened Rice (Poha, 62%), Roasted Peanuts (18%), Split Roasted Bengal Gram (Dalia), Curry Leaves, Cottonseed & Groundnut Oil, Turmeric, Sugar, Rock Salt.",
    allergens: "Contains Peanuts. Naturally gluten-free.",
    cartonSpecs:
      "30 x 150g Pouches (4.5 kg net) in high-barrier nitrogen-flushed 5-ply carton.",
    nutritionFacts: {
      servingSize: "30g (Approx. 1 Cup)",
      energyKcal: 138,
      proteinG: "3.9g",
      carbsG: "18.5g",
      sugarG: "1.8g",
      totalFatG: "5.4g",
      saturatedFatG: "1.0g",
      sodiumMg: 160,
    },
    macroIngredients: [
      {
        label: "Roasted Peanuts",
        image: "/media/sku-rt-405.jpg",
        alt: "Whole roasted Gujarat peanuts",
      },
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Fennel, mustard seeds, and dried curry spices",
      },
      {
        label: "Crisp Besan",
        image: "/media/macro-besan.jpg",
        alt: "Golden chickpea pulse base",
      },
    ],
    image: "/media/sku-mc-205.jpg",
    imageAlt: "Golden spiced poha chivda topped with crunchy sev and peanuts",
  },
  {
    id: "nhf-tf-301",
    slug: "spiced-bhakarwadi-bite-rolls",
    skuCode: "NHF-TF-301",
    hsnCode: "1905.90",
    name: "Spiced Bhakarwadi Bite-Size Rolls",
    subCollection: "Traditional Farsan",
    variantColor: "#C2410C",
    tagline:
      "Flaky spiral pastry stuffed with roasted sesame, dry coconut, tamarind glaze, and Kashmiri chilli.",
    spiceLevel: "Teekha",
    dietaryTags: ["Zero Palm Oil", "No Preservatives", "Small-Batch Craft"],
    packFormats: ["200g Retail Pouch", "400g Family Pouch", "5kg Master Carton"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes:
      "Uniform bite-size calibration for retail pouches, airline catering, and gift hampers.",
    ingredients:
      "Refined Wheat Flour, Besan, Desiccated Coconut, White Sesame Seeds, Poppy Seeds, Tamarind Pulp, Cane Sugar, Kashmiri Red Chilli, Cumin, Pure Groundnut Oil.",
    allergens: "Contains Wheat (Gluten) and Sesame Seeds. Fried in Groundnut Oil.",
    cartonSpecs:
      "24 x 200g Pouches (4.8 kg net) or 5 kg bulk tray-packed export master.",
    nutritionFacts: {
      servingSize: "30g (Approx. 5 Rolls)",
      energyKcal: 154,
      proteinG: "3.4g",
      carbsG: "16.2g",
      sugarG: "2.9g",
      totalFatG: "8.4g",
      saturatedFatG: "2.2g",
      sodiumMg: 190,
    },
    macroIngredients: [
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Sesame, fennel, cumin, and Kashmiri spice mix",
      },
      {
        label: "Crisp Besan",
        image: "/media/macro-besan.jpg",
        alt: "Stone-milled chickpea flour binding",
      },
      {
        label: "Pure Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "Filtered groundnut oil for clean golden crunch",
      },
    ],
    image: "/media/sku-nf-205.jpg",
    imageAlt: "Crisp golden spiral bhakarwadi pinwheel rolls on stone surface",
    featured: true,
  },
  {
    id: "nhf-tf-306",
    slug: "jeera-sesame-crisp-chakli",
    skuCode: "NHF-TF-306",
    hsnCode: "1905.90",
    name: "Jeera & Sesame Crisp Chakli",
    subCollection: "Traditional Farsan",
    variantColor: "#C2410C",
    tagline:
      "Hand-extruded rice and urad-dal spirals studded with roasted white sesame and Unjha cumin.",
    spiceLevel: "Chatpata",
    dietaryTags: ["Gluten-Free", "Zero Palm Oil", "Festive Favorite"],
    packFormats: ["200g Retail Pouch", "400g Family Pouch", "5kg Master Carton"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months",
    moq: "120 kg / 12 Cartons",
    exportNotes:
      "Packed in rigid inner blister trays inside nitrogen pouches to prevent spiral breakage.",
    ingredients:
      "Rice Flour (58%), Black Gram (Urad Dal) Flour, Besan, White Sesame Seeds, Unjha Cumin, Carom Seeds, Pure Groundnut Oil, Hing, Iodized Salt.",
    allergens: "Contains Sesame Seeds. Fried in Groundnut Oil. Naturally gluten-free.",
    cartonSpecs:
      "20 x 200g Tray-Protected Pouches (4.0 kg net) per 5-ply master carton.",
    nutritionFacts: {
      servingSize: "30g (Approx. 2 Spirals)",
      energyKcal: 149,
      proteinG: "3.2g",
      carbsG: "17.4g",
      sugarG: "0.2g",
      totalFatG: "7.5g",
      saturatedFatG: "1.6g",
      sodiumMg: 170,
    },
    macroIngredients: [
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Roasted cumin, sesame, and carom seeds",
      },
      {
        label: "Crisp Besan",
        image: "/media/macro-besan.jpg",
        alt: "Fine pulse and rice flour blend",
      },
      {
        label: "Pure Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "Clean single-origin groundnut oil",
      },
    ],
    image: "/media/sku-tf-306.jpg",
    imageAlt: "Golden extruded crisp chakli spirals studded with sesame seeds",
  },
  {
    id: "nhf-rt-401",
    slug: "crispy-moong-dal-curry-leaf",
    skuCode: "NHF-RT-401",
    hsnCode: "2008.19",
    name: "Crispy Moong Dal & Curry Leaf",
    subCollection: "Roasted & Tea-Time",
    variantColor: "#3D5A45",
    tagline:
      "Dehusked split yellow mung lentils tumbled with crisped curry leaves, rock salt, and white pepper.",
    spiceLevel: "Mild",
    dietaryTags: ["High Protein", "Gluten-Free", "Zero Palm Oil"],
    packFormats: ["100g Retail Pouch", "200g Retail Pouch", "10kg Master Carton"],
    netWeightLabel: "100g / 200g",
    shelfLife: "9 Months",
    moq: "120 kg / 12 Cartons",
    exportNotes:
      "Naturally high-protein savory snack suited for both ethnic and mainstream health aisles.",
    ingredients:
      "Split Yellow Mung Lentils (78%), Pure Groundnut Oil, Fresh Crisped Curry Leaves, Himalayan Rock Salt, Malabar White Pepper.",
    allergens: "Fried in Groundnut (Peanut) Oil. Naturally gluten-free & vegan.",
    cartonSpecs:
      "30 x 200g Nitrogen Pouches (6.0 kg net) or 50 x 100g Pouches per master carton.",
    nutritionFacts: {
      servingSize: "30g (Approx. 3 Tbsp)",
      energyKcal: 146,
      proteinG: "6.4g",
      carbsG: "14.8g",
      sugarG: "0.5g",
      totalFatG: "6.9g",
      saturatedFatG: "1.4g",
      sodiumMg: 165,
    },
    macroIngredients: [
      {
        label: "Crisp Lentils",
        image: "/media/sku-nf-209.jpg",
        alt: "Split yellow moong lentils with crisp curry leaves",
      },
      {
        label: "Pure Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "Filtered Gujarat peanut oil",
      },
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Malabar pepper and dried aromatic herbs",
      },
    ],
    image: "/media/sku-nf-209.jpg",
    imageAlt: "Golden fried yellow moong dal tumbled with green curry leaves",
    featured: true,
  },
  {
    id: "nhf-rt-405",
    slug: "roasted-black-pepper-peanuts",
    skuCode: "NHF-RT-405",
    hsnCode: "2008.11",
    name: "Roasted Black-Pepper Sing Peanuts",
    subCollection: "Roasted & Tea-Time",
    variantColor: "#3D5A45",
    tagline:
      "Dry-roasted Saurashtra bold red-skin peanuts cured in lemon, black rock salt, and cracked pepper.",
    spiceLevel: "Chatpata",
    dietaryTags: ["Dry-Roasted", "Zero Added Oil", "Keto-Friendly"],
    packFormats: ["150g Retail Pouch", "300g Family Pouch", "10kg Master Carton"],
    netWeightLabel: "150g / 300g",
    shelfLife: "9 Months",
    moq: "150 kg / 15 Cartons",
    exportNotes:
      "Aflatoxin-screened batch COA included; zero-oil dry-roast appeal for airline & retail buyers.",
    ingredients:
      "Bold Saurashtra Red-Skin Peanuts (95%), Concentrated Lemon Juice, Cracked Malabar Black Pepper, Kala Namak (Black Salt).",
    allergens: "Contains Peanuts. Free from added oils, gluten, and preservatives.",
    cartonSpecs:
      "24 x 300g Vacuum-Flushed Pouches (7.2 kg net) or 2 x 5kg bulk foil liners.",
    nutritionFacts: {
      servingSize: "30g (Approx. 1 Handful)",
      energyKcal: 174,
      proteinG: "7.8g",
      carbsG: "5.2g",
      sugarG: "1.1g",
      totalFatG: "14.1g",
      saturatedFatG: "2.1g",
      sodiumMg: 145,
    },
    macroIngredients: [
      {
        label: "Saurashtra Peanuts",
        image: "/media/sku-rt-405.jpg",
        alt: "Bold dry-roasted red-skin peanuts",
      },
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Cracked Malabar black pepper and rock salt",
      },
      {
        label: "Clean Processing",
        image: "/media/facility-roasting.jpg",
        alt: "Temperature-controlled stainless roasting drums",
      },
    ],
    image: "/media/sku-rt-405.jpg",
    imageAlt: "Bowl of dry-roasted Indian red-skin sing peanuts",
  },
];
