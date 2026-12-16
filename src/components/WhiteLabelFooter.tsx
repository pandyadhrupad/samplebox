import { BrandConfig } from "../config/brand";

interface WhiteLabelFooterProps {
  brand: BrandConfig;
}

export function WhiteLabelFooter({ brand }: WhiteLabelFooterProps) {
  return (
    <footer className="mt-12 border-t border-[var(--color-rule)] py-6 text-xs text-[var(--color-muted)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {brand.brandName} • {brand.origin}
        </p>
        <p>
          <a
            href={brand.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--color-rule)] underline-offset-4 transition-colors hover:text-[var(--color-ink)]"
          >
            {brand.agencyCredit}
          </a>
        </p>
      </div>
    </footer>
  );
}
