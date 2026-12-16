import { BrandConfig } from "../config/brand";

interface PrivacyPageProps {
  brand: BrandConfig;
}

export function PrivacyPage({ brand }: PrivacyPageProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
        Data &amp; Transparency
      </p>
      <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--color-muted)]">
        Last updated: December 2026 • {brand.brandName}
      </p>

      <div className="mt-8 space-y-6 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 text-sm leading-relaxed text-[var(--color-ink)] sm:p-8">
        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            1. Information You Provide
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            When you submit an inquiry through our Contact Us form, we use your
            name, email address, and message solely to respond to your question or
            product feedback.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            2. Minimal Browsing Footprint
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            We do not sell personal information or maintain consumer shopping-cart
            profiles on this site. Outbound links to quick-commerce platforms
            (Blinkit, Zepto, Swiggy Instamart, Zomato, BigBasket) are subject to
            those platforms’ respective privacy policies.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            3. Privacy Requests
          </h2>
          <p className="mt-2 text-[var(--color-muted)]">
            To ask about or delete any correspondence shared with us, email{" "}
            <strong className="text-[var(--color-ink)]">{brand.supportEmail}</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
