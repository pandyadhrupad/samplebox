import { useState } from "react";
import { CatalogSku } from "../data/catalog";

interface SkuCardProps {
  sku: CatalogSku;
  isSelected: boolean;
  onToggleSku: (skuId: string) => void;
  showExpandableSpecs?: boolean;
}

export function SkuCard({
  sku,
  isSelected,
  onToggleSku,
  showExpandableSpecs = true,
}: SkuCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`rounded-[2px] border p-4 transition-colors sm:p-5 ${
        isSelected
          ? "border-[var(--color-accent)] bg-[var(--color-selected-bg)]"
          : "border-[var(--color-rule)] bg-[var(--color-paper)]"
      }`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[180px_1fr] sm:gap-6">
        <div className="aspect-[4/3] self-start overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)]">
          <img
            src={sku.image}
            alt={sku.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.08em] text-[var(--color-muted)]">
                <span className="font-mono font-medium text-[var(--color-ink)] tabular-data">
                  {sku.skuCode}
                </span>
                <span aria-hidden="true" className="text-[var(--color-rule)]">
                  /
                </span>
                <span className="font-mono tabular-data">HSN {sku.hsnCode}</span>
                <span aria-hidden="true" className="text-[var(--color-rule)]">
                  /
                </span>
                <span>{sku.category}</span>
              </div>

              <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-[var(--color-ink)] sm:text-2xl">
                {sku.name}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onToggleSku(sku.id)}
              aria-pressed={isSelected}
              className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors ${
                isSelected
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                  : "border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              }`}
            >
              {isSelected ? "Selected ✓" : "+ Sample"}
            </button>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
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

          {showExpandableSpecs && (
            <div className="mt-3 border-t border-[var(--color-rule)] pt-2.5">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule)] underline-offset-4 hover:text-[var(--color-accent)]"
              >
                <span>
                  {expanded
                    ? "Hide Ingredients & Carton Specs"
                    : "Ingredients, Allergens & Carton Specs"}
                </span>
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>

              {expanded && (
                <dl className="mt-2.5 grid grid-cols-1 gap-2.5 border-t border-[var(--color-rule)] pt-3 text-xs sm:grid-cols-3 sm:gap-4">
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Ingredients
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[var(--color-ink)]">
                      {sku.ingredients}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Allergen Note
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[var(--color-ink)]">
                      {sku.allergenNote}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Carton Packing
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[var(--color-ink)] tabular-data">
                      {sku.cartonSpecs}
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
