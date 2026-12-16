import { CatalogSku, SUB_COLLECTIONS, SubCollection } from "../data/catalog";

export type CollectionFilter = "All" | SubCollection;

export type PackFormatFilter = "All Formats" | "Retail Pouch" | "Master Carton";

export const ALL_FILTER: CollectionFilter = "All";

export const PACK_FORMAT_FILTERS: PackFormatFilter[] = [
  "All Formats",
  "Retail Pouch",
  "Master Carton",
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

export function matchesPackFormat(
  sku: CatalogSku,
  packFormat: PackFormatFilter
): boolean {
  if (packFormat === "All Formats") return true;
  const joined = sku.packFormats.join(" ").toLowerCase();
  if (packFormat === "Retail Pouch") {
    return joined.includes("pouch");
  }
  if (packFormat === "Master Carton") {
    return joined.includes("master carton");
  }
  return true;
}

export function filterSkus(params: {
  skus: CatalogSku[];
  collection: CollectionFilter;
  packFormat?: PackFormatFilter;
  query?: string;
}): CatalogSku[] {
  const { skus, collection, packFormat = "All Formats", query = "" } = params;
  const needle = query.trim().toLowerCase();

  return skus.filter((sku) => {
    if (collection !== ALL_FILTER && sku.subCollection !== collection) {
      return false;
    }
    if (!matchesPackFormat(sku, packFormat)) {
      return false;
    }
    if (!needle) {
      return true;
    }
    const haystack = [
      sku.skuCode,
      sku.hsnCode,
      sku.name,
      sku.subCollection,
      sku.tagline,
      sku.ingredients,
      ...sku.dietaryTags,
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

export function buildPortalUrl(
  origin: string,
  pathname: string,
  collection: CollectionFilter,
  includeCollection: boolean
): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const cleanPath = pathname === "/" ? "" : pathname;
  const baseUrl = `${cleanOrigin}${cleanPath}`;
  if (!includeCollection || collection === ALL_FILTER) {
    return baseUrl;
  }
  const targetPath = pathname === "/products" ? "/products" : "/products";
  const params = new URLSearchParams({ collection });
  return `${cleanOrigin}${targetPath}?${params.toString()}`;
}
