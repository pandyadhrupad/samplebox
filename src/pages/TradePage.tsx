import { useState } from "react";
import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";
import { downloadBrandVCard } from "../lib/vcard";

interface TradePageProps {
  brand: BrandConfig;
  selectedCount: number;
  onOpenInquiry: () => void;
  onOpenOemSpecs: () => void;
}

export function TradePage({
  brand,
  selectedCount,
  onOpenInquiry,
  onOpenOemSpecs,
}: TradePageProps) {
  const [vcardSaved, setVcardSaved] = useState(false);

  const handleSaveVCard = () => {
    const portalUrl =
      typeof window !== "undefined" ? window.location.origin : undefined;
    downloadBrandVCard(brand, portalUrl);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 2500);
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="border-b border-[var(--color-rule)] pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Distribution • Imports • Private Label
        </p>
        <h1 className="mt-1.5 max-w-3xl font-serif text-3xl font-medium leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
          {brand.trade.headline}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
          {brand.trade.intro}
        </p>
      </div>

      {/* Partner Onboarding Tracks */}
      <section aria-label="B2B Partner Tracks" className="pt-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {brand.trade.partnerTracks.map((track) => (
            <article
              key={track.buyerType}
              className="flex flex-col justify-between rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-3">
                  <h2 className="font-serif text-xl font-medium text-[var(--color-ink)]">
                    {track.title}
                  </h2>
                  <span className="font-mono text-[11px] font-medium text-[var(--color-accent)] tabular-data">
                    MOQ: {track.moqRange}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {track.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[var(--color-ink)]">
                  {track.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-[var(--color-accent)]"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Logistics & Direct Contact Ledger */}
      <section className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--color-rule)] pt-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
            Ports &amp; Logistics
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]">
            Dispatch &amp; Container Consolidation
          </h2>
          <dl className="mt-4 divide-y divide-[var(--color-rule)] rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)]">
            {brand.trade.portSummary.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[160px_1fr] sm:gap-4"
              >
                <dt className="text-xs font-semibold text-[var(--color-ink)]">
                  {item.label}
                </dt>
                <dd className="text-xs leading-relaxed text-[var(--color-muted)] tabular-data">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            onClick={onOpenOemSpecs}
            className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border-b border-[var(--color-ink)] pb-0.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <span>Inspect Full Export &amp; Private-Label Specs</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-5 sm:p-6 lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
            {brand.boothLabel}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]">
            {brand.contactPerson}
          </h2>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            {brand.contactTitle}
          </p>

          <dl className="mt-4 space-y-2 border-y border-[var(--color-rule)] py-4 text-xs">
            <div>
              <dt className="font-medium text-[var(--color-muted)]">Address</dt>
              <dd className="mt-0.5 text-[var(--color-ink)]">
                {brand.streetAddress}, {brand.cityRegion}, {brand.country}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[var(--color-muted)]">
                Trade Email
              </dt>
              <dd className="mt-0.5 font-mono text-[var(--color-ink)]">
                {brand.contactEmail}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[var(--color-muted)]">
                WhatsApp Trade Desk
              </dt>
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
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Open Sample Inquiry ({selectedCount} selected)
              </button>
            ) : (
              <Link
                to="/products"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Select SKUs to Send Inquiry
              </Link>
            )}

            <button
              type="button"
              onClick={handleSaveVCard}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              {vcardSaved ? "Contact Saved ✓" : "Save Stall Contact (.vcf)"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
