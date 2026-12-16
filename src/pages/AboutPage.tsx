import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";

interface AboutPageProps {
  brand: BrandConfig;
}

export function AboutPage({ brand }: AboutPageProps) {
  return (
    <div>
      <section className="mx-auto w-full max-w-5xl px-4 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          About &amp; Heritage • {brand.origin}
        </p>
        <h1 className="mt-1.5 max-w-3xl font-serif text-3xl font-medium leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
          {brand.heritage.headline}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-[15px]">
          {brand.heritage.summary}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--color-rule)] pt-7 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 text-sm leading-relaxed text-[var(--color-ink)] lg:col-span-7">
            {brand.heritage.sourcingParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="flex flex-col justify-between rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-5 lg:col-span-5">
            <p className="font-serif text-xl italic leading-relaxed text-[var(--color-ink)]">
              “{brand.heritage.leadershipQuote}”
            </p>
            <footer className="mt-4 border-t border-[var(--color-rule)] pt-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
              {brand.heritage.leadershipAttribution}
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Metrics Ledger */}
      <section className="border-y border-[var(--color-rule)] bg-[var(--color-linen)] py-8">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--color-rule)] rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] lg:grid-cols-4 lg:divide-y-0">
            {brand.heritage.metrics.map((metric) => (
              <div key={metric.label} className="p-4 sm:p-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-serif text-2xl font-medium text-[var(--color-ink)] tabular-data sm:text-3xl">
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

      {/* Editorial Photo Strip */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6 sm:pt-12">
        <div className="flex flex-col gap-2 border-b border-[var(--color-rule)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              From Harvest to Seal
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]">
              Sourcing &amp; Craftsmanship Archive
            </h2>
          </div>
          <Link
            to="/manufacturing"
            className="text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule)] underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Inspect Manufacturing &amp; QA →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {brand.heritage.galleryImages.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-linen)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-3.5 text-xs leading-relaxed text-[var(--color-muted)]">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
