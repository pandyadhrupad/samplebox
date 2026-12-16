import { Link, NavLink } from "react-router-dom";
import { BrandConfig } from "../config/brand";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/manufacturing", label: "Manufacturing" },
  { to: "/trade", label: "Exports & Contact" },
];

interface SiteHeaderProps {
  brand: BrandConfig;
  selectedCount: number;
  onOpenInquiryOrCatalog: () => void;
  onOpenBoothQr: () => void;
  onOpenMobileMenu: () => void;
}

export function SiteHeader({
  brand,
  selectedCount,
  onOpenInquiryOrCatalog,
  onOpenBoothQr,
  onOpenMobileMenu,
}: SiteHeaderProps) {
  return (
    <header className="border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
      <div className="mx-auto w-full max-w-5xl px-4 pt-5 pb-3 sm:px-6 sm:pt-7 sm:pb-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {brand.origin}
            </p>
            <Link
              to="/"
              className="mt-1 inline-block font-serif text-[22px] leading-[1.12] font-medium tracking-[-0.015em] text-[var(--color-ink)] sm:text-[2.125rem] sm:leading-[1.1]"
            >
              {brand.brandName}
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenBoothQr}
              className="hidden cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2 text-xs font-medium tracking-[0.02em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] sm:inline-flex min-h-[42px]"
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
              className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92 sm:px-4 sm:text-xs min-h-[42px]"
            >
              {selectedCount > 0 ? (
                <span>
                  Sample Box (<span className="tabular-data">{selectedCount}</span>)
                </span>
              ) : (
                <span>Sample Box</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-2.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)] md:hidden"
              aria-label="Open navigation menu"
            >
              Menu
            </button>
          </div>
        </div>

        <nav
          aria-label="Primary navigation"
          className="mt-4 hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `-mb-px border-b-2 py-2.5 text-[13px] transition-colors ${
                  isActive
                    ? "border-[var(--color-accent)] font-semibold text-[var(--color-ink)]"
                    : "border-transparent font-normal text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
