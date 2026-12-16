import { describe, expect, it } from "vitest";
import { CATALOG_SKUS } from "../data/catalog";
import {
  ALL_FILTER,
  buildPortalUrl,
  filterSkus,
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

  it("parses full category names and short query aliases case-insensitively", () => {
    expect(parseCategoryFromSearch("?category=Namkeen+%26+Farsan")).toBe(
      "Namkeen & Farsan"
    );
    expect(parseCategoryFromSearch("?category=spices+%26+premixes")).toBe(
      "Spices & Premixes"
    );
    expect(parseCategoryFromSearch("?category=mukhwas")).toBe(
      "Mukhwas & Digestives"
    );
    expect(parseCategoryFromSearch("?category=namkeen")).toBe(
      "Namkeen & Farsan"
    );
    expect(parseCategoryFromSearch("?category=spices")).toBe(
      "Spices & Premixes"
    );
    expect(parseCategoryFromSearch("?category=unknown")).toBe(ALL_FILTER);
    expect(parseCategoryFromSearch("")).toBe(ALL_FILTER);
  });

  it("filters simultaneously by category, pack format, and search query", () => {
    const petJars = filterSkus({
      skus: CATALOG_SKUS,
      category: "Mukhwas & Digestives",
      packFormat: "PET Jar",
      query: "banarasi",
    });
    expect(petJars).toHaveLength(1);
    expect(petJars[0].skuCode).toBe("NHF-MK-104");

    const byHsn = filterSkus({
      skus: CATALOG_SKUS,
      category: ALL_FILTER,
      packFormat: "Master Carton",
      query: "09109100",
    });
    expect(byHsn).toHaveLength(1);
    expect(byHsn[0].skuCode).toBe("NHF-SP-301");
  });

  it("builds Booth QR portal URL targeting /products when category filter is active", () => {
    expect(
      buildPortalUrl("https://samplebox-two.vercel.app/", "/", "Spices & Premixes", false)
    ).toBe("https://samplebox-two.vercel.app");

    expect(
      buildPortalUrl("https://samplebox-two.vercel.app", "/products", "Spices & Premixes", true)
    ).toBe("https://samplebox-two.vercel.app/products?category=Spices+%26+Premixes");

    expect(
      buildPortalUrl("https://samplebox-two.vercel.app", "/", ALL_FILTER, true)
    ).toBe("https://samplebox-two.vercel.app");
  });
});
