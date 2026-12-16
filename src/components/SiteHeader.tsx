import { Link, NavLink } from "react-router-dom";
import { BrandConfig } from "../config/brand";

export const NAV_LINKS = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "Our Story" },
  { to: "/find-us", label: "Find Us" },
];

interface SiteHeaderProps {
  brand: BrandConfig;
  selectedCount: number;
  onOpenInquiryOrCatalog: () => void;
  onOpenOemSpecs: () => void;
  onOpenBoothQr: () => void;
  onOpenMobileMenu: () => void;
}

export function SiteHeader({
  brand,
  selectedCount,
  onOpenInquiryOrCatalog,
  onOpenOemSpecs,
  onOpenBoothQr,
  onOpenMobileMenu,
}: SiteHeaderProps) {
  return (
    <header className="border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {brand.origin}
            </p>
            <Link
              to="/"
              className="mt-0.5 inline-block font-serif text-[21px] leading-[1.12] font-semibold tracking-[-0.015em] text-[var(--color-ink)] sm:text-[1.75rem]"
            >
              {brand.brandName}
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `min-h-[44px] inline-flex items-center border-b-2 text-[13px] transition-colors ${
                    isActive
                      ? "border-[var(--color-accent)] font-semibold text-[var(--color-ink)]"
                      : "border-transparent font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={onOpenOemSpecs}
              className="inline-flex min-h-[44px] cursor-pointer items-center border-b-2 border-transparent text-[13px] font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            >
              OEM &amp; Export
            </button>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenBoothQr}
              className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium tracking-[0.02em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] sm:inline-flex"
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

            <button
              type="button"
              onClick={onOpenInquiryOrCatalog}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92 sm:px-4 sm:text-xs"
            >
              {selectedCount > 0 ? (
                <span>
                  Sample Box (<span className="tabular-data">{selectedCount}</span>)
                </span>
              ) : (
                <span>Sample Box (0)</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-2.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)] md:hidden"
              aria-label="Open navigation menu"
            >
              Menu
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
