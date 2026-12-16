import { BrandConfig } from "../config/brand";

interface TermsPageProps {
  brand: BrandConfig;
}

export function TermsPage({ brand }: TermsPageProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
        Legal &amp; Guidelines
      </p>
      <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
        Terms &amp; Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--color-muted)]">
        Last updated: December 2026 • {brand.brandName}
      </p>

      <div className="mt-8 space-y-6 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 text-sm leading-relaxed text-[var(--color-ink)] sm:p-8">
        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            1. Use of This Website
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            This website provides product, ingredient, nutritional, and retail
            availability information for {brand.brandName}. All content, recipes,
            and imagery are provided for general consumer guidance.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            2. Product &amp; Allergen Information
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            All {brand.brandName} fried snacks are prepared in 100% pure groundnut
            (peanut) oil. Please review the physical pouch label before
            consumption if you have peanut, sesame, or gluten sensitivities.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            3. Third-Party Delivery Partners
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            Orders placed via Blinkit, Zepto, Swiggy Instamart, Zomato, or
            BigBasket are fulfilled by the respective delivery platform and
            governed by their delivery timelines, pricing, and return policies.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            4. Contact
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            For questions regarding these terms, write to{" "}
            <strong className="text-[var(--color-ink)]">{brand.supportEmail}</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
