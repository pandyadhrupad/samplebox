import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ComplianceLedger } from "../components/ComplianceLedger";
import { SkuCard } from "../components/SkuCard";
import { BrandConfig } from "../config/brand";
import { CatalogSku, SKU_CATEGORIES } from "../data/catalog";
import {
  ALL_FILTER,
  CategoryFilter,
  PACK_FORMAT_FILTERS,
  PackFormatFilter,
  filterSkus,
  parseCategoryFromSearch,
} from "../lib/catalogFilter";

interface ProductsPageProps {
  brand: BrandConfig;
  skus: CatalogSku[];
  selectedIds: Set<string>;
  onToggleSku: (skuId: string) => void;
  onOpenOemSpecs: () => void;
}

const FILTER_TABS: { label: string; value: CategoryFilter }[] = [
  { label: "All SKUs", value: ALL_FILTER },
  ...SKU_CATEGORIES.map((category) => ({
    label: category,
    value: category,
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

  const activeCategory = useMemo(
    () => parseCategoryFromSearch(searchParams.toString()),
    [searchParams]
  );

  const handleSelectCategory = (category: CategoryFilter) => {
    const next = new URLSearchParams(searchParams);
    if (category === ALL_FILTER) {
      next.delete("category");
    } else {
      next.set("category", category);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredSkus = useMemo(
    () =>
      filterSkus({
        skus,
        category: activeCategory,
        packFormat,
        query: searchQuery,
      }),
    [skus, activeCategory, packFormat, searchQuery]
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Trade Catalog • HSN Classified
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-medium text-[var(--color-ink)] sm:text-4xl">
          Products &amp; B2B Export Ledger
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
          Filter by product division, packaging format, or HSN/keyword. Select
          SKUs to assemble a Sample Box for direct WhatsApp dispatch.
        </p>
      </div>

      <ComplianceLedger
        items={brand.complianceItems}
        onOpenOemSpecs={onOpenOemSpecs}
      />

      <section aria-label="Export SKU Catalog" className="pt-6 sm:pt-8">
        <div className="flex flex-col gap-3 border-b border-[var(--color-rule)] sm:flex-row sm:items-end sm:justify-between">
          <nav
            aria-label="SKU Categories"
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => handleSelectCategory(tab.value)}
                  aria-pressed={isActive}
                  className={`-mb-px min-h-[42px] cursor-pointer border-b-2 py-2.5 text-left text-[13px] transition-colors ${
                    isActive
                      ? "border-[var(--color-accent)] font-semibold text-[var(--color-ink)]"
                      : "border-transparent font-normal text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <p className="pb-2 text-xs text-[var(--color-muted)] tabular-data">
            Showing {filteredSkus.length} of {skus.length} export SKUs
          </p>
        </div>

        {/* Search & Pack-Format Filters */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <label htmlFor="sku-search" className="sr-only">
              Search SKUs by name, code, HSN, or ingredient
            </label>
            <input
              id="sku-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search SKU code, HSN, product name, or ingredient..."
              className="min-h-[42px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="pack-format-filter" className="sr-only">
              Filter by pack format
            </label>
            <select
              id="pack-format-filter"
              value={packFormat}
              onChange={(event) =>
                setPackFormat(event.target.value as PackFormatFilter)
              }
              className="min-h-[42px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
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
          <div className="mt-6 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-6 text-center">
            <p className="text-sm text-[var(--color-ink)]">
              No SKUs match the current category, pack format, or search term.
            </p>
            <button
              type="button"
              onClick={() => {
                handleSelectCategory(ALL_FILTER);
                setPackFormat("All Formats");
                setSearchQuery("");
              }}
              className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-ink)] bg-[var(--color-paper)] px-4 text-xs font-medium text-[var(--color-ink)]"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4">
            {filteredSkus.map((sku) => (
              <SkuCard
                key={sku.id}
                sku={sku}
                isSelected={selectedIds.has(sku.id)}
                onToggleSku={onToggleSku}
                showExpandableSpecs
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
