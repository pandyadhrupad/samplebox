import { CatalogSku, SKU_CATEGORIES, SkuCategory } from "../data/catalog";

export type CategoryFilter = "All" | SkuCategory;

export const ALL_FILTER: CategoryFilter = "All";

export function filterSkusByCategory(
  skus: CatalogSku[],
  category: CategoryFilter
): CatalogSku[] {
  if (category === ALL_FILTER) {
    return skus;
  }
  return skus.filter((sku) => sku.category === category);
}

export function parseCategoryFromSearch(search: string): CategoryFilter {
  const params = new URLSearchParams(search);
  const raw = params.get("category");
  if (!raw) return ALL_FILTER;
  const match = SKU_CATEGORIES.find(
    (category) => category.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? ALL_FILTER;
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
  const params = new URLSearchParams({ category });
  return `${baseUrl}?${params.toString()}`;
}
