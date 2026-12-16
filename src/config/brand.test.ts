import { describe, expect, it } from "vitest";
import { BRAND_CONFIG } from "./brand";
import { CATALOG_SKUS, SUB_COLLECTIONS } from "../data/catalog";

describe("Narmada Heritage Foods consumer FMCG brand and catalog integrity", () => {
  it("contains consumer brand identity, 4 sub-collections, quick-commerce channels, and FAQs", () => {
    expect(BRAND_CONFIG.brandName).toBe("Narmada Heritage Foods");
    expect(BRAND_CONFIG.accentColor).toBe("#9B111E");
    expect(BRAND_CONFIG.subCollections).toHaveLength(4);
    expect(BRAND_CONFIG.qualityComparison.rows).toHaveLength(5);

    const qcIds = BRAND_CONFIG.quickCommerce.map((c) => c.id);
    expect(qcIds).toContain("blinkit");
    expect(qcIds).toContain("zepto");
    expect(qcIds).toContain("instamart");
    expect(qcIds).toContain("zomato");

    expect(BRAND_CONFIG.socialGallery.tiles).toHaveLength(4);
    expect(BRAND_CONFIG.socialGallery.reviews.length).toBeGreaterThanOrEqual(3);
    expect(BRAND_CONFIG.faqs.length).toBeGreaterThanOrEqual(5);
    expect(BRAND_CONFIG.storeLocations.length).toBeGreaterThanOrEqual(4);
  });

  it("contains only Namkeen & Farsan SKUs across the 4 sub-collections with zero B2B clutter", () => {
    expect(CATALOG_SKUS).toHaveLength(8);

    const validCollections = new Set<string>(SUB_COLLECTIONS);
    for (const sku of CATALOG_SKUS) {
      expect(validCollections.has(sku.subCollection)).toBe(true);
      expect(sku.slug.length).toBeGreaterThan(3);
      expect(sku.image.startsWith("/media/")).toBe(true);
      expect(sku.macroIngredients).toHaveLength(3);
      expect(sku.nutritionFacts.energyKcal).toBeGreaterThan(0);
      expect(sku.packFormats.every((p) => !p.toLowerCase().includes("carton"))).toBe(true);
    }
  });
});
