import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";

interface AboutPageProps {
  brand: BrandConfig;
  onOpenOemSpecs: () => void;
}

export function AboutPage({ brand, onOpenOemSpecs }: AboutPageProps) {
  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-4 pt-7 pb-10 sm:px-6 sm:pt-11">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Our Story, Craft &amp; Quality • {brand.origin}
        </p>
        <h1 className="mt-1.5 max-w-3xl font-serif text-3xl font-semibold leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
          {brand.about.headline}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          {brand.about.summary}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--color-rule)] pt-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 text-sm leading-relaxed text-[var(--color-ink)] lg:col-span-6">
            {brand.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Explore Snacks Catalog
              </Link>
              <button
                type="button"
                onClick={onOpenOemSpecs}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                OEM &amp; Packing Specs
              </button>
            </div>
          </div>

          <figure className="overflow-hidden rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={brand.about.facilityImage}
                alt={brand.about.facilityAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[var(--color-rule)] px-4 py-2.5 text-xs text-[var(--color-muted)]">
              {brand.about.facilityAlt}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Production Scale Metrics */}
      <section className="border-y border-[var(--color-rule)] bg-[var(--color-muted-surface)] py-8">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--color-rule)] rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] lg:grid-cols-4 lg:divide-y-0">
            {brand.about.metrics.map((metric) => (
              <div key={metric.label} className="p-4 sm:p-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-serif text-2xl font-semibold text-[var(--color-ink)] tabular-data sm:text-3xl">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {metric.note}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4-Step Hygienic Roasting & Nitrogen-Flushed Packaging Process */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12">
        <div className="border-b border-[var(--color-rule)] pb-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-olive)]">
            4-Step Process Ledger
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)]">
            Hygienic Roasting &amp; Nitrogen-Flushed Export Packing
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {brand.about.stages.map((stage) => (
            <article
              key={stage.step}
              className="flex flex-col justify-between rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--color-accent)] tabular-data">
                  STAGE {stage.step}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[var(--color-ink)]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {stage.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--color-rule)] pt-3 font-mono text-[11px] text-[var(--color-olive)] tabular-data">
                ✓ {stage.protocol}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
