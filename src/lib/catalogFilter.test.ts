import { describe, expect, it } from "vitest";
import { CATALOG_SKUS } from "../data/catalog";
import {
  ALL_FILTER,
  buildPortalUrl,
  filterSkusByCategory,
  parseCategoryFromSearch,
} from "./catalogFilter";

describe("catalogFilter", () => {
  it("returns all SKUs when filter is All", () => {
    expect(filterSkusByCategory(CATALOG_SKUS, ALL_FILTER)).toHaveLength(
      CATALOG_SKUS.length
    );
  });

  it("filters SKUs by exact category", () => {
    const mukhwas = filterSkusByCategory(CATALOG_SKUS, "Mukhwas & Digestives");
    expect(mukhwas.length).toBe(3);
    expect(
      mukhwas.every((sku) => sku.category === "Mukhwas & Digestives")
    ).toBe(true);
  });

  it("parses valid category query parameters case-insensitively and ignores invalid ones", () => {
    expect(parseCategoryFromSearch("?category=Namkeen+%26+Farsan")).toBe(
      "Namkeen & Farsan"
    );
    expect(parseCategoryFromSearch("?category=spices+%26+premixes")).toBe(
      "Spices & Premixes"
    );
    expect(parseCategoryFromSearch("?category=unknown")).toBe(ALL_FILTER);
    expect(parseCategoryFromSearch("")).toBe(ALL_FILTER);
  });

  it("builds Booth QR portal URL with optional category query param", () => {
    expect(
      buildPortalUrl("https://samplebox.vercel.app/", "/", "Spices & Premixes", false)
    ).toBe("https://samplebox.vercel.app");

    expect(
      buildPortalUrl("https://samplebox.vercel.app", "/", "Spices & Premixes", true)
    ).toBe("https://samplebox.vercel.app?category=Spices+%26+Premixes");

    expect(
      buildPortalUrl("https://samplebox.vercel.app", "/", ALL_FILTER, true)
    ).toBe("https://samplebox.vercel.app");
  });
});
