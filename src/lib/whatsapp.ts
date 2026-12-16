import { CatalogSku } from "../data/catalog";

export type BuyerType =
  | "Domestic Distributor"
  | "Super Stockist"
  | "International Importer"
  | "Private Label / OEM";

export const BUYER_TYPES: BuyerType[] = [
  "Domestic Distributor",
  "Super Stockist",
  "International Importer",
  "Private Label / OEM",
];

export interface InquiryFormValues {
  buyerName: string;
  companyName: string;
  cityCountry: string;
  buyerType: BuyerType;
  sampleNote?: string;
}

export interface InquiryValidationErrors {
  buyerName?: string;
  companyName?: string;
  cityCountry?: string;
  selectedSkus?: string;
}

export function validateInquiryForm(
  values: InquiryFormValues,
  selectedCount: number
): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  if (!values.buyerName.trim()) {
    errors.buyerName = "Buyer name is required.";
  }
  if (!values.companyName.trim()) {
    errors.companyName = "Company or firm name is required.";
  }
  if (!values.cityCountry.trim()) {
    errors.cityCountry = "City and country are required.";
  }
  if (selectedCount < 1) {
    errors.selectedSkus = "Select at least one SKU to send an inquiry.";
  }
  return errors;
}

export function formatWhatsAppInquiryText(params: {
  brandName: string;
  form: InquiryFormValues;
  skus: CatalogSku[];
  timestamp?: string;
}): string {
  const { brandName, form, skus, timestamp = new Date().toISOString() } = params;

  const skuLines = skus.map(
    (sku) =>
      `- [${sku.skuCode}] ${sku.name} (${sku.packFormats.join(", ")})`
  );

  const noteLine = form.sampleNote?.trim() ? form.sampleNote.trim() : "None";

  return [
    `SAMPLE BOX INQUIRY — ${brandName}`,
    "----------------------------------------",
    `Buyer: ${form.buyerName.trim()}`,
    `Firm: ${form.companyName.trim()}`,
    `Location: ${form.cityCountry.trim()}`,
    `Buyer Type: ${form.buyerType}`,
    "",
    `Requested Samples (${skus.length}):`,
    ...skuLines,
    "",
    `Notes: ${noteLine}`,
    `Logged: ${timestamp}`,
  ].join("\n");
}

export function buildWhatsAppUrl(params: {
  whatsappNumber: string;
  brandName: string;
  form: InquiryFormValues;
  skus: CatalogSku[];
  timestamp?: string;
}): string {
  const digitsOnly = params.whatsappNumber.replace(/[^\d]/g, "");
  const message = formatWhatsAppInquiryText({
    brandName: params.brandName,
    form: params.form,
    skus: params.skus,
    timestamp: params.timestamp,
  });
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
