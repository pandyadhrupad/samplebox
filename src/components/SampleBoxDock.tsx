import { CatalogSku } from "../data/catalog";

interface SampleBoxDockProps {
  selectedSkus: CatalogSku[];
  onOpenInquiry: () => void;
}

export function SampleBoxDock({
  selectedSkus,
  onOpenInquiry,
}: SampleBoxDockProps) {
  if (selectedSkus.length === 0) return null;

  const count = selectedSkus.length;
  const itemLabel = count === 1 ? "item" : "items";

  return (
    <div
      role="region"
      aria-label="Sample Box selection bar"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-rule)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pt-3 pb-[calc(0.875rem+env(safe-area-inset-bottom))] sm:px-6">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--color-ink)] tabular-data">
            Sample Box ({count} {itemLabel})
          </p>
          <p className="truncate font-mono text-xs text-[var(--color-muted)]">
            {selectedSkus.map((sku) => sku.skuCode).join(", ")}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenInquiry}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
        >
          Send Inquiry
        </button>
      </div>
    </div>
  );
}
