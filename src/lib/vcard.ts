import { BrandConfig } from "../config/brand";

function escapeVCardText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function buildVCardPayload(
  brand: BrandConfig,
  portalUrl?: string
): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCardText(`${brand.brandName} — ${brand.contactPerson}`)}`,
    `ORG:${escapeVCardText(brand.brandName)}`,
    `TITLE:${escapeVCardText(brand.contactTitle)}`,
    `TEL;TYPE=WORK,VOICE:+${brand.whatsappNumber.replace(/[^\d]/g, "")}`,
    `EMAIL;TYPE=WORK:${brand.contactEmail}`,
    `ADR;TYPE=WORK:;;${escapeVCardText(brand.streetAddress)};${escapeVCardText(brand.cityRegion)};;;${escapeVCardText(brand.country)}`,
    `NOTE:${escapeVCardText(`${brand.boothLabel} | ${brand.complianceItems.join(" • ")}`)}`,
  ];

  if (portalUrl) {
    lines.push(`URL:${portalUrl}`);
  }

  lines.push("END:VCARD");
  return `${lines.join("\r\n")}\r\n`;
}

export function downloadBrandVCard(
  brand: BrandConfig,
  portalUrl?: string
): void {
  const payload = buildVCardPayload(brand, portalUrl);
  const blob = new Blob([payload], { type: "text/vcard;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);
  const slug = brand.brandName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = `${slug || "exporter"}-contact.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}
