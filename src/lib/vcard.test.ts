import { describe, expect, it } from "vitest";
import { BRAND_CONFIG } from "../config/brand";
import { buildVCardPayload } from "./vcard";

describe("vcard payload", () => {
  it("generates valid vCard 3.0 fields for the configured exporter", () => {
    const vcf = buildVCardPayload(BRAND_CONFIG, "https://samplebox.vercel.app");
    expect(vcf).toContain("BEGIN:VCARD");
    expect(vcf).toContain("VERSION:3.0");
    expect(vcf).toContain("ORG:Narmada Heritage Foods");
    expect(vcf).toContain("TEL;TYPE=WORK,VOICE:+919825000000");
    expect(vcf).toContain("EMAIL;TYPE=WORK:exports@narmadaheritage.example");
    expect(vcf).toContain("URL:https://samplebox.vercel.app");
    expect(vcf).toContain("END:VCARD");
  });
});
