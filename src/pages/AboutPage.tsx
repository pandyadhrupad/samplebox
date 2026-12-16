import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";

interface AboutPageProps {
  brand: BrandConfig;
}

export function AboutPage({ brand }: AboutPageProps) {
  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Our Story &amp; Clean Ingredient Craft • {brand.origin}
        </p>
        <h1 className="mt-2 max-w-3xl font-sans text-3xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
          {brand.about.headline}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
          {brand.about.summary}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--color-rule)] pt-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base lg:col-span-6">
            {brand.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                to="/products"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--color-accent)] px-7 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Explore Our Snacks
              </Link>
              <Link
                to="/find-us"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-surface)] px-6 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                Where to Buy
              </Link>
            </div>
          </div>

          <figure className="overflow-hidden rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={brand.about.facilityImage}
                alt={brand.about.facilityAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[var(--color-rule)] px-4 py-3 text-xs text-[var(--color-muted)]">
              {brand.about.facilityAlt}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Kitchen Metrics */}
      <section className="border-y border-[var(--color-rule)] bg-[var(--color-muted-surface)] py-10">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {brand.about.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5"
              >
                <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-sans text-3xl font-extrabold text-[var(--color-ink)] tabular-data">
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

      {/* 4-Step Craft Standards */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6">
        <div className="border-b border-[var(--color-rule)] pb-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-olive)]">
            How We Make It
          </p>
          <h2 className="mt-1 font-sans text-2xl font-extrabold uppercase tracking-[-0.015em] text-[var(--color-ink)] sm:text-3xl">
            Small-Batch Kitchen Standards
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {brand.about.stages.map((stage) => (
            <article
              key={stage.step}
              className="flex flex-col justify-between rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6"
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--color-accent)] tabular-data">
                  Step {stage.step}
                </p>
                <h3 className="mt-1.5 font-sans text-xl font-extrabold text-[var(--color-ink)]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {stage.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--color-rule)] pt-3 text-xs font-semibold text-[var(--color-olive)]">
                ✓ {stage.highlight}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
