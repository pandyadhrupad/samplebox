import { describe, expect, it } from "vitest";
import { BRAND_CONFIG } from "./brand";
import { CATALOG_SKUS } from "../data/catalog";

describe("white-label brand and catalog integrity", () => {
  it("preserves core white-label identity and agency credit", () => {
    expect(BRAND_CONFIG.brandName).toBe("Narmada Heritage Foods");
    expect(BRAND_CONFIG.whatsappNumber).toMatch(/^\d{10,15}$/);
    expect(BRAND_CONFIG.complianceItems.length).toBeGreaterThanOrEqual(4);
    expect(BRAND_CONFIG.agencyCredit).toContain("KushLav Technologies");
    expect(BRAND_CONFIG.categoryShowcases).toHaveLength(3);
    expect(BRAND_CONFIG.manufacturing.stages).toHaveLength(4);
    expect(BRAND_CONFIG.trade.partnerTracks).toHaveLength(4);
  });

  it("provides valid media paths, HSN codes, and featured flags on all SKUs", () => {
    expect(CATALOG_SKUS).toHaveLength(8);
    const featured = CATALOG_SKUS.filter((sku) => sku.featured);
    expect(featured.length).toBeGreaterThanOrEqual(3);

    for (const sku of CATALOG_SKUS) {
      expect(sku.hsnCode).toMatch(/^\d{8}$/);
      expect(sku.image.startsWith("/media/")).toBe(true);
      expect(sku.ingredients.length).toBeGreaterThan(10);
      expect(sku.cartonSpecs.length).toBeGreaterThan(10);
    }
  });
});
