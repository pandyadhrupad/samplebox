import { useState } from "react";
import { Link } from "react-router-dom";
import { QuickCommerceWordmark } from "../components/QuickCommerceLogos";
import { BrandConfig } from "../config/brand";

interface HomePageProps {
  brand: BrandConfig;
}

export function HomePage({ brand }: HomePageProps) {
  const [activeReview, setActiveReview] = useState(0);
  const reviews = brand.socialGallery.reviews;
  const currentReview = reviews[activeReview] ?? reviews[0];

  const handleNextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  const handlePrevReview = () => {
    setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div>
      {/* 1. Full-Screen (100vh) Appetite-First Hero */}
      <section
        aria-label="Hero"
        className="flex min-h-[calc(100vh-80px)] flex-col justify-between bg-[var(--color-paper)]"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-8 sm:px-6 lg:py-10">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Bold Headline, 1-Sentence Subtitle, Single Pill CTA */}
            <div className="lg:col-span-6">
              <h1 className="font-sans text-4xl font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[var(--color-ink)] sm:text-5xl lg:text-[3.5rem]">
                {brand.hero.headline}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
                {brand.hero.subheadline}
              </p>

              <div className="mt-8">
                <Link
                  to="/products"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-accent)] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
                >
                  {brand.hero.ctaLabel}
                </Link>
              </div>
            </div>

            {/* Right Column: Open, Unboxed Circular Composition Blending into #FAF7F2 */}
            <div className="flex items-center justify-center lg:col-span-6">
              <div className="relative flex aspect-square w-full max-w-[320px] items-center justify-center sm:max-w-[420px] lg:max-w-[460px]">
                {/* Warm beige circular halo backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-[var(--color-hero-halo)] sm:inset-6"
                />

                {/* Central circular snack bowl composition (zero rectangular box) */}
                <div className="relative z-10 h-[76%] w-[76%] overflow-hidden rounded-full ring-8 ring-[var(--color-paper)]">
                  <img
                    src={brand.hero.heroImage}
                    alt={brand.hero.heroAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Whole-ingredient circular accents */}
                <div className="absolute top-2 left-2 z-20 h-16 w-16 overflow-hidden rounded-full ring-4 ring-[var(--color-paper)] sm:top-4 sm:left-4 sm:h-24 sm:w-24">
                  <img
                    src="/media/sku-rt-405.jpg"
                    alt="Roasted Saurashtra red-skin peanuts"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute top-4 right-1 z-20 h-14 w-14 overflow-hidden rounded-full ring-4 ring-[var(--color-paper)] sm:top-6 sm:right-2 sm:h-20 sm:w-20">
                  <img
                    src="/media/heritage-sourcing.jpg"
                    alt="Whole Unjha spices and red chillies"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute bottom-3 left-3 z-20 h-14 w-14 overflow-hidden rounded-full ring-4 ring-[var(--color-paper)] sm:bottom-5 sm:left-5 sm:h-20 sm:w-20">
                  <img
                    src="/media/sku-nf-202.jpg"
                    alt="Golden crispy nylon sev"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute right-2 bottom-2 z-20 h-16 w-16 overflow-hidden rounded-full ring-4 ring-[var(--color-paper)] sm:right-4 sm:bottom-4 sm:h-24 sm:w-24">
                  <img
                    src="/media/sku-nf-209.jpg"
                    alt="Crispy yellow moong dal and fresh curry leaves"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Center Downward Scroll Button */}
        <div className="flex justify-center pb-6">
          <a
            href="#collections"
            aria-label="Scroll to snack collections"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-ink)]/30 text-base font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            ↓
          </a>
        </div>
      </section>

      {/* 2. 4-Column Borderless Collections Showcase */}
      <section
        id="collections"
        aria-label="Snack Collections"
        className="bg-[var(--color-paper)] py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Crafted in Small Batches
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
              Explore Our Snacks
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-8">
            {brand.subCollections.map((item) => (
              <Link
                key={item.subCollection}
                to={`/products?collection=${encodeURIComponent(item.querySlug)}`}
                className="group flex flex-col items-center text-center"
              >
                <div
                  className="flex h-36 w-36 items-center justify-center rounded-full p-2.5 transition-transform duration-200 group-hover:scale-[1.03] sm:h-48 sm:w-48 sm:p-3"
                  style={{ backgroundColor: item.color }}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>

                <h3 className="mt-5 font-sans text-base font-extrabold tracking-[-0.015em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-lg">
                  {item.subCollection}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "Only the Good Stuff" Quality Comparison */}
      <section
        aria-label="Quality and Ingredient Comparison"
        className="border-t border-[var(--color-rule)] bg-[var(--color-paper)] py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-olive)]">
              {brand.qualityComparison.eyebrow}
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
              {brand.qualityComparison.headline}
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)]">
            {/* Desktop 3-column comparison table */}
            <div className="hidden md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-rule)] bg-[var(--color-muted-surface)]">
                    <th className="w-[26%] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      Clean-Label Standard
                    </th>
                    <th className="w-[37%] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--color-olive)]">
                      {brand.qualityComparison.ourColumnTitle}
                    </th>
                    <th className="w-[37%] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      {brand.qualityComparison.theirColumnTitle}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-rule)]">
                  {brand.qualityComparison.rows.map((row) => (
                    <tr key={row.criterion}>
                      <td className="px-6 py-4 text-sm font-bold text-[var(--color-ink)]">
                        {row.criterion}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-[var(--color-ink)]">
                        <span className="inline-flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="font-extrabold text-[var(--color-olive)]"
                          >
                            ✓
                          </span>
                          <span>{row.ours}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-[var(--color-muted)]">
                        <span className="inline-flex items-start gap-2.5">
                          <span aria-hidden="true" className="font-bold text-[var(--color-muted)]">
                            ×
                          </span>
                          <span>{row.conventional}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked comparison */}
            <div className="divide-y divide-[var(--color-rule)] md:hidden">
              {brand.qualityComparison.rows.map((row) => (
                <div key={row.criterion} className="p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[var(--color-ink)]">
                    {row.criterion}
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-xs font-semibold text-[var(--color-ink)]">
                    <span aria-hidden="true" className="font-extrabold text-[var(--color-olive)]">
                      ✓
                    </span>
                    <span>{row.ours}</span>
                  </p>
                  <p className="mt-1.5 flex items-start gap-2 text-xs text-[var(--color-muted)]">
                    <span aria-hidden="true">×</span>
                    <span>{row.conventional}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Crimson "Where to Find Us" Quick-Commerce & Retail Band */}
      <section
        id="where-to-buy"
        aria-label="Where to Find Us"
        className="bg-[var(--color-accent)] py-14 text-[var(--color-accent-ink)] sm:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2EBE0]">
            {brand.whereToFindBand.eyebrow}
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-accent-ink)] sm:text-4xl">
            {brand.whereToFindBand.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/90 sm:text-base">
            {brand.whereToFindBand.summary}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {brand.quickCommerce.map((channel) => {
              const isInternal = channel.url.startsWith("/");
              const cardClasses =
                "flex min-h-[68px] items-center justify-center rounded-[8px] bg-[var(--color-surface)] px-3 py-3 transition-transform hover:-translate-y-0.5";

              if (isInternal) {
                return (
                  <Link key={channel.id} to={channel.url} className={cardClasses}>
                    <QuickCommerceWordmark id={channel.id} name={channel.name} />
                  </Link>
                );
              }

              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  <QuickCommerceWordmark id={channel.id} name={channel.name} />
                </a>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              to="/find-us"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-surface)] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.08em] text-[var(--color-ink)] transition-opacity hover:opacity-95"
            >
              {brand.whereToFindBand.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. "Let's Get Social!" 4-Tile Square Photo Grid + Consumer Reviews */}
      <section
        aria-label="Chai-Time Moments and Consumer Reviews"
        className="bg-[var(--color-paper)] pt-14 sm:pt-20"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {brand.socialGallery.eyebrow}
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
              {brand.socialGallery.headline}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {brand.socialGallery.tiles.map((tile) => (
              <div
                key={tile.image}
                className="aspect-square w-full overflow-hidden rounded-[6px] bg-[var(--color-muted-surface)]"
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>

          {/* Consumer Review Slider */}
          <div className="mx-auto mt-10 max-w-3xl rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 text-center sm:p-8">
            <p className="font-serif text-xl italic leading-relaxed text-[var(--color-ink)] sm:text-2xl">
              “{currentReview.quote}”
            </p>
            <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.1em] text-[var(--color-accent)]">
              {currentReview.reviewer} • {currentReview.city}
            </p>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevReview}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)] text-sm font-bold text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                ←
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Customer reviews">
                {reviews.map((review, index) => {
                  const isActive = index === activeReview;
                  return (
                    <button
                      key={review.reviewer}
                      type="button"
                      onClick={() => setActiveReview(index)}
                      aria-label={`Show review by ${review.reviewer}`}
                      aria-pressed={isActive}
                      className={`h-2.5 cursor-pointer rounded-full transition-all ${
                        isActive
                          ? "w-6 bg-[var(--color-accent)]"
                          : "w-2.5 bg-[var(--color-rule)] hover:bg-[var(--color-muted)]"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextReview}
                aria-label="Next review"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)] text-sm font-bold text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
