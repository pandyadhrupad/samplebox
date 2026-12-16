import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { BrandConfig } from "../config/brand";
import { NAV_LINKS } from "./SiteHeader";

interface MobileNavDrawerProps {
  isOpen: boolean;
  brand: BrandConfig;
  onClose: () => void;
  onOpenBoothQr: () => void;
  onOpenOemSpecs: () => void;
}

export function MobileNavDrawer({
  isOpen,
  brand,
  onClose,
  onOpenBoothQr,
  onOpenOemSpecs,
}: MobileNavDrawerProps) {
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
      className="fixed inset-0 z-50 flex justify-end bg-[#231A15]/45 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xs flex-col border-l border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--color-rule)] px-5 py-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {brand.origin}
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-[var(--color-ink)]">
              {brand.brandName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            aria-label="Close navigation menu"
          >
            Close
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex-1 divide-y divide-[var(--color-rule)] px-5 py-2"
        >
          <NavLink
            to="/"
            end
            onClick={onClose}
            className={({ isActive }) =>
              `flex min-h-[48px] items-center justify-between text-sm transition-colors ${
                isActive
                  ? "font-semibold text-[var(--color-accent)]"
                  : "font-normal text-[var(--color-ink)]"
              }`
            }
          >
            <span>Home</span>
            <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
              →
            </span>
          </NavLink>

          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex min-h-[48px] items-center justify-between text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-[var(--color-accent)]"
                    : "font-normal text-[var(--color-ink)]"
                }`
              }
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
                →
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="space-y-2.5 border-t border-[var(--color-rule)] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBoothQr();
            }}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          >
            Booth QR Code
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenOemSpecs();
            }}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
          >
            OEM &amp; Export Specs
          </button>
        </div>
      </div>
    </div>
  );
}
