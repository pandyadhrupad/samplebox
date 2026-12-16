import { CatalogSku, SpiceLevel, SUB_COLLECTIONS, SubCollection } from "../data/catalog";

export type CollectionFilter = "All" | SubCollection;

export type SpiceFilter = "All Spice Levels" | SpiceLevel;

export const ALL_FILTER: CollectionFilter = "All";

export const SPICE_FILTERS: SpiceFilter[] = [
  "All Spice Levels",
  "Mild",
  "Chatpata",
  "Teekha",
];

const COLLECTION_ALIASES: Record<string, SubCollection> = {
  "sev-gathiya": "Sev & Gathiya",
  sev: "Sev & Gathiya",
  gathiya: "Sev & Gathiya",
  "sev & gathiya": "Sev & Gathiya",
  "mixtures-chivda": "Mixtures & Chivda",
  mixtures: "Mixtures & Chivda",
  chivda: "Mixtures & Chivda",
  "mixtures & chivda": "Mixtures & Chivda",
  "traditional-farsan": "Traditional Farsan",
  farsan: "Traditional Farsan",
  "traditional farsan": "Traditional Farsan",
  "roasted-tea-time": "Roasted & Tea-Time",
  roasted: "Roasted & Tea-Time",
  "tea-time": "Roasted & Tea-Time",
  "roasted & tea-time": "Roasted & Tea-Time",
};

export function filterSkusByCollection(
  skus: CatalogSku[],
  collection: CollectionFilter
): CatalogSku[] {
  if (collection === ALL_FILTER) {
    return skus;
  }
  return skus.filter((sku) => sku.subCollection === collection);
}

export function filterSkus(params: {
  skus: CatalogSku[];
  collection: CollectionFilter;
  spiceLevel?: SpiceFilter;
  query?: string;
}): CatalogSku[] {
  const { skus, collection, spiceLevel = "All Spice Levels", query = "" } = params;
  const needle = query.trim().toLowerCase();

  return skus.filter((sku) => {
    if (collection !== ALL_FILTER && sku.subCollection !== collection) {
      return false;
    }
    if (spiceLevel !== "All Spice Levels" && sku.spiceLevel !== spiceLevel) {
      return false;
    }
    if (!needle) {
      return true;
    }
    const haystack = [
      sku.name,
      sku.subCollection,
      sku.tagline,
      sku.ingredients,
      ...sku.dietaryTags,
      ...sku.packFormats,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export function parseCollectionFromSearch(search: string): CollectionFilter {
  const params = new URLSearchParams(search);
  const raw = params.get("collection") ?? params.get("category");
  if (!raw) return ALL_FILTER;
  const normalized = raw.trim().toLowerCase();
  if (COLLECTION_ALIASES[normalized]) {
    return COLLECTION_ALIASES[normalized];
  }
  const exact = SUB_COLLECTIONS.find(
    (col) => col.toLowerCase() === normalized
  );
  return exact ?? ALL_FILTER;
}

export function getSkuBySlug(
  skus: CatalogSku[],
  slug: string | undefined
): CatalogSku | undefined {
  if (!slug) return undefined;
  return skus.find((sku) => sku.slug === slug);
}
