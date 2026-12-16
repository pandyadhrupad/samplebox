import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { MobileNavDrawer } from "./components/MobileNavDrawer";
import { SiteHeader } from "./components/SiteHeader";
import { BRAND_CONFIG } from "./config/brand";
import { CATALOG_SKUS } from "./data/catalog";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { FaqPage } from "./pages/FaqPage";
import { FindUsPage } from "./pages/FindUsPage";
import { HomePage } from "./pages/HomePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ProductsPage } from "./pages/ProductsPage";
import { TermsPage } from "./pages/TermsPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--color-accent",
      BRAND_CONFIG.accentColor
    );
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <ScrollToTop />

      <SiteHeader
        brand={BRAND_CONFIG}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage brand={BRAND_CONFIG} />} />
          <Route path="/products" element={<ProductsPage skus={CATALOG_SKUS} />} />
          <Route
            path="/products/:slug"
            element={<ProductDetailPage skus={CATALOG_SKUS} />}
          />
          <Route path="/about" element={<AboutPage brand={BRAND_CONFIG} />} />
          <Route path="/find-us" element={<FindUsPage brand={BRAND_CONFIG} />} />
          <Route path="/faq" element={<FaqPage brand={BRAND_CONFIG} />} />
          <Route path="/contact" element={<ContactPage brand={BRAND_CONFIG} />} />
          <Route path="/terms" element={<TermsPage brand={BRAND_CONFIG} />} />
          <Route path="/privacy" element={<PrivacyPage brand={BRAND_CONFIG} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer brand={BRAND_CONFIG} />

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        brand={BRAND_CONFIG}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </div>
  );
}

export default App;
