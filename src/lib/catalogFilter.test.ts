import { describe, expect, it } from "vitest";
import { CATALOG_SKUS } from "../data/catalog";
import {
  ALL_FILTER,
  buildPortalUrl,
  filterSkus,
  filterSkusByCollection,
  getSkuBySlug,
  parseCollectionFromSearch,
} from "./catalogFilter";

describe("catalogFilter (Namkeen & Farsan sub-collections)", () => {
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
    expect(parseCollectionFromSearch("?category=mukhwas")).toBe(ALL_FILTER);
    expect(parseCollectionFromSearch("")).toBe(ALL_FILTER);
  });

  it("filters simultaneously by sub-collection, pack format, and search query", () => {
    const matches = filterSkus({
      skus: CATALOG_SKUS,
      collection: "Traditional Farsan",
      packFormat: "Retail Pouch",
      query: "bhakarwadi",
    });
    expect(matches).toHaveLength(1);
    expect(matches[0].skuCode).toBe("NHF-TF-301");

    const byHsn = filterSkus({
      skus: CATALOG_SKUS,
      collection: ALL_FILTER,
      packFormat: "Master Carton",
      query: "2008.11",
    });
    expect(byHsn).toHaveLength(1);
    expect(byHsn[0].skuCode).toBe("NHF-RT-405");
  });

  it("looks up SKU details cleanly by slug", () => {
    const sku = getSkuBySlug(CATALOG_SKUS, "vadodara-crisp-nylon-sev");
    expect(sku?.skuCode).toBe("NHF-SG-101");
    expect(getSkuBySlug(CATALOG_SKUS, "non-existent")).toBeUndefined();
  });

  it("builds Booth QR portal URL targeting /products when collection filter is active", () => {
    expect(
      buildPortalUrl(
        "https://samplebox-two.vercel.app/",
        "/",
        "Sev & Gathiya",
        false
      )
    ).toBe("https://samplebox-two.vercel.app");

    expect(
      buildPortalUrl(
        "https://samplebox-two.vercel.app",
        "/products",
        "Mixtures & Chivda",
        true
      )
    ).toBe(
      "https://samplebox-two.vercel.app/products?collection=Mixtures+%26+Chivda"
    );

    expect(
      buildPortalUrl("https://samplebox-two.vercel.app", "/", ALL_FILTER, true)
    ).toBe("https://samplebox-two.vercel.app");
  });
});
