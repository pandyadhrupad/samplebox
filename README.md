# SampleBox — White-Label B2B Expo & Export Food Portal

Mobile-first **B2B Expo-to-Distributor & Export Food Portal** built as a reusable white-label demo for **KushLuv.site**, configured by default for **Narmada Heritage Foods** (`Vadodara, Gujarat • India`).

## Features

- **Editorial Export Print Aesthetic:** Warm paper palette (`#F8F7F4`), crisp ink (`#1A1A1A`), `1px` hairline rules (`#E2E0D8`), restrained botanical-green accent (`#1E3F32`), and `EB Garamond` + `Inter` typography with `tabular-nums` alignment on HSN codes, shelf life, and MOQ figures.
- **Compliance & OEM Specs Drawer:** Plain-text compliance ledger (`FSSAI Certified`, `ISO 22000 & HACCP`, `Export-Ready`, `OEM / Private Label`) paired with a slide-over drawer for packaging formats, container/MOQ terms, and certification readiness.
- **Interactive Trade SKU Catalog:** Filter by category (`Mukhwas & Digestives`, `Namkeen & Farsan`, `Spices & Premixes`) and curate a persistent Sample Box (`localStorage`).
- **One-Click WhatsApp Trade Inquiry & `.vcf` Contact Save:** Validates buyer details and generates a structured `https://wa.me/<number>?text=...` trade inquiry payload, plus downloadable vCard (`.vcf`) exporter contact details.
- **Expo Booth QR Modal:** Client-side SVG QR generator encoding `window.location.origin` with optional active category deep-linking (`?category=...`).

## White-Label Customization

Re-skin this portal for any new exporter or B2B brand in two files:

1. **`src/config/brand.ts`**
   - Update `brandName`, `origin`, `tagline`, `boothLabel`
   - Replace the demo `whatsappNumber` (`"919825000000"`) with the client's live export desk number (country code + digits, no `+`)
   - Update `contactEmail`, `contactPerson`, `streetAddress`, `cityRegion`, `country` (used in `.vcf` export)
   - Set `accentColor` (hex code, e.g., `"#1E3F32"`) — automatically injected into `--color-accent`
   - Edit `complianceItems`, `oemSpecs`, and `agencyCredit`

2. **`src/data/catalog.ts`**
   - Update `SKU_CATEGORIES` if needed and replace `CATALOG_SKUS` entries (`skuCode`, `hsnCode`, `name`, `category`, `profileNote`, `packFormats`, `shelfLife`, `moq`, `exportNotes`)

3. **`index.html`**
   - Update `<title>` and `<meta>` OpenGraph tags to match the client brand.

> **Note on Demo Data:** The default WhatsApp number (`919825000000`) and email (`exports@narmadaheritage.example`) in `src/config/brand.ts` are placeholder demo values. Compliance labels avoid fabricated license numbers.

## Local Development & Verification

```bash
npm install
npm run dev
```

Run tests, type-check, and production build:

```bash
npm test
npm run typecheck
npm run build
npm run preview
```
