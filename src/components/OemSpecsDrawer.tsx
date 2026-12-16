import { useEffect } from "react";
import { BrandConfig } from "../config/brand";

interface OemSpecsDrawerProps {
  isOpen: boolean;
  brand: BrandConfig;
  onClose: () => void;
}

export function OemSpecsDrawer({
  isOpen,
  brand,
  onClose,
}: OemSpecsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#231A15]/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="oem-specs-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-rule)] px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {brand.brandName}
            </p>
            <h2
              id="oem-specs-title"
              className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]"
            >
              Export &amp; Private-Label Specs
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            aria-label="Close specifications drawer"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="border-b border-[var(--color-rule)] pb-4 text-sm leading-relaxed text-[var(--color-muted)]">
            {brand.oemSpecs.leadNote}
          </p>

          <div className="divide-y divide-[var(--color-rule)]">
            {brand.oemSpecs.sections.map((section) => (
              <section key={section.title} className="py-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  {section.title}
                </h3>
                <dl className="mt-3 space-y-3.5">
                  {section.items.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1 sm:grid-cols-[140px_1fr] sm:gap-4"
                    >
                      <dt className="text-xs font-semibold text-[var(--color-ink)]">
                        {item.label}
                      </dt>
                      <dd className="text-xs leading-relaxed text-[var(--color-muted)] tabular-data">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--color-rule)] bg-[var(--color-muted-surface)] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6">
          <p className="text-xs text-[var(--color-muted)]">
            Need custom private-label pouches or destination COA dossiers? Note it
            inside your Sample Box inquiry.
          </p>
        </div>
      </div>
    </div>
  );
}
