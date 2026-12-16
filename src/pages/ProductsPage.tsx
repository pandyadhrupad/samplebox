import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ComplianceLedger } from "../components/ComplianceLedger";
import { PackShotCard } from "../components/PackShotCard";
import { BrandConfig } from "../config/brand";
import { CatalogSku, SUB_COLLECTIONS } from "../data/catalog";
import {
  ALL_FILTER,
  CollectionFilter,
  PACK_FORMAT_FILTERS,
  PackFormatFilter,
  filterSkus,
  parseCollectionFromSearch,
} from "../lib/catalogFilter";

interface ProductsPageProps {
  brand: BrandConfig;
  skus: CatalogSku[];
  selectedIds: Set<string>;
  onToggleSku: (skuId: string) => void;
  onOpenOemSpecs: () => void;
}

const COLLECTION_TABS: { label: string; value: CollectionFilter }[] = [
  { label: "All Snacks", value: ALL_FILTER },
  ...SUB_COLLECTIONS.map((col) => ({
    label: col,
    value: col,
  })),
];

export function ProductsPage({
  brand,
  skus,
  selectedIds,
  onToggleSku,
  onOpenOemSpecs,
}: ProductsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [packFormat, setPackFormat] = useState<PackFormatFilter>("All Formats");

  const activeCollection = useMemo(
    () => parseCollectionFromSearch(searchParams.toString()),
    [searchParams]
  );

  const handleSelectCollection = (collection: CollectionFilter) => {
    const next = new URLSearchParams(searchParams);
    next.delete("category");
    if (collection === ALL_FILTER) {
      next.delete("collection");
    } else {
      next.set("collection", collection);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredSkus = useMemo(
    () =>
      filterSkus({
        skus,
        collection: activeCollection,
        packFormat,
        query: searchQuery,
      }),
    [skus, activeCollection, packFormat, searchQuery]
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Namkeen &amp; Farsan • HSN Classified
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
          Snacks Catalog &amp; Sample Selection
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
          Select individual Namkeen &amp; Farsan SKUs to build your exhibition
          Sample Box, or click any pack to inspect Nutrition Facts, macro
          ingredients, and FOB packaging specs.
        </p>
      </div>

      <ComplianceLedger
        items={brand.complianceItems}
        onOpenOemSpecs={onOpenOemSpecs}
      />

      <section aria-label="Namkeen and Farsan Catalog" className="pt-6 sm:pt-8">
        {/* Horizontally scrollable underline tabs on mobile */}
        <div className="flex flex-col gap-3 border-b border-[var(--color-rule)] lg:flex-row lg:items-end lg:justify-between">
          <nav
            aria-label="Snack Sub-Collections"
            className="flex max-w-full items-center gap-5 overflow-x-auto pb-px"
          >
            {COLLECTION_TABS.map((tab) => {
              const isActive = activeCollection === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => handleSelectCollection(tab.value)}
                  aria-pressed={isActive}
                  className={`-mb-px inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap border-b-2 py-2 text-[13px] transition-colors ${
                    isActive
                      ? "border-[var(--color-accent)] font-semibold text-[var(--color-ink)]"
                      : "border-transparent font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <p className="pb-2 text-xs text-[var(--color-muted)] tabular-data">
            Showing {filteredSkus.length} of {skus.length} snack SKUs
          </p>
        </div>

        {/* Search & Pack Format Bar (16px font on mobile prevents iOS Safari zoom) */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <label htmlFor="snack-search" className="sr-only">
              Search snacks by name, SKU code, HSN, or ingredient
            </label>
            <input
              id="snack-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search sev, chivda, HSN 1905.90, gluten-free..."
              className="min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="pack-format-select" className="sr-only">
              Filter by pack format
            </label>
            <select
              id="pack-format-select"
              value={packFormat}
              onChange={(event) =>
                setPackFormat(event.target.value as PackFormatFilter)
              }
              className="min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
            >
              {PACK_FORMAT_FILTERS.map((format) => (
                <option key={format} value={format}>
                  Pack Format: {format}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredSkus.length === 0 ? (
          <div className="mt-6 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 text-center">
            <p className="text-sm text-[var(--color-ink)]">
              No snack SKUs match the active sub-collection, format, or search.
            </p>
            <button
              type="button"
              onClick={() => {
                handleSelectCollection(ALL_FILTER);
                setPackFormat("All Formats");
                setSearchQuery("");
              }}
              className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-ink)] bg-[var(--color-paper)] px-4 text-xs font-medium text-[var(--color-ink)]"
            >
              Reset Snack Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSkus.map((sku) => {
              const isSelected = selectedIds.has(sku.id);
              return (
                <article
                  key={sku.id}
                  className={`flex flex-col justify-between rounded-[3px] border p-4 transition-colors ${
                    isSelected
                      ? "border-[var(--color-olive)] bg-[var(--color-selected-bg)]"
                      : "border-[var(--color-rule)] bg-[var(--color-surface)]"
                  }`}
                >
                  <div>
                    <Link
                      to={`/products/${sku.slug}`}
                      className="block transition-opacity hover:opacity-92"
                    >
                      <PackShotCard
                        image={sku.image}
                        imageAlt={sku.imageAlt}
                        brandName={brand.brandName}
                        title={sku.name}
                        subCollection={sku.subCollection}
                        variantColor={sku.variantColor}
                        netWeightLabel={sku.netWeightLabel}
                        size="md"
                      />
                    </Link>

                    <div className="mt-4 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      <span className="font-mono font-medium text-[var(--color-ink)] tabular-data">
                        {sku.skuCode}
                      </span>
                      <span className="font-mono tabular-data">
                        HSN {sku.hsnCode}
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[var(--color-ink)]">
                      <Link
                        to={`/products/${sku.slug}`}
                        className="hover:text-[var(--color-accent)]"
                      >
                        {sku.name}
                      </Link>
                    </h2>

                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                      {sku.tagline}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[var(--color-rule)] pt-3">
                    <div className="flex items-center justify-between text-[11px] text-[var(--color-muted)] tabular-data">
                      <span>{sku.shelfLife}</span>
                      <span>MOQ {sku.moq}</span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <Link
                        to={`/products/${sku.slug}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-2.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                      >
                        Details
                      </Link>

                      <button
                        type="button"
                        onClick={() => onToggleSku(sku.id)}
                        aria-pressed={isSelected}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border px-2.5 text-xs font-medium tracking-[0.02em] transition-colors ${
                          isSelected
                            ? "border-[var(--color-olive)] bg-[var(--color-olive)] text-[var(--color-accent-ink)]"
                            : "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:opacity-92"
                        }`}
                      >
                        {isSelected ? "Selected ✓" : "+ Sample"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
