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

  it("formats a structured plain-text trade inquiry and encodes wa.me URL", () => {
    const selected = [CATALOG_SKUS[0], CATALOG_SKUS[3]];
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
      timestamp: "2026-12-16T14:00:00.000Z",
    });

    expect(text).toContain("SAMPLE BOX INQUIRY — Narmada Heritage Foods");
    expect(text).toContain("Buyer: Priya Shah");
    expect(text).toContain("Firm: Indus Fine Foods LLC");
    expect(text).toContain("Location: Dubai, UAE");
    expect(text).toContain("Requested Samples (2):");
    expect(text).toContain("[NHF-MK-101] Roasted Royal Shahi Mukhwas");
    expect(text).toContain("[NHF-NF-202] Vadodara Crisp Nylon Sev");
    expect(text).toContain("Notes: Need GCC bilingual label spec");
    expect(text).toContain("Logged: 2026-12-16T14:00:00.000Z");

    const url = buildWhatsAppUrl({
      whatsappNumber: "+91 98250-00000",
      brandName: "Narmada Heritage Foods",
      form,
      skus: selected,
      timestamp: "2026-12-16T14:00:00.000Z",
    });

    expect(url.startsWith("https://wa.me/919825000000?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toBe(text);
  });
});
