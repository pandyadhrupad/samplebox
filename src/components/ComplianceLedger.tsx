interface ComplianceLedgerProps {
  items: string[];
  onOpenOemSpecs: () => void;
}

export function ComplianceLedger({
  items,
  onOpenOemSpecs,
}: ComplianceLedgerProps) {
  return (
    <section
      aria-label="Export compliance and private-label readiness"
      className="border-y border-[var(--color-rule)] py-3"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--color-muted)]">
          {items.map((item, idx) => (
            <li key={item} className="inline-flex items-center gap-2.5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[var(--color-rule)]">
                  •
                </span>
              )}
              <span className="font-medium text-[var(--color-ink)]">{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpenOemSpecs}
          className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 border-b border-[var(--color-ink)] pb-0.5 text-xs font-medium tracking-[0.02em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          <span>Export &amp; Private-Label Specs</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
