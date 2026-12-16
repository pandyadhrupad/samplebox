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
  "Sev & Gathiya": "#E29A21",
  "Mixtures & Chivda": "#9B111E",
  "Traditional Farsan": "#C85A17",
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
  name: string;
  subCollection: SubCollection;
  variantColor: string;
  tagline: string;
  spiceLevel: SpiceLevel;
  dietaryTags: string[];
  packFormats: string[];
  netWeightLabel: string;
  shelfLife: string;
  ingredients: string;
  allergens: string;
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
    name: "Vadodara Crisp Nylon Sev",
    subCollection: "Sev & Gathiya",
    variantColor: "#E29A21",
    tagline:
      "Ultra-fine gram-flour vermicelli fried in 100% pure groundnut oil with mild turmeric and natural hing.",
    spiceLevel: "Mild",
    dietaryTags: ["100% Groundnut Oil", "Gluten-Free", "No Artificial Color"],
    packFormats: ["150g Pouch", "400g Family Pack"],
    netWeightLabel: "150g / 400g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Grade-1 Chana Dal Besan (72%), Cold-Pressed Groundnut Oil (24%), Iodized Salt, Haldi (Turmeric), White Pepper, Natural Asafoetida (Hing).",
    allergens: "Cooked in pure Groundnut (Peanut) Oil. Naturally gluten-free.",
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
        label: "Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "Roasted Saurashtra groundnuts pressed for pure oil",
      },
      {
        label: "Whole Spices",
        image: "/media/heritage-sourcing.jpg",
        alt: "Sorted whole turmeric, pepper, and aromatic spices",
      },
    ],
    image: "/media/sku-nf-202.jpg",
    imageAlt: "Golden crisp Vadodara nylon sev served on ceramic plate",
    featured: true,
  },
  {
    id: "nhf-sg-104",
    slug: "gujarati-fafda-besan-gathiya",
    name: "Gujarati Fafda & Besan Gathiya",
    subCollection: "Sev & Gathiya",
    variantColor: "#E29A21",
    tagline:
      "Light, airy carom-scented besan ribbons crafted in the classic Vadodara morning farsan tradition.",
    spiceLevel: "Mild",
    dietaryTags: ["100% Groundnut Oil", "No Synthetic Dyes", "Vegan"],
    packFormats: ["200g Pouch", "400g Family Pack"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Coarse Besan (Chickpea Flour, 70%), Pure Groundnut Oil, Unjha Carom Seeds (Ajwain), Crushed Black Pepper, Rock Salt, Turmeric.",
    allergens: "Cooked in pure Groundnut (Peanut) Oil.",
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
        label: "Groundnut Oil",
        image: "/media/sku-rt-405.jpg",
        alt: "High-oleic groundnuts pressed for clean frying",
      },
    ],
    image: "/media/sku-sg-104.jpg",
    imageAlt: "Crisp golden Gujarati fafda and besan gathiya ribbons in bowl",
  },
  {
    id: "nhf-mc-201",
    slug: "khatta-meetha-gujarat-mixture",
    name: "Khatta Meetha Gujarat Mixture",
    subCollection: "Mixtures & Chivda",
    variantColor: "#9B111E",
    tagline:
      "Tangy-sweet crunch of crisp boondi, gathiya sticks, green peas, puffed rice, and roasted peanuts.",
    spiceLevel: "Chatpata",
    dietaryTags: ["No MSG", "Zero Artificial Colors", "100% Groundnut Oil"],
    packFormats: ["200g Pouch", "400g Family Pack"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Chickpea Flour Sev & Boondi, Flattened Rice (Poha), Roasted Peanuts, Green Peas, Cane Sugar, Dry Mango Powder (Amchoor), Groundnut Oil, Black Salt, Fennel.",
    allergens: "Contains Peanuts. Free from artificial colors or flavor enhancers.",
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
    name: "Crisp Poha & Peanut Chivda",
    subCollection: "Mixtures & Chivda",
    variantColor: "#9B111E",
    tagline:
      "Lightly toasted flattened rice flakes tossed with roasted peanuts, curry leaves, and mild green chilli.",
    spiceLevel: "Chatpata",
    dietaryTags: ["Small-Batch Roasted", "Gluten-Free", "Zero Palm Oil"],
    packFormats: ["150g Pouch", "350g Family Pack"],
    netWeightLabel: "150g / 350g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Thin Flattened Rice (Poha, 62%), Roasted Peanuts (18%), Split Roasted Bengal Gram (Dalia), Curry Leaves, Pure Groundnut Oil, Turmeric, Cane Sugar, Rock Salt.",
    allergens: "Contains Peanuts. Naturally gluten-free.",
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
    imageAlt: "Golden spiced poha chivda with crunchy peanuts and curry leaves",
  },
  {
    id: "nhf-tf-301",
    slug: "spiced-bhakarwadi-bite-rolls",
    name: "Spiced Bhakarwadi Bite-Size Rolls",
    subCollection: "Traditional Farsan",
    variantColor: "#C85A17",
    tagline:
      "Flaky spiral pastry stuffed with roasted sesame, dry coconut, tamarind glaze, and Kashmiri chilli.",
    spiceLevel: "Teekha",
    dietaryTags: ["100% Groundnut Oil", "No Preservatives", "Small-Batch Craft"],
    packFormats: ["200g Pouch", "400g Family Pack"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Wheat Flour, Besan, Desiccated Coconut, White Sesame Seeds, Poppy Seeds, Tamarind Pulp, Cane Sugar, Kashmiri Red Chilli, Cumin, Pure Groundnut Oil.",
    allergens: "Contains Wheat (Gluten) and Sesame Seeds. Cooked in Groundnut Oil.",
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
        label: "Groundnut Oil",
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
    name: "Jeera & Sesame Crisp Chakli",
    subCollection: "Traditional Farsan",
    variantColor: "#C85A17",
    tagline:
      "Hand-extruded rice and urad-dal spirals studded with roasted white sesame and Unjha cumin.",
    spiceLevel: "Chatpata",
    dietaryTags: ["Gluten-Free", "100% Groundnut Oil", "Festive Favorite"],
    packFormats: ["200g Pouch", "400g Family Pack"],
    netWeightLabel: "200g / 400g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Rice Flour (58%), Black Gram (Urad Dal) Flour, Besan, White Sesame Seeds, Unjha Cumin, Carom Seeds, Pure Groundnut Oil, Hing, Iodized Salt.",
    allergens: "Contains Sesame Seeds. Cooked in Groundnut Oil. Naturally gluten-free.",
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
        label: "Groundnut Oil",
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
    name: "Crispy Moong Dal & Curry Leaf",
    subCollection: "Roasted & Tea-Time",
    variantColor: "#3D5A45",
    tagline:
      "Dehusked split yellow mung lentils tumbled with crisped curry leaves, rock salt, and white pepper.",
    spiceLevel: "Mild",
    dietaryTags: ["High Protein", "Gluten-Free", "Zero Palm Oil"],
    packFormats: ["100g Pouch", "200g Pouch"],
    netWeightLabel: "100g / 200g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Split Yellow Mung Lentils (78%), Pure Groundnut Oil, Fresh Crisped Curry Leaves, Himalayan Rock Salt, Malabar White Pepper.",
    allergens: "Cooked in Groundnut (Peanut) Oil. Naturally gluten-free & vegan.",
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
        label: "Groundnut Oil",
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
    name: "Roasted Black-Pepper Sing Peanuts",
    subCollection: "Roasted & Tea-Time",
    variantColor: "#3D5A45",
    tagline:
      "Dry-roasted Saurashtra bold red-skin peanuts cured in lemon, black rock salt, and cracked pepper.",
    spiceLevel: "Chatpata",
    dietaryTags: ["Small-Batch Roasted", "Zero Added Oil", "High Protein"],
    packFormats: ["150g Pouch", "300g Family Pack"],
    netWeightLabel: "150g / 300g",
    shelfLife: "6 Months Freshness",
    ingredients:
      "Bold Saurashtra Red-Skin Peanuts (95%), Concentrated Lemon Juice, Cracked Malabar Black Pepper, Kala Namak (Black Salt).",
    allergens: "Contains Peanuts. Free from added oils, gluten, and preservatives.",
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
        label: "Dry Roasting",
        image: "/media/facility-roasting.jpg",
        alt: "Temperature-controlled stainless roasting drums",
      },
    ],
    image: "/media/sku-rt-405.jpg",
    imageAlt: "Bowl of dry-roasted Indian red-skin sing peanuts",
  },
];
