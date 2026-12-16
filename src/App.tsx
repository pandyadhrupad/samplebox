import { useEffect, useMemo, useState } from "react";
import { BoothQrModal } from "./components/BoothQrModal";
import { ComplianceLedger } from "./components/ComplianceLedger";
import { InquirySheet } from "./components/InquirySheet";
import { MastheadHeader } from "./components/MastheadHeader";
import { OemSpecsDrawer } from "./components/OemSpecsDrawer";
import { SampleBoxDock } from "./components/SampleBoxDock";
import { SkuCatalog } from "./components/SkuCatalog";
import { WhiteLabelFooter } from "./components/WhiteLabelFooter";
import { BRAND_CONFIG } from "./config/brand";
import { CATALOG_SKUS } from "./data/catalog";
import {
  CategoryFilter,
  filterSkusByCategory,
  parseCategoryFromSearch,
} from "./lib/catalogFilter";
import { loadSelectedSkuIds, saveSelectedSkuIds } from "./lib/storage";

const VALID_SKU_IDS = new Set(CATALOG_SKUS.map((sku) => sku.id));

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(() => {
    if (typeof window === "undefined") return "All";
    return parseCategoryFromSearch(window.location.search);
  });

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    loadSelectedSkuIds(VALID_SKU_IDS)
  );
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--color-accent",
      BRAND_CONFIG.accentColor
    );
  }, []);

  useEffect(() => {
    saveSelectedSkuIds(selectedIds);
  }, [selectedIds]);

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const selectedSkus = useMemo(
    () => CATALOG_SKUS.filter((sku) => selectedIdSet.has(sku.id)),
    [selectedIdSet]
  );

  const filteredSkus = useMemo(
    () => filterSkusByCategory(CATALOG_SKUS, activeCategory),
    [activeCategory]
  );

  const handleToggleSku = (skuId: string) => {
    setSelectedIds((prev) =>
      prev.includes(skuId)
        ? prev.filter((id) => id !== skuId)
        : [...prev, skuId]
    );
  };

  const handleRequestSampleBox = () => {
    if (selectedSkus.length > 0) {
      setIsInquiryOpen(true);
      return;
    }
    const catalogEl = document.getElementById("sku-catalog");
    catalogEl?.scrollIntoView({ behavior: "smooth" });
  };

  const hasDock = selectedSkus.length > 0;

  return (
    <div
      className={`min-h-dvh bg-[var(--color-paper)] text-[var(--color-ink)] ${
        hasDock ? "pb-24" : "pb-6"
      }`}
    >
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        <MastheadHeader
          brand={BRAND_CONFIG}
          selectedCount={selectedSkus.length}
          onRequestSampleBox={handleRequestSampleBox}
          onOpenBoothQr={() => setIsQrOpen(true)}
        />

        <ComplianceLedger
          items={BRAND_CONFIG.complianceItems}
          onOpenOemSpecs={() => setIsSpecsOpen(true)}
        />

        <main>
          <SkuCatalog
            skus={filteredSkus}
            totalCount={CATALOG_SKUS.length}
            activeCategory={activeCategory}
            selectedIds={selectedIdSet}
            onSelectCategory={setActiveCategory}
            onToggleSku={handleToggleSku}
          />
        </main>

        <WhiteLabelFooter brand={BRAND_CONFIG} />
      </div>

      <SampleBoxDock
        selectedSkus={selectedSkus}
        onOpenInquiry={() => setIsInquiryOpen(true)}
      />

      <OemSpecsDrawer
        isOpen={isSpecsOpen}
        brand={BRAND_CONFIG}
        onClose={() => setIsSpecsOpen(false)}
      />

      <InquirySheet
        isOpen={isInquiryOpen}
        brand={BRAND_CONFIG}
        selectedSkus={selectedSkus}
        onRemoveSku={handleToggleSku}
        onClose={() => setIsInquiryOpen(false)}
      />

      <BoothQrModal
        isOpen={isQrOpen}
        brand={BRAND_CONFIG}
        activeCategory={activeCategory}
        onClose={() => setIsQrOpen(false)}
      />
    </div>
  );
}

export default App;
