import { describe, expect, it } from "vitest";
import { CATALOG_SKUS } from "../data/catalog";
import {
  ALL_FILTER,
  filterSkus,
  filterSkusByCollection,
  getSkuBySlug,
  parseCollectionFromSearch,
} from "./catalogFilter";

describe("catalogFilter (Namkeen & Farsan consumer sub-collections)", () => {
  it("returns all 8 snack SKUs when filter is All", () => {
    expect(filterSkusByCollection(CATALOG_SKUS, ALL_FILTER)).toHaveLength(8);
  });

  it("filters SKUs by exact sub-collection", () => {
    const sev = filterSkusByCollection(CATALOG_SKUS, "Sev & Gathiya");
    expect(sev).toHaveLength(2);
    expect(sev.every((sku) => sku.subCollection === "Sev & Gathiya")).toBe(true);
  });

  it("parses collection names and slug aliases case-insensitively", () => {
    expect(parseCollectionFromSearch("?collection=sev-gathiya")).toBe(
      "Sev & Gathiya"
    );
    expect(parseCollectionFromSearch("?collection=mixtures-chivda")).toBe(
      "Mixtures & Chivda"
    );
    expect(parseCollectionFromSearch("?collection=traditional-farsan")).toBe(
      "Traditional Farsan"
    );
    expect(parseCollectionFromSearch("?collection=roasted-tea-time")).toBe(
      "Roasted & Tea-Time"
    );
    expect(parseCollectionFromSearch("?collection=Sev+%26+Gathiya")).toBe(
      "Sev & Gathiya"
    );
    expect(parseCollectionFromSearch("")).toBe(ALL_FILTER);
  });

  it("filters simultaneously by sub-collection, spice level, and search query", () => {
    const matches = filterSkus({
      skus: CATALOG_SKUS,
      collection: "Traditional Farsan",
      spiceLevel: "Teekha",
      query: "bhakarwadi",
    });
    expect(matches).toHaveLength(1);
    expect(matches[0].slug).toBe("spiced-bhakarwadi-bite-rolls");

    const mildSev = filterSkus({
      skus: CATALOG_SKUS,
      collection: "Sev & Gathiya",
      spiceLevel: "Mild",
      query: "nylon sev",
    });
    expect(mildSev).toHaveLength(1);
    expect(mildSev[0].slug).toBe("vadodara-crisp-nylon-sev");
  });

  it("looks up SKU details cleanly by slug", () => {
    const sku = getSkuBySlug(CATALOG_SKUS, "vadodara-crisp-nylon-sev");
    expect(sku?.name).toBe("Vadodara Crisp Nylon Sev");
    expect(getSkuBySlug(CATALOG_SKUS, "non-existent")).toBeUndefined();
  });
});
