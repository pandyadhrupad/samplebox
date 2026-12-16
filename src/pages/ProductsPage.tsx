import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CatalogSku, SUB_COLLECTIONS } from "../data/catalog";
import {
  ALL_FILTER,
  CollectionFilter,
  SPICE_FILTERS,
  SpiceFilter,
  filterSkus,
  parseCollectionFromSearch,
} from "../lib/catalogFilter";

interface ProductsPageProps {
  skus: CatalogSku[];
}

const COLLECTION_TABS: { label: string; value: CollectionFilter }[] = [
  { label: "All Products", value: ALL_FILTER },
  ...SUB_COLLECTIONS.map((col) => ({
    label: col,
    value: col,
  })),
];

export function ProductsPage({ skus }: ProductsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [spiceLevel, setSpiceLevel] = useState<SpiceFilter>("All Spice Levels");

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
        spiceLevel,
        query: searchQuery,
      }),
    [skus, activeCollection, spiceLevel, searchQuery]
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <div className="pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Pure Groundnut Oil • Namkeen &amp; Farsan
        </p>
        <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
          Our Snack Collection
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          Browse our 8 clean-label Gujarati snacks across four signature ranges.
          Click any pack to view full ingredients, spice level, and nutrition facts.
        </p>
      </div>

      <section aria-label="Namkeen and Farsan Catalog" className="pt-2">
        <div className="flex flex-col gap-3 border-b border-[var(--color-rule)] lg:flex-row lg:items-end lg:justify-between">
          <nav
            aria-label="Snack Sub-Collections"
            className="flex max-w-full items-center gap-6 overflow-x-auto pb-px"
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
                      ? "border-[var(--color-accent)] font-bold text-[var(--color-ink)]"
                      : "border-transparent font-semibold text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <p className="pb-2 text-xs font-medium text-[var(--color-muted)] tabular-data">
            Showing {filteredSkus.length} of {skus.length} snacks
          </p>
        </div>

        {/* Search & Spice Filter */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <label htmlFor="snack-search" className="sr-only">
              Search snacks by name, collection, or ingredient
            </label>
            <input
              id="snack-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search sev, bhakarwadi, peanuts, gluten-free..."
              className="min-h-[44px] w-full rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="spice-filter-select" className="sr-only">
              Filter by spice level
            </label>
            <select
              id="spice-filter-select"
              value={spiceLevel}
              onChange={(event) =>
                setSpiceLevel(event.target.value as SpiceFilter)
              }
              className="min-h-[44px] w-full rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 py-2 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
            >
              {SPICE_FILTERS.map((level) => (
                <option key={level} value={level}>
                  {level === "All Spice Levels"
                    ? "Spice Level: All"
                    : `Spice Level: ${level}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredSkus.length === 0 ? (
          <div className="mt-8 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-8 text-center">
            <p className="text-sm font-medium text-[var(--color-ink)]">
              No snacks match the selected collection, spice level, or search.
            </p>
            <button
              type="button"
              onClick={() => {
                handleSelectCollection(ALL_FILTER);
                setSpiceLevel("All Spice Levels");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-ink)] bg-[var(--color-paper)] px-6 text-xs font-bold uppercase tracking-[0.06em] text-[var(--color-ink)]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSkus.map((sku) => (
              <Link
                key={sku.id}
                to={`/products/${sku.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-ink)]"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-muted-surface)]">
                    <img
                      src={sku.image}
                      alt={sku.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: sku.variantColor }}
                        aria-hidden="true"
                      />
                      <span>{sku.subCollection}</span>
                    </div>

                    <h2 className="mt-2 font-sans text-lg font-extrabold leading-snug tracking-[-0.01em] text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                      {sku.name}
                    </h2>

                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                      {sku.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-rule)] px-4 py-3 text-xs font-semibold text-[var(--color-ink)]">
                  <span className="text-[var(--color-muted)] tabular-data">
                    {sku.netWeightLabel} • {sku.spiceLevel}
                  </span>
                  <span className="text-[var(--color-accent)]">View →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
