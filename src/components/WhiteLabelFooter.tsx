import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";
import { NAV_LINKS } from "./SiteHeader";

interface WhiteLabelFooterProps {
  brand: BrandConfig;
}

export function WhiteLabelFooter({ brand }: WhiteLabelFooterProps) {
  return (
    <footer className="mt-14 border-t border-[var(--color-rule)] bg-[var(--color-muted-surface)] py-8 text-xs text-[var(--color-muted)]">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 border-b border-[var(--color-rule)] pb-6 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="font-serif text-lg font-semibold text-[var(--color-ink)]">
              {brand.brandName}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
              {brand.streetAddress}, {brand.cityRegion}, {brand.country}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--color-muted)]">
              {brand.contactEmail} • {brand.boothLabel}
            </p>
          </div>

          <div className="sm:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
              Explore Snacks &amp; Trade
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-y-1.5 gap-x-4">
              <li>
                <Link
                  to="/"
                  className="hover:text-[var(--color-ink)] hover:underline underline-offset-4"
                >
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[var(--color-ink)] hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
              Quality &amp; Export
            </p>
            <p className="mt-2 leading-relaxed text-[var(--color-muted)]">
              {brand.complianceItems.join(" • ")}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-5 sm:flex-row sm:items-center sm:justify-between">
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
      </div>
    </footer>
  );
}
