import { CatalogSku, SKU_CATEGORIES, SkuCategory } from "../data/catalog";

export type CategoryFilter = "All" | SkuCategory;

export type PackFormatFilter =
  | "All Formats"
  | "Retail Pouch"
  | "PET Jar"
  | "Master Carton";

export const ALL_FILTER: CategoryFilter = "All";

export const PACK_FORMAT_FILTERS: PackFormatFilter[] = [
  "All Formats",
  "Retail Pouch",
  "PET Jar",
  "Master Carton",
];

const CATEGORY_ALIASES: Record<string, SkuCategory> = {
  mukhwas: "Mukhwas & Digestives",
  "mukhwas & digestives": "Mukhwas & Digestives",
  namkeen: "Namkeen & Farsan",
  "namkeen & farsan": "Namkeen & Farsan",
  spices: "Spices & Premixes",
  "spices & premixes": "Spices & Premixes",
};

export function filterSkusByCategory(
  skus: CatalogSku[],
  category: CategoryFilter
): CatalogSku[] {
  if (category === ALL_FILTER) {
    return skus;
  }
  return skus.filter((sku) => sku.category === category);
}

export function matchesPackFormat(
  sku: CatalogSku,
  packFormat: PackFormatFilter
): boolean {
  if (packFormat === "All Formats") return true;
  const joined = sku.packFormats.join(" ").toLowerCase();
  if (packFormat === "Retail Pouch") {
    return joined.includes("pouch") || joined.includes("sachet") || joined.includes("carton");
  }
  if (packFormat === "PET Jar") {
    return joined.includes("pet jar") || joined.includes("jar");
  }
  if (packFormat === "Master Carton") {
    return (
      joined.includes("master carton") ||
      joined.includes("bulk") ||
      joined.includes("laminated bag")
    );
  }
  return true;
}

export function filterSkus(params: {
  skus: CatalogSku[];
  category: CategoryFilter;
  packFormat?: PackFormatFilter;
  query?: string;
}): CatalogSku[] {
  const { skus, category, packFormat = "All Formats", query = "" } = params;
  const needle = query.trim().toLowerCase();

  return skus.filter((sku) => {
    if (category !== ALL_FILTER && sku.category !== category) {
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
      sku.category,
      sku.profileNote,
      sku.ingredients,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export function parseCategoryFromSearch(search: string): CategoryFilter {
  const params = new URLSearchParams(search);
  const raw = params.get("category");
  if (!raw) return ALL_FILTER;
  const normalized = raw.trim().toLowerCase();
  if (CATEGORY_ALIASES[normalized]) {
    return CATEGORY_ALIASES[normalized];
  }
  const exact = SKU_CATEGORIES.find(
    (category) => category.toLowerCase() === normalized
  );
  return exact ?? ALL_FILTER;
}

export function buildPortalUrl(
  origin: string,
  pathname: string,
  category: CategoryFilter,
  includeCategory: boolean
): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const cleanPath = pathname === "/" ? "" : pathname;
  const baseUrl = `${cleanOrigin}${cleanPath}`;
  if (!includeCategory || category === ALL_FILTER) {
    return baseUrl;
  }
  const targetPath = pathname === "/" ? "/products" : cleanPath;
  const params = new URLSearchParams({ category });
  return `${cleanOrigin}${targetPath}?${params.toString()}`;
}
