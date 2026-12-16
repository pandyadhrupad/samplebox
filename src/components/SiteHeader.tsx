import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { BrandConfig } from "../config/brand";

export const NAV_LINKS = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "Our Story" },
  { to: "/find-us", label: "Find Us" },
  { to: "/faq", label: "FAQ" },
];

interface SiteHeaderProps {
  brand: BrandConfig;
  onOpenMobileMenu: () => void;
}

export function SiteHeader({ brand, onOpenMobileMenu }: SiteHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleWhereToBuy = () => {
    if (location.pathname === "/") {
      const target = document.getElementById("where-to-buy");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate("/find-us");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="min-w-0 font-sans text-lg font-extrabold tracking-[-0.025em] text-[var(--color-ink)] uppercase sm:text-xl"
        >
          {brand.brandName}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center border-b-2 text-[13px] tracking-[0.02em] transition-colors ${
                  isActive
                    ? "border-[var(--color-accent)] font-bold text-[var(--color-ink)]"
                    : "border-transparent font-semibold text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={handleWhereToBuy}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-accent)] px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
          >
            Where to Buy
          </button>
        </nav>

        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] hover:border-[var(--color-ink)] md:hidden"
          aria-label="Open navigation menu"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 5.5H17M3 10H17M3 14.5H17"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
