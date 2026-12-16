import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";

interface ManufacturingPageProps {
  brand: BrandConfig;
  onOpenOemSpecs: () => void;
}

export function ManufacturingPage({
  brand,
  onOpenOemSpecs,
}: ManufacturingPageProps) {
  return (
    <div>
      <section className="mx-auto w-full max-w-5xl px-4 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Makarpura GIDC Plant • Vadodara
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-medium leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
              {brand.manufacturing.headline}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {brand.manufacturing.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenOemSpecs}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] hover:opacity-92"
          >
            Export &amp; Private-Label Specs
          </button>
        </div>

        <figure className="mt-7 overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-linen)]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={brand.manufacturing.facilityImage}
              alt={brand.manufacturing.facilityImageAlt}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="border-t border-[var(--color-rule)] bg-[var(--color-paper)] px-4 py-2.5 text-xs text-[var(--color-muted)]">
            {brand.manufacturing.facilityImageAlt}
          </figcaption>
        </figure>
      </section>

      {/* 4-Stage Process Ledger */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6">
        <div className="border-b border-[var(--color-rule)] pb-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
            Process &amp; Quality Gates
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]">
            Four-Stage Hygienic Processing Ledger
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {brand.manufacturing.stages.map((stage) => (
            <article
              key={stage.step}
              className="flex flex-col justify-between rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--color-accent)] tabular-data">
                  STAGE {stage.step}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-[var(--color-ink)]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {stage.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--color-rule)] pt-3 font-mono text-[11px] text-[var(--color-ink)] tabular-data">
                {stage.protocol}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* QA Readiness Charter */}
      <section className="border-t border-[var(--color-rule)] bg-[var(--color-linen)] py-10">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                Audit &amp; Lab Compliance
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]">
                Export Quality Assurance Protocols
              </h2>
              <ul className="mt-4 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
                {brand.manufacturing.qaStandards.map((standard) => (
                  <li
                    key={standard}
                    className="py-2.5 text-sm text-[var(--color-ink)]"
                  >
                    {standard}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                Documentation &amp; Packaging
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                Need full details on nitrogen pouches, PET jar sizes, FCL container
                counts, or destination COA documentation?
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onOpenOemSpecs}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
                >
                  Open Export &amp; OEM Specs
                </button>
                <Link
                  to="/products"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                >
                  Select SKUs for Sample Box
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
