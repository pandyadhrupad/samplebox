import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { BrandConfig } from "../config/brand";
import { NAV_LINKS } from "./SiteHeader";

interface MobileNavDrawerProps {
  isOpen: boolean;
  brand: BrandConfig;
  onClose: () => void;
}

export function MobileNavDrawer({
  isOpen,
  brand,
  onClose,
}: MobileNavDrawerProps) {
  const navigate = useNavigate();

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

  const handleWhereToBuy = () => {
    onClose();
    navigate("/find-us");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#231A15]/50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xs flex-col border-l border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-rule)] px-5 py-4">
          <p className="text-sm font-extrabold uppercase tracking-[-0.01em] text-[var(--color-ink)]">
            {brand.brandName}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-xs font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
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
              `flex min-h-[50px] items-center justify-between text-sm transition-colors ${
                isActive
                  ? "font-bold text-[var(--color-accent)]"
                  : "font-semibold text-[var(--color-ink)]"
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
                `flex min-h-[50px] items-center justify-between text-sm transition-colors ${
                  isActive
                    ? "font-bold text-[var(--color-accent)]"
                    : "font-semibold text-[var(--color-ink)]"
                }`
              }
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
                →
              </span>
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            onClick={onClose}
            className={({ isActive }) =>
              `flex min-h-[50px] items-center justify-between text-sm transition-colors ${
                isActive
                  ? "font-bold text-[var(--color-accent)]"
                  : "font-semibold text-[var(--color-ink)]"
              }`
            }
          >
            <span>Contact Us</span>
            <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
              →
            </span>
          </NavLink>
        </nav>

        <div className="border-t border-[var(--color-rule)] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={handleWhereToBuy}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--color-accent)] px-5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
          >
            Where to Buy
          </button>
        </div>
      </div>
    </div>
  );
}
