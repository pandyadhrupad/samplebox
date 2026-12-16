import { CatalogSku, SKU_CATEGORIES } from "../data/catalog";
import { ALL_FILTER, CategoryFilter } from "../lib/catalogFilter";

interface SkuCatalogProps {
  skus: CatalogSku[];
  totalCount: number;
  activeCategory: CategoryFilter;
  selectedIds: Set<string>;
  onSelectCategory: (category: CategoryFilter) => void;
  onToggleSku: (skuId: string) => void;
}

const FILTER_TABS: { label: string; value: CategoryFilter }[] = [
  { label: "All SKUs", value: ALL_FILTER },
  ...SKU_CATEGORIES.map((category) => ({
    label: category,
    value: category,
  })),
];

export function SkuCatalog({
  skus,
  totalCount,
  activeCategory,
  selectedIds,
  onSelectCategory,
  onToggleSku,
}: SkuCatalogProps) {
  return (
    <section id="sku-catalog" aria-label="Export SKU Catalog" className="pt-6 sm:pt-8">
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
                onClick={() => onSelectCategory(tab.value)}
                aria-pressed={isActive}
                className={`-mb-px cursor-pointer border-b-2 py-2.5 text-left text-[13px] transition-colors min-h-[42px] ${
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
          Showing {skus.length} of {totalCount} export SKUs
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4">
        {skus.map((sku) => {
          const isSelected = selectedIds.has(sku.id);
          return (
            <article
              key={sku.id}
              className={`rounded-[2px] border p-4 transition-colors sm:p-6 ${
                isSelected
                  ? "border-[var(--color-accent)] bg-[#F3F4F0]"
                  : "border-[var(--color-rule)] bg-[var(--color-paper)]"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.08em] text-[var(--color-muted)]">
                    <span className="font-mono font-medium text-[var(--color-ink)] tabular-data">
                      {sku.skuCode}
                    </span>
                    <span aria-hidden="true" className="text-[var(--color-rule)]">
                      /
                    </span>
                    <span className="font-mono tabular-data">
                      HSN {sku.hsnCode}
                    </span>
                    <span aria-hidden="true" className="text-[var(--color-rule)]">
                      /
                    </span>
                    <span>{sku.category}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-[var(--color-ink)] sm:text-2xl">
                    {sku.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSku(sku.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[2px] border px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors min-h-[40px] ${
                    isSelected
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                  }`}
                >
                  {isSelected ? "Selected ✓" : "+ Sample"}
                </button>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {sku.profileNote}
              </p>

              <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--color-rule)] pt-3.5 sm:grid-cols-12 sm:gap-4">
                <div className="sm:col-span-5">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    Pack Formats
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[var(--color-ink)] tabular-data">
                    {sku.packFormats.join(" • ")}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:col-span-4">
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      Shelf Life
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[var(--color-ink)] tabular-data">
                      {sku.shelfLife}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      MOQ
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[var(--color-ink)] tabular-data">
                      {sku.moq}
                    </dd>
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    Export Readiness
                  </dt>
                  <dd className="mt-1 text-xs text-[var(--color-muted)]">
                    {sku.exportNotes}
                  </dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}
