import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { BoothQrModal } from "./components/BoothQrModal";
import { InquirySheet } from "./components/InquirySheet";
import { MobileNavDrawer } from "./components/MobileNavDrawer";
import { OemSpecsDrawer } from "./components/OemSpecsDrawer";
import { SampleBoxDock } from "./components/SampleBoxDock";
import { SiteHeader } from "./components/SiteHeader";
import { WhiteLabelFooter } from "./components/WhiteLabelFooter";
import { BRAND_CONFIG } from "./config/brand";
import { CATALOG_SKUS } from "./data/catalog";
import { getSkuBySlug, parseCollectionFromSearch } from "./lib/catalogFilter";
import { loadSelectedSkuIds, saveSelectedSkuIds } from "./lib/storage";
import { AboutPage } from "./pages/AboutPage";
import { FindUsPage } from "./pages/FindUsPage";
import { HomePage } from "./pages/HomePage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ProductsPage } from "./pages/ProductsPage";

const VALID_SKU_IDS = new Set(CATALOG_SKUS.map((sku) => sku.id));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    loadSelectedSkuIds(VALID_SKU_IDS)
  );
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const heroSku = useMemo(
    () =>
      CATALOG_SKUS.find((sku) => sku.id === BRAND_CONFIG.hero.featuredSkuId) ??
      CATALOG_SKUS[0],
    []
  );

  const activeCollection = useMemo(() => {
    if (location.pathname === "/products") {
      return parseCollectionFromSearch(location.search);
    }
    if (location.pathname.startsWith("/products/")) {
      const slug = location.pathname.replace("/products/", "");
      return getSkuBySlug(CATALOG_SKUS, slug)?.subCollection ?? "All";
    }
    return "All";
  }, [location.pathname, location.search]);

  const handleToggleSku = (skuId: string) => {
    setSelectedIds((prev) =>
      prev.includes(skuId)
        ? prev.filter((id) => id !== skuId)
        : [...prev, skuId]
    );
  };

  const handleOpenInquiryOrCatalog = () => {
    if (selectedSkus.length > 0) {
      setIsInquiryOpen(true);
      return;
    }
    navigate("/products");
  };

  const hasDock = selectedSkus.length > 0;

  return (
    <div
      className={`flex min-h-dvh flex-col bg-[var(--color-paper)] text-[var(--color-ink)] ${
        hasDock ? "pb-24" : ""
      }`}
    >
      <ScrollToTop />

      <SiteHeader
        brand={BRAND_CONFIG}
        selectedCount={selectedSkus.length}
        onOpenInquiryOrCatalog={handleOpenInquiryOrCatalog}
        onOpenOemSpecs={() => setIsSpecsOpen(true)}
        onOpenBoothQr={() => setIsQrOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                brand={BRAND_CONFIG}
                heroSku={heroSku}
                selectedCount={selectedSkus.length}
                onOpenOemSpecs={() => setIsSpecsOpen(true)}
                onOpenInquiryOrCatalog={handleOpenInquiryOrCatalog}
              />
            }
          />
          <Route
            path="/products"
            element={
              <ProductsPage
                brand={BRAND_CONFIG}
                skus={CATALOG_SKUS}
                selectedIds={selectedIdSet}
                onToggleSku={handleToggleSku}
                onOpenOemSpecs={() => setIsSpecsOpen(true)}
              />
            }
          />
          <Route
            path="/products/:slug"
            element={
              <ProductDetailPage
                brand={BRAND_CONFIG}
                skus={CATALOG_SKUS}
                selectedIds={selectedIdSet}
                onToggleSku={handleToggleSku}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                brand={BRAND_CONFIG}
                onOpenOemSpecs={() => setIsSpecsOpen(true)}
              />
            }
          />
          <Route
            path="/find-us"
            element={
              <FindUsPage
                brand={BRAND_CONFIG}
                selectedCount={selectedSkus.length}
                onOpenInquiry={() => setIsInquiryOpen(true)}
                onOpenOemSpecs={() => setIsSpecsOpen(true)}
              />
            }
          />
          <Route path="/trade" element={<Navigate to="/find-us" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <WhiteLabelFooter brand={BRAND_CONFIG} />

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        brand={BRAND_CONFIG}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenBoothQr={() => setIsQrOpen(true)}
        onOpenOemSpecs={() => setIsSpecsOpen(true)}
      />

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
        activeCollection={activeCollection}
        onClose={() => setIsQrOpen(false)}
      />
    </div>
  );
}

export default App;
