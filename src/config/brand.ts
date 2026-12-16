export interface OemSpecItem {
  label: string;
  detail: string;
}

export interface OemSpecSection {
  title: string;
  items: OemSpecItem[];
}

export interface BrandConfig {
  brandName: string;
  origin: string;
  tagline: string;
  whatsappNumber: string;
  contactEmail: string;
  contactPerson: string;
  contactTitle: string;
  streetAddress: string;
  cityRegion: string;
  country: string;
  boothLabel: string;
  accentColor: string;
  complianceItems: string[];
  oemSpecs: {
    leadNote: string;
    sections: OemSpecSection[];
  };
  agencyCredit: string;
  agencyUrl: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: "Narmada Heritage Foods",
  origin: "Vadodara, Gujarat • India",
  tagline:
    "Export-grade Indian mukhwas, traditional namkeen, and regional spice blends packed for global retail and private-label distribution.",
  // Demo WhatsApp number (replace with client's live trade desk number in production)
  whatsappNumber: "919825000000",
  contactEmail: "exports@narmadaheritage.example",
  contactPerson: "Export Trade Desk",
  contactTitle: "B2B & Private Label Exports",
  streetAddress: "Plot 42, Makarpura GIDC",
  cityRegion: "Vadodara, Gujarat",
  country: "India",
  boothLabel: "Expo Trade Desk • Hall B",
  accentColor: "#1E3F32",
  complianceItems: [
    "FSSAI Certified",
    "ISO 22000 & HACCP",
    "Export-Ready",
    "OEM / Private Label",
  ],
  oemSpecs: {
    leadNote:
      "All catalog SKUs are available under Narmada Heritage Foods branding or custom OEM / private-label packaging tailored to destination import regulations.",
    sections: [
      {
        title: "Packaging Formats",
        items: [
          {
            label: "Retail Pouches",
            detail:
              "Nitrogen-flushed 3-layer metalized stand-up pouches (50g, 100g, 200g, 400g) with matte or kraft finish.",
          },
          {
            label: "Food-Grade PET Jars",
            detail:
              "Induction-sealed clear PET jars (200g, 250g, 500g) suited for mukhwas and dry-roasted digestives.",
          },
          {
            label: "Bulk & HoReCa Tins",
            detail:
              "Vacuum-sealed inner liners inside 5kg & 10kg laminated tins or 5-ply export master cartons.",
          },
        ],
      },
      {
        title: "Container & MOQ Terms",
        items: [
          {
            label: "Trial & LCL Orders",
            detail:
              "Mixed-SKU palletized air or LCL sea consignments starting from 10 master cartons per SKU.",
          },
          {
            label: "FCL Consolidation",
            detail:
              "20ft and 40ft High-Cube container loading from Mundra or Nhava Sheva (JNPT) on FOB / CIF terms.",
          },
          {
            label: "Private-Label Lead Time",
            detail:
              "21–28 days for custom printed cylinders/labels after artwork sign-off; neutral pouches ship in 10 days.",
          },
        ],
      },
      {
        title: "Certification & Lab Readiness",
        items: [
          {
            label: "Batch Documentation",
            detail:
              "Certificate of Analysis (COA), Phytosanitary Certificate, Non-GMO declaration, and Certificate of Origin.",
          },
          {
            label: "Destination Labeling",
            detail:
              "Nutritional panels, allergen callouts, and barcode formatting aligned with US FDA, EU, UK, and GCC norms.",
          },
          {
            label: "Shelf-Life Validation",
            detail:
              "Accelerated stability and moisture-barrier testing conducted per batch prior to container stuffing.",
          },
        ],
      },
    ],
  },
  agencyCredit: "B2B Trade Portal Demo • Built by KushLav Technologies",  agencyUrl: "https://kushlav.site",
};
