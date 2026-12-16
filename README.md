# SampleBox — Namkeen & Farsan CPG Brand + B2B Expo Portal

Mobile-first **CPG Namkeen & Farsan Brand and B2B Expo Website** built as a reusable white-label template for **KushLuv.site**, configured for **Narmada Heritage Foods** (`Vadodara, Gujarat • India`).

## Multi-Page Routes

- `/` — **Home:** Appetite-first hero, 4-Circle Color-Coded Sub-Collection Showcase (`Sev & Gathiya`, `Mixtures & Chivda`, `Traditional Farsan`, `Roasted & Tea-Time`), *"Only the Good Stuff"* quality comparison table, Compliance Ledger, Kashmiri Terracotta *"Where to Find Us"* footprint band, and *"Let's Get Social!"* 4-tile serving grid + testimonials.
- `/products` — **Snacks Catalog:** Horizontally scrollable sub-collection underline tabs (`?collection=`), `16px` mobile search, pack-format filter, and responsive `1 → 2 → 4` column standing-pouch pack-shot cards with `+ Sample` / `Selected ✓` toggles.
- `/products/:slug` — **SKU Detail Page:** Upright pack-shot card, dietary badges, 3-dot spice meter (`Mild` / `Chatpata` / `Teekha`), pack-size selector, Macro Ingredient photo cards, tabbed **Ingredients & Allergens** / **Trade, HSN & Packaging Specs**, and boxed **Nutrition Facts** panel.
- `/about` — **Our Story, Craft & Quality:** Vadodara besan & pure groundnut oil sourcing narrative, production metrics, and 4-step hygienic roasting & nitrogen-flushed packaging ledger.
- `/find-us` — **Where to Find Us & Expo Locator:** Khadhya Khurak Expo stall banner with WhatsApp meeting booking, interactive channel/region filter (*Vadodara Factory*, *State Super-Stockists*, *International Export Desk*), Google Maps links, `.vcf` contact download, and Sample Box inquiry launcher.

## Persistent B2B Expo Tools (Global Across All Routes)

- **Sticky Sample Box Dock & `localStorage`:** Persists selected snack SKUs (`samplebox:selected-skus:v1`) across navigation and page reloads.
- **WhatsApp Inquiry Sheet & `.vcf` Export:** Validates buyer details and formats `https://wa.me/<number>?text=...` with SKU codes, pack formats, and buyer info.
- **Booth QR Modal:** Dynamic client-side SVG QR code encoding the live origin (with optional sub-collection deep link `/products?collection=...`).
- **OEM & Export Specs Drawer:** Technical specifications for nitrogen-flushed pouches, tray-cushioned farsan, container consolidation, and batch COAs.

## White-Label Customization

Re-skin for any new Indian snack or FMCG exporter in two TypeScript files plus `public/media/`:

1. **`src/config/brand.ts`**: Brand identity, Roasted Spice & Besan color tokens, comparison rows, Khadhya Khurak Expo stall details, locator entries, OEM terms, demo `whatsappNumber` (`919825000000`), and `agencyCredit`.
2. **`src/data/catalog.ts`**: Snacks-only SKU list (`SubCollection`, `skuCode`, `hsnCode`, `variantColor`, `spiceLevel`, `nutritionFacts`, `macroIngredients`, `image`).
3. **`index.html` & `public/media/`**: Replace snack photos in `public/media/` and update OpenGraph tags in `index.html`.

> **Demo Notice:** Default phone (`919825000000`) and email (`exports@narmadaheritage.example`) in `src/config/brand.ts` are demo placeholders.

## Local Verification

```bash
npm install
npm test
npm run typecheck
npm run build
npm run preview
```
