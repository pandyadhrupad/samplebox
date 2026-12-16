import { describe, expect, it } from "vitest";
import { BRAND_CONFIG } from "./brand";
import { CATALOG_SKUS, SUB_COLLECTIONS } from "../data/catalog";

describe("white-label CPG namkeen brand and snacks-only catalog integrity", () => {
  it("preserves core white-label identity, 4 sub-collections, and footer credit", () => {
    expect(BRAND_CONFIG.brandName).toBe("Narmada Heritage Foods");
    expect(BRAND_CONFIG.whatsappNumber).toMatch(/^\d{10,15}$/);
    expect(BRAND_CONFIG.complianceItems.length).toBeGreaterThanOrEqual(4);
    expect(BRAND_CONFIG.agencyCredit).toBe(
      "B2B Trade Portal Demo • Built by KushLuv.site"
    );
    expect(BRAND_CONFIG.subCollections).toHaveLength(4);
    expect(BRAND_CONFIG.qualityComparison.rows.length).toBeGreaterThanOrEqual(5);
    expect(BRAND_CONFIG.about.stages).toHaveLength(4);
    expect(BRAND_CONFIG.locations).toHaveLength(3);
  });

  it("contains only Namkeen & Farsan SKUs across the 4 sub-collections", () => {
    expect(CATALOG_SKUS).toHaveLength(8);

    const validCollections = new Set<string>(SUB_COLLECTIONS);
    for (const sku of CATALOG_SKUS) {
      expect(validCollections.has(sku.subCollection)).toBe(true);
      expect(sku.slug.length).toBeGreaterThan(3);
      expect(sku.hsnCode).toMatch(/^\d{4}\.\d{2}$/);
      expect(sku.image.startsWith("/media/")).toBe(true);
      expect(sku.macroIngredients).toHaveLength(3);
      expect(sku.nutritionFacts.energyKcal).toBeGreaterThan(0);
      expect(sku.name.toLowerCase()).not.toContain("mukhwas");
      expect(sku.name.toLowerCase()).not.toContain("chai");
      expect(sku.name.toLowerCase()).not.toContain("garam masala");
    }
  });
});
