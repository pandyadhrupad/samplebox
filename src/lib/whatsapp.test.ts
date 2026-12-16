import { describe, expect, it } from "vitest";
import { CATALOG_SKUS } from "../data/catalog";
import {
  buildWhatsAppUrl,
  formatWhatsAppInquiryText,
  validateInquiryForm,
} from "./whatsapp";

describe("whatsapp inquiry formatting and validation", () => {
  it("validates required buyer fields and non-empty selection", () => {
    const errors = validateInquiryForm(
      {
        buyerName: " ",
        companyName: "",
        cityCountry: "",
        buyerType: "International Importer",
      },
      0
    );
    expect(errors.buyerName).toBeDefined();
    expect(errors.companyName).toBeDefined();
    expect(errors.cityCountry).toBeDefined();
    expect(errors.selectedSkus).toBeDefined();
  });

  it("formats a structured plain-text snack inquiry and encodes wa.me URL", () => {
    const selected = [CATALOG_SKUS[0], CATALOG_SKUS[4]];
    const form = {
      buyerName: "Priya Shah",
      companyName: "Indus Fine Foods LLC",
      cityCountry: "Dubai, UAE",
      buyerType: "International Importer" as const,
      sampleNote: "Need GCC bilingual label spec",
    };

    const text = formatWhatsAppInquiryText({
      brandName: "Narmada Heritage Foods",
      form,
      skus: selected,
      timestamp: "2026-12-17T02:00:00.000Z",
    });

    expect(text).toContain("SAMPLE BOX INQUIRY — Narmada Heritage Foods");
    expect(text).toContain("Buyer: Priya Shah");
    expect(text).toContain("Firm: Indus Fine Foods LLC");
    expect(text).toContain("Location: Dubai, UAE");
    expect(text).toContain("Requested Samples (2):");
    expect(text).toContain("[NHF-SG-101] Vadodara Crisp Nylon Sev");
    expect(text).toContain("[NHF-TF-301] Spiced Bhakarwadi Bite-Size Rolls");
    expect(text).toContain("Notes: Need GCC bilingual label spec");

    const url = buildWhatsAppUrl({
      whatsappNumber: "+91 98250-00000",
      brandName: "Narmada Heritage Foods",
      form,
      skus: selected,
      timestamp: "2026-12-17T02:00:00.000Z",
    });

    expect(url.startsWith("https://wa.me/919825000000?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toBe(text);
  });
});
