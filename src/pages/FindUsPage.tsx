import { useState } from "react";
import { QuickCommerceWordmark } from "../components/QuickCommerceLogos";
import { BrandConfig, StoreLocatorEntry } from "../config/brand";

interface FindUsPageProps {
  brand: BrandConfig;
}

type CityFilter = "All" | StoreLocatorEntry["city"];

const CITY_FILTERS: { label: string; value: CityFilter }[] = [
  { label: "All Cities", value: "All" },
  { label: "Vadodara", value: "Vadodara" },
  { label: "Ahmedabad & Surat", value: "Ahmedabad & Surat" },
  { label: "Mumbai & Pune", value: "Mumbai & Pune" },
  { label: "Bengaluru & Delhi NCR", value: "Bengaluru & Delhi NCR" },
];

export function FindUsPage({ brand }: FindUsPageProps) {
  const [activeCity, setActiveCity] = useState<CityFilter>("All");

  const visibleStores =
    activeCity === "All"
      ? brand.storeLocations
      : brand.storeLocations.filter((loc) => loc.city === activeCity);

  const onlineChannels = brand.quickCommerce.filter((c) => c.id !== "retail");

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      {/* Quick-Commerce Hero Band */}
      <section className="rounded-[12px] bg-[var(--color-accent)] p-6 text-[var(--color-accent-ink)] sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2EBE0]">
          Quick Commerce &amp; Online Delivery
        </p>
        <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-accent-ink)] sm:text-4xl">
          Where to Find Narmada Heritage
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/90 sm:text-base">
          Get fresh groundnut-oil namkeen and farsan delivered in minutes through
          our quick-commerce partners, or visit a neighborhood partner store below.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {onlineChannels.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-[8px] bg-[var(--color-surface)] p-5 text-[var(--color-ink)] transition-transform hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <QuickCommerceWordmark id={channel.id} name={channel.name} />
                  <span className="rounded-full bg-[var(--color-muted-surface)] px-3 py-1 text-[11px] font-bold text-[var(--color-accent)]">
                    {channel.deliveryEta}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--color-muted)]">
                  {channel.tagline}
                </p>
              </div>
              <span className="mt-4 text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--color-accent)]">
                Shop on {channel.name} →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* City Retail Store Locator */}
      <section aria-label="Retail Store Locator" className="pt-12">
        <div className="flex flex-col gap-3 border-b border-[var(--color-rule)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Retail Store Locator
            </p>
            <h2 className="mt-1 font-sans text-2xl font-extrabold uppercase tracking-[-0.015em] text-[var(--color-ink)] sm:text-3xl">
              Find Us in Stores Near You
            </h2>
          </div>

          <nav
            aria-label="Filter stores by city"
            className="flex max-w-full items-center gap-5 overflow-x-auto pb-px"
          >
            {CITY_FILTERS.map((filter) => {
              const active = activeCity === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveCity(filter.value)}
                  aria-pressed={active}
                  className={`-mb-px inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap border-b-2 py-2 text-[13px] transition-colors ${
                    active
                      ? "border-[var(--color-accent)] font-bold text-[var(--color-ink)]"
                      : "border-transparent font-semibold text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleStores.map((loc) => (
            <article
              key={loc.id}
              className="flex flex-col justify-between rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  {loc.city}
                </p>
                <h3 className="mt-1.5 font-sans text-lg font-extrabold text-[var(--color-ink)]">
                  {loc.storeName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  {loc.neighborhood}
                </p>
                <p className="mt-3 border-t border-[var(--color-rule)] pt-3 text-xs font-medium text-[var(--color-ink)]">
                  {loc.availability}
                </p>
              </div>

              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-xs font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                Open in Google Maps →
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
