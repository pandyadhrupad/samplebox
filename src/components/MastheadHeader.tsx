import { BrandConfig } from "../config/brand";

interface MastheadHeaderProps {
  brand: BrandConfig;
  selectedCount: number;
  onRequestSampleBox: () => void;
  onOpenBoothQr: () => void;
}

export function MastheadHeader({
  brand,
  selectedCount,
  onRequestSampleBox,
  onOpenBoothQr,
}: MastheadHeaderProps) {
  return (
    <header className="pt-6 pb-6 sm:pt-10 sm:pb-8">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
            {brand.origin}
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-medium tracking-[-0.015em] text-[var(--color-ink)] sm:text-[2.625rem] sm:leading-[1.08]">
            {brand.brandName}
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenBoothQr}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2 text-xs font-medium tracking-[0.02em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] min-h-[40px]"
          aria-label="Open Booth QR Code"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <rect x="3.25" y="3.25" width="1.5" height="1.5" fill="currentColor" />
            <rect
              x="9.5"
              y="1.5"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <rect x="11.25" y="3.25" width="1.5" height="1.5" fill="currentColor" />
            <rect
              x="1.5"
              y="9.5"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <rect x="3.25" y="11.25" width="1.5" height="1.5" fill="currentColor" />
            <path
              d="M9.5 9.5H11.5V11.5H9.5V9.5ZM12.5 9.5H14.5V11.5H12.5V9.5ZM9.5 12.5H11.5V14.5H9.5V12.5ZM12.5 12.5H14.5V14.5H12.5V12.5Z"
              fill="currentColor"
            />
          </svg>
          <span>Booth QR</span>
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-[15px]">
          {brand.tagline}
        </p>

        <button
          type="button"
          onClick={onRequestSampleBox}
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92 sm:w-auto min-h-[42px]"
        >
          {selectedCount > 0 ? (
            <span>
              Request Sample Box (
              <span className="tabular-data">{selectedCount}</span>)
            </span>
          ) : (
            <span>Request Sample Box</span>
          )}
        </button>
      </div>
    </header>
  );
}
