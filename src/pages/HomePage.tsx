import { Link } from "react-router-dom";
import { ComplianceLedger } from "../components/ComplianceLedger";
import { PackShotCard } from "../components/PackShotCard";
import { BrandConfig } from "../config/brand";
import { CatalogSku } from "../data/catalog";

interface HomePageProps {
  brand: BrandConfig;
  heroSku: CatalogSku;
  selectedCount: number;
  onOpenOemSpecs: () => void;
  onOpenInquiryOrCatalog: () => void;
}

export function HomePage({
  brand,
  heroSku,
  selectedCount,
  onOpenOemSpecs,
  onOpenInquiryOrCatalog,
}: HomePageProps) {
  return (
    <div>
      {/* Appetite-First CPG Hero */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-7 pb-10 sm:px-6 sm:pt-12 sm:pb-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              {brand.hero.eyebrow}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] text-[var(--color-ink)] sm:text-5xl">
              {brand.hero.headline}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {brand.hero.subheadline}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
              >
                Explore Snacks Catalog
              </Link>

              <button
                type="button"
                onClick={onOpenInquiryOrCatalog}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                {selectedCount > 0 ? (
                  <span>
                    Send Sample Inquiry (
                    <span className="tabular-data">{selectedCount}</span>)
                  </span>
                ) : (
                  <span>Build Sample Box</span>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 items-center gap-4 rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-4 sm:grid-cols-[1fr_200px] sm:p-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-muted-surface)]">
                <img
                  src={brand.hero.platterImage}
                  alt={brand.hero.platterAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <Link
                to={`/products/${heroSku.slug}`}
                className="block transition-opacity hover:opacity-92"
                aria-label={`Inspect ${heroSku.name}`}
              >
                <PackShotCard
                  image={heroSku.image}
                  imageAlt={heroSku.imageAlt}
                  brandName={brand.brandName}
                  title={heroSku.name}
                  subCollection={heroSku.subCollection}
                  variantColor={heroSku.variantColor}
                  netWeightLabel={heroSku.netWeightLabel}
                  size="sm"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Circle Color-Coded Sub-Collection Showcase */}
      <section
        aria-label="Namkeen and Farsan Sub-Collections"
        className="border-t border-[var(--color-rule)] bg-[var(--color-surface)] py-10 sm:py-12"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 border-b border-[var(--color-rule)] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                Four Signature Snack Lines
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                Curated Namkeen &amp; Farsan Collections
              </h2>
            </div>
            <Link
              to="/products"
              className="text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule)] underline-offset-4 hover:text-[var(--color-accent)]"
            >
              Browse All 8 SKUs →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brand.subCollections.map((item) => (
              <Link
                key={item.subCollection}
                to={`/products?collection=${encodeURIComponent(item.querySlug)}`}
                className="group flex flex-col items-center rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5 text-center transition-colors hover:border-[var(--color-ink)]"
              >
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <div
                    className="absolute inset-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-[134px]">
                    <PackShotCard
                      image={item.image}
                      imageAlt={item.imageAlt}
                      brandName={brand.brandName}
                      title={item.subCollection}
                      subCollection={item.subCollection}
                      variantColor={item.color}
                      netWeightLabel="Export Pack"
                      size="sm"
                    />
                  </div>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                  {item.subCollection}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                  {item.shortNote}
                </p>
                <span className="mt-3 text-xs font-medium text-[var(--color-ink)]">
                  View Range →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* "Only the Good Stuff" Quality Comparison Table */}
      <section
        aria-label="Quality and Ingredient Comparison"
        className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-olive)]">
            {brand.qualityComparison.eyebrow}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            {brand.qualityComparison.headline}
          </h2>
        </div>

        <div className="mt-6 overflow-hidden rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)]">
          {/* Desktop / Tablet 3-column table */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-rule)] bg-[var(--color-muted-surface)]">
                  <th className="w-[24%] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    Standard
                  </th>
                  <th className="w-[38%] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-olive)]">
                    {brand.qualityComparison.ourColumnTitle}
                  </th>
                  <th className="w-[38%] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    {brand.qualityComparison.theirColumnTitle}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-rule)]">
                {brand.qualityComparison.rows.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-5 py-4 text-xs font-semibold text-[var(--color-ink)]">
                      {row.criterion}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[var(--color-ink)]">
                      <span className="inline-flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="font-bold text-[var(--color-olive)]"
                        >
                          ✓
                        </span>
                        <span>{row.ours}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[var(--color-muted)]">
                      <span className="inline-flex items-start gap-2">
                        <span aria-hidden="true" className="text-[var(--color-muted)]">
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

          {/* Mobile clean stacked comparison cards */}
          <div className="divide-y divide-[var(--color-rule)] md:hidden">
            {brand.qualityComparison.rows.map((row) => (
              <div key={row.criterion} className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {row.criterion}
                </p>
                <p className="mt-2 flex items-start gap-2 text-xs font-medium text-[var(--color-ink)]">
                  <span
                    aria-hidden="true"
                    className="font-bold text-[var(--color-olive)]"
                  >
                    ✓
                  </span>
                  <span>
                    <strong className="text-[var(--color-olive)]">Ours:</strong>{" "}
                    {row.ours}
                  </span>
                </p>
                <p className="mt-1.5 flex items-start gap-2 text-xs text-[var(--color-muted)]">
                  <span aria-hidden="true">×</span>
                  <span>
                    <strong>Conventional:</strong> {row.conventional}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <ComplianceLedger
            items={brand.complianceItems}
            onOpenOemSpecs={onOpenOemSpecs}
          />
        </div>
      </section>

      {/* Full-Width Kashmiri Terracotta "Where to Find Us" Band */}
      <section
        aria-label="Distribution and Export Footprint"
        className="border-y border-[var(--color-rule)] bg-[var(--color-accent)] py-10 text-[var(--color-accent-ink)] sm:py-14"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3ECE0]">
                {brand.whereToFindBand.eyebrow}
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-[var(--color-accent-ink)] sm:text-4xl">
                {brand.whereToFindBand.headline}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FBF7F0]/90">
                {brand.whereToFindBand.summary}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {brand.whereToFindBand.footprints.map((region) => (
                  <li
                    key={region}
                    className="rounded-[2px] border border-[#FBF7F0]/35 px-3 py-1.5 text-xs font-medium text-[var(--color-accent-ink)]"
                  >
                    {region}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                to="/find-us"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--color-paper)] bg-[var(--color-paper)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ink)] hover:opacity-95"
              >
                Explore Locator &amp; Expo Stall →
              </Link>
              <button
                type="button"
                onClick={onOpenOemSpecs}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[#FBF7F0]/60 bg-transparent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] hover:border-[var(--color-paper)]"
              >
                OEM &amp; FCL Specs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* "Let's Get Social!" 4-Tile Serving Grid + Testimonials */}
      <section
        aria-label="Serving Gallery and Buyer Testimonials"
        className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14"
      >
        <div className="border-b border-[var(--color-rule)] pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
            {brand.socialGallery.eyebrow}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
            {brand.socialGallery.headline}
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {brand.socialGallery.tiles.map((tile) => (
            <figure
              key={tile.image}
              className="overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)]"
            >
              <div className="aspect-square w-full overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-muted-surface)]">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-3 py-2 text-[11px] font-medium text-[var(--color-ink)]">
                {tile.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {brand.socialGallery.testimonials.map((item) => (
            <blockquote
              key={item.buyer}
              className="flex flex-col justify-between rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
            >
              <p className="font-serif text-lg italic leading-relaxed text-[var(--color-ink)]">
                “{item.quote}”
              </p>
              <footer className="mt-4 border-t border-[var(--color-rule)] pt-3 text-xs">
                <p className="font-semibold text-[var(--color-ink)]">
                  {item.buyer}
                </p>
                <p className="text-[var(--color-muted)]">{item.firm}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
