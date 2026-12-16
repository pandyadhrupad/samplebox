import { Link } from "react-router-dom";
import { ComplianceLedger } from "../components/ComplianceLedger";
import { HeroMediaFrame } from "../components/HeroMediaFrame";
import { SkuCard } from "../components/SkuCard";
import { BrandConfig } from "../config/brand";
import { CatalogSku } from "../data/catalog";

interface HomePageProps {
  brand: BrandConfig;
  featuredSkus: CatalogSku[];
  selectedIds: Set<string>;
  selectedCount: number;
  onToggleSku: (skuId: string) => void;
  onOpenOemSpecs: () => void;
  onOpenInquiryOrCatalog: () => void;
}

export function HomePage({
  brand,
  featuredSkus,
  selectedIds,
  selectedCount,
  onToggleSku,
  onOpenOemSpecs,
  onOpenInquiryOrCatalog,
}: HomePageProps) {
  return (
    <div>
      {/* Editorial Video & Photo Hero */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              {brand.heroMedia.eyebrow}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium leading-[1.1] tracking-[-0.015em] text-[var(--color-ink)] sm:text-4xl lg:text-[2.65rem]">
              {brand.heroMedia.headline}
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-[var(--color-muted)] sm:text-[15px]">
              {brand.heroMedia.subheadline}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
              >
                Explore Catalog
              </Link>

              <button
                type="button"
                onClick={onOpenInquiryOrCatalog}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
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

          <div className="lg:col-span-7">
            <HeroMediaFrame
              videoUrl={brand.heroMedia.videoUrl}
              posterUrl={brand.heroMedia.posterUrl}
              posterAlt={brand.heroMedia.posterAlt}
              caption={brand.heroMedia.caption}
            />
          </div>
        </div>
      </section>

      {/* Plain-Text Compliance Ledger */}
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <ComplianceLedger
          items={brand.complianceItems}
          onOpenOemSpecs={onOpenOemSpecs}
        />
      </div>

      {/* Visual Product Category Showcase */}
      <section
        aria-label="Product Categories"
        className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="flex flex-col gap-2 border-b border-[var(--color-rule)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Export Divisions
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)] sm:text-3xl">
              Three Core Pantry Lines
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule)] underline-offset-4 hover:text-[var(--color-accent)]"
          >
            View All SKUs →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {brand.categoryShowcases.map((showcase) => (
            <Link
              key={showcase.category}
              to={`/products?category=${encodeURIComponent(showcase.querySlug)}`}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] transition-colors hover:border-[var(--color-ink)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-linen)]">
                <img
                  src={showcase.image}
                  alt={showcase.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                    {showcase.headline}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                    {showcase.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-medium text-[var(--color-ink)]">
                  Browse Category →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Heritage & Scale Ledger */}
      <section
        aria-label="Heritage and Production Scale"
        className="border-y border-[var(--color-rule)] bg-[var(--color-linen)] py-10 sm:py-12"
      >
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                Origin &amp; Craft
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-medium leading-snug text-[var(--color-ink)] sm:text-3xl">
                {brand.heritage.headline}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {brand.heritage.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-5">
                <Link
                  to="/about"
                  className="border-b border-[var(--color-ink)] pb-0.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  About &amp; Sourcing Story →
                </Link>
                <Link
                  to="/manufacturing"
                  className="border-b border-[var(--color-ink)] pb-0.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Manufacturing &amp; QA →
                </Link>
              </div>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 divide-x divide-y divide-[var(--color-rule)] rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] lg:grid-cols-4 lg:divide-y-0">
            {brand.heritage.metrics.map((metric) => (
              <div key={metric.label} className="p-4 sm:p-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-serif text-2xl font-medium text-[var(--color-ink)] tabular-data sm:text-3xl">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {metric.note}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured B2B SKUs */}
      <section
        id="featured-skus"
        aria-label="Featured Export SKUs"
        className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="flex flex-col gap-2 border-b border-[var(--color-rule)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Quick Sample Selection
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)] sm:text-3xl">
              Featured Trade SKUs
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule)] underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Open Full Catalog &amp; Search →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          {featuredSkus.map((sku) => (
            <SkuCard
              key={sku.id}
              sku={sku}
              isSelected={selectedIds.has(sku.id)}
              onToggleSku={onToggleSku}
              showExpandableSpecs={false}
            />
          ))}
        </div>
      </section>

      {/* OEM & Global Export Banner */}
      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-5 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
              Private Label • FCL &amp; LCL Consolidation
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium text-[var(--color-ink)]">
              Launching an own-brand range or distributor territory?
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
              Review our pouch/jar packaging formats, Mundra &amp; Nhava Sheva FOB
              terms, and batch lab documentation—or dispatch a curated sample box.
            </p>
          </div>

          <div className="mt-5 flex shrink-0 flex-col gap-2.5 sm:mt-0 sm:flex-row">
            <button
              type="button"
              onClick={onOpenOemSpecs}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 py-2 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              OEM &amp; Packing Specs
            </button>
            <Link
              to="/trade"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] hover:opacity-92"
            >
              Distributor &amp; Export Terms
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
