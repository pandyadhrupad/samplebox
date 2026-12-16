import { useState } from "react";
import { Link } from "react-router-dom";
import { BrandConfig, LocatorEntry } from "../config/brand";
import { downloadBrandVCard } from "../lib/vcard";

interface FindUsPageProps {
  brand: BrandConfig;
  selectedCount: number;
  onOpenInquiry: () => void;
  onOpenOemSpecs: () => void;
}

type RegionFilter = "All" | LocatorEntry["region"];

const REGION_FILTERS: { label: string; value: RegionFilter }[] = [
  { label: "All Channels", value: "All" },
  { label: "Vadodara Factory", value: "Vadodara Factory" },
  { label: "State Super-Stockists", value: "State Super-Stockists" },
  { label: "International Export Desk", value: "International Export Desk" },
];

export function FindUsPage({
  brand,
  selectedCount,
  onOpenInquiry,
  onOpenOemSpecs,
}: FindUsPageProps) {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>("All");
  const [vcardSaved, setVcardSaved] = useState(false);

  const visibleLocations =
    activeRegion === "All"
      ? brand.locations
      : brand.locations.filter((loc) => loc.region === activeRegion);

  const expoMeetingUrl = `https://wa.me/${brand.whatsappNumber.replace(
    /[^\d]/g,
    ""
  )}?text=${encodeURIComponent(
    `STALL MEETING REQUEST — ${brand.brandName}\nEvent: ${brand.expoBanner.eventName} (${brand.expoBanner.hallAndBooth})\nHello Export Trade Desk, I would like to book a B2B tasting & distributor meeting at your stall.`
  )}`;

  const handleSaveVCard = () => {
    const portalUrl =
      typeof window !== "undefined" ? window.location.origin : undefined;
    downloadBrandVCard(brand, portalUrl);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 2500);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      {/* Khadhya Khurak Expo Banner */}
      <section className="rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-accent)] p-6 text-[var(--color-accent-ink)] sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3ECE0]">
              {brand.expoBanner.datesAndCity} • {brand.expoBanner.hallAndBooth}
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-semibold text-[var(--color-accent-ink)] sm:text-4xl">
              Visit Us at {brand.expoBanner.eventName}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#FBF7F0]/90">
              {brand.expoBanner.note}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
            <a
              href={expoMeetingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] border border-[var(--color-paper)] bg-[var(--color-paper)] px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ink)] hover:opacity-95 lg:w-auto"
            >
              Book Stall Meeting on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleSaveVCard}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[#FBF7F0]/60 bg-transparent px-5 py-2.5 text-xs font-medium text-[var(--color-accent-ink)] hover:border-[var(--color-paper)] lg:w-auto"
            >
              {vcardSaved ? "Contact Saved ✓" : "Save Stall Contact (.vcf)"}
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Region / Channel Locator */}
      <section aria-label="Factory and Distributor Locator" className="pt-10">
        <div className="flex flex-col gap-3 border-b border-[var(--color-rule)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Where to Find Us
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)]">
              Factory, Super-Stockists &amp; Export Desk
            </h2>
          </div>

          <nav
            aria-label="Filter locations by channel"
            className="flex max-w-full items-center gap-5 overflow-x-auto pb-px"
          >
            {REGION_FILTERS.map((filter) => {
              const active = activeRegion === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveRegion(filter.value)}
                  aria-pressed={active}
                  className={`-mb-px inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap border-b-2 py-2 text-[13px] transition-colors ${
                    active
                      ? "border-[var(--color-accent)] font-semibold text-[var(--color-ink)]"
                      : "border-transparent font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {visibleLocations.map((loc) => (
            <article
              key={loc.id}
              className="flex flex-col justify-between rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  {loc.region}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[var(--color-ink)]">
                  {loc.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[var(--color-ink)]">
                  {loc.city}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  {loc.address}
                </p>
                <p className="mt-3 border-t border-[var(--color-rule)] pt-3 text-xs text-[var(--color-ink)]">
                  {loc.channelNote}
                </p>
              </div>

              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                Open in Google Maps →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Partner Tracks & Quick Distributor Inquiry */}
      <section className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--color-rule)] pt-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink)]">
            Distributor &amp; Export Onboarding Tracks
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {brand.partnerTracks.map((track) => (
              <div
                key={track.buyerType}
                className="rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-4"
              >
                <p className="font-serif text-lg font-semibold text-[var(--color-ink)]">
                  {track.title}
                </p>
                <p className="mt-1 font-mono text-[11px] font-medium text-[var(--color-olive)] tabular-data">
                  MOQ: {track.moq}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  {track.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-muted-surface)] p-5 sm:p-6 lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
            Direct Trade Desk
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)]">
            {brand.contactPerson}
          </h2>
          <dl className="mt-4 space-y-2 border-y border-[var(--color-rule)] py-4 text-xs">
            <div>
              <dt className="font-medium text-[var(--color-muted)]">Email</dt>
              <dd className="mt-0.5 font-mono text-[var(--color-ink)]">
                {brand.contactEmail}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[var(--color-muted)]">WhatsApp</dt>
              <dd className="mt-0.5 font-mono text-[var(--color-ink)] tabular-data">
                +{brand.whatsappNumber}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-col gap-2.5">
            {selectedCount > 0 ? (
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Send Sample Box Inquiry ({selectedCount})
              </button>
            ) : (
              <Link
                to="/products"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Select Snack SKUs for Sample Box
              </Link>
            )}

            <button
              type="button"
              onClick={onOpenOemSpecs}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              Inspect OEM &amp; FCL Packing Specs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
