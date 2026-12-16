# SampleBox — Multi-Page FMCG Company & B2B Export Portal

Mobile-first **FMCG Food Manufacturing & B2B Export Portal** built as a reusable white-label demo for **KushLav Technologies**, configured by default for **Narmada Heritage Foods** (`Vadodara, Gujarat • India`).

## Multi-Page Routes

- `/` — **Home:** Editorial hero with ambient culinary video & automatic low-bandwidth/reduced-motion static poster fallback, Compliance Ledger, Product Categories Showcase, Heritage & Scale metrics, Featured SKUs, and OEM Export callout.
- `/products` — **Products & B2B Catalog:** Category underline tabs (`?category=` URL-synced, supporting short aliases such as `?category=mukhwas`), keyword search, pack-format filter (`Retail Pouch`, `PET Jar`, `Master Carton`), product photography, expandable ingredient/allergen/carton specs, and `+ Sample` toggles.
- `/about` — **About & Heritage:** Gujarat agricultural sourcing story, quality charter, production scale metrics, and editorial photo strip.
- `/manufacturing` — **Manufacturing & Quality:** 4-stage processing & QA ledger, facility tour imagery, lab readiness list, and direct `Export & Private-Label Specs` drawer trigger.
- `/trade` — **Exports, Distribution & Contact:** Partner onboarding tracks (*Domestic Distributors*, *Super Stockists*, *International Importers*, *Private Label / OEM*), port consolidation terms (`FOB Mundra / Nhava Sheva`), `.vcf` contact export, and Sample Box inquiry launcher.

## Persistent Expo Trade Features (Global Across All Routes)

- **Sticky Sample Box Dock & `localStorage`:** Persists selected SKUs (`samplebox:selected-skus:v1`) across navigation and reload.
- **One-Click WhatsApp Inquiry & `.vcf` Export:** Validates buyer details and opens `https://wa.me/<number>?text=...` with structured SKU codes, HSN/pack context, and buyer metadata, alongside downloadable vCard 3.0 contact details.
- **Expo Booth QR Modal:** Client-side SVG QR generator encoding the live origin (and optional `/products?category=...` filter link).
- **Export & Private-Label Specs Drawer:** Slide-over technical specification sheet for pouches, jars, container MOQs, and export lab dossiers.

## White-Label Customization

Re-skin this entire multi-page company website for a new exporter client in two TypeScript files plus static media:

1. **`src/config/brand.ts`**
   - Update `brandName`, `origin`, `tagline`, `boothLabel`, `whatsappNumber`, `contactEmail`, `streetAddress`, and `accentColor` (automatically injected into `--color-accent`).
   - Update `heroMedia`, `categoryShowcases`, `heritage`, `manufacturing`, `trade`, `complianceItems`, `oemSpecs`, and `agencyCredit`/`agencyUrl`.
2. **`src/data/catalog.ts`**
   - Update `SKU_CATEGORIES` and `CATALOG_SKUS` (`skuCode`, `hsnCode`, `packFormats`, `shelfLife`, `moq`, `image`, `ingredients`, `allergenNote`, `cartonSpecs`, `featured`).
3. **`public/media/` & `index.html`**
   - Replace hero video (`hero-craft.webm`), poster (`hero-poster.jpg`), category/facility/SKU `.jpg` files in `public/media/`, and update OpenGraph tags in `index.html`.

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
