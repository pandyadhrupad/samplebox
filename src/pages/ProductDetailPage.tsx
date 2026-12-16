import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CatalogSku, SpiceLevel } from "../data/catalog";
import { getSkuBySlug } from "../lib/catalogFilter";

interface ProductDetailPageProps {
  skus: CatalogSku[];
}

function SpiceMeter({ level }: { level: SpiceLevel }) {
  const filledCount = level === "Mild" ? 1 : level === "Chatpata" ? 2 : 3;
  return (
    <div className="inline-flex items-center gap-2">
      <span className="text-xs font-semibold text-[var(--color-muted)]">
        Spice Level:
      </span>
      <span
        className="inline-flex items-center gap-1"
        aria-label={`Spice level ${level}`}
      >
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            aria-hidden="true"
            className={`inline-block h-2.5 w-2.5 rounded-full border ${
              dot <= filledCount
                ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
                : "border-[var(--color-rule)] bg-transparent"
            }`}
          />
        ))}
      </span>
      <span className="text-xs font-bold text-[var(--color-ink)]">{level}</span>
    </div>
  );
}

export function ProductDetailPage({ skus }: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const sku = getSkuBySlug(skus, slug);
  const [selectedPack, setSelectedPack] = useState<string>(
    sku?.packFormats[0] ?? ""
  );

  useEffect(() => {
    if (sku) {
      setSelectedPack(sku.packFormats[0] ?? "");
    }
  }, [sku]);

  if (!sku) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
        <div className="rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-8 text-center">
          <h1 className="font-sans text-2xl font-extrabold uppercase text-[var(--color-ink)]">
            Snack Not Found
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            The requested snack could not be found in our current collection.
          </p>
          <Link
            to="/products"
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-accent)] px-6 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
          >
            Back to All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="pb-5">
        <Link
          to="/products"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to All Products</span>
        </Link>
      </nav>

      {/* Top Product Overview */}
      <section className="grid grid-cols-1 gap-8 border-b border-[var(--color-rule)] pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="aspect-square w-full overflow-hidden rounded-[12px] bg-[var(--color-muted-surface)]">
            <img
              src={sku.image}
              alt={sku.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center gap-2.5 text-xs">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: sku.variantColor }}
              aria-hidden="true"
            />
            <span className="font-bold uppercase tracking-[0.12em] text-[var(--color-ink)]">
              {sku.subCollection}
            </span>
          </div>

          <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
            {sku.name}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            {sku.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-6 border-y border-[var(--color-rule)] py-3.5">
            <SpiceMeter level={sku.spiceLevel} />
            <span className="text-xs font-semibold text-[var(--color-muted)]">
              Freshness:{" "}
              <strong className="text-[var(--color-ink)]">{sku.shelfLife}</strong>
            </span>
          </div>

          {/* Dietary Badges */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {sku.dietaryTags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--color-rule)] bg-[var(--color-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-olive)]"
              >
                ✓ {tag}
              </li>
            ))}
          </ul>

          {/* Pack Sizes */}
          <div className="mt-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Available Pack Sizes
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {sku.packFormats.map((format) => {
                const active = selectedPack === format;
                return (
                  <button
                    key={format}
                    type="button"
                    onClick={() => setSelectedPack(format)}
                    aria-pressed={active}
                    className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-bold tabular-data transition-colors ${
                      active
                        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                        : "border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                    }`}
                  >
                    {format}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/find-us"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-accent)] px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
            >
              Where to Buy ({selectedPack}) →
            </Link>
            <Link
              to="/products"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-surface)] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              Explore All Snacks
            </Link>
          </div>
        </div>
      </section>

      {/* Macro Ingredient Photo Cards with Bold 2-Word Overlays */}
      <section aria-label="Whole-Food Ingredients" className="py-12">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Inside Every Pouch
        </p>
        <h2 className="mt-1.5 font-sans text-2xl font-extrabold uppercase tracking-[-0.015em] text-[var(--color-ink)] sm:text-3xl">
          Simple, Honest Ingredients
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {sku.macroIngredients.map((tile) => (
            <div
              key={tile.label}
              className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[var(--color-muted-surface)]"
            >
              <img
                src={tile.image}
                alt={tile.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[#231A15]/85 px-4 py-3 text-[var(--color-paper)]">
                <p className="font-sans text-lg font-extrabold uppercase tracking-tight">
                  {tile.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lower Two-Column Ingredients + Nutrition Facts */}
      <section className="grid grid-cols-1 gap-8 border-t border-[var(--color-rule)] pt-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
            <h2 className="font-sans text-xl font-extrabold uppercase tracking-[-0.01em] text-[var(--color-ink)]">
              Ingredients &amp; Allergens
            </h2>

            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Ingredients
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]">
                {sku.ingredients}
              </p>
            </div>

            <div className="mt-5 border-t border-[var(--color-rule)] pt-5">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]">
                Allergen Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]">
                {sku.allergens}
              </p>
            </div>
          </div>
        </div>

        {/* Crisp White Boxed Nutrition Facts Panel */}
        <div className="lg:col-span-5">
          <div className="rounded-[6px] border-2 border-[var(--color-ink)] bg-[var(--color-surface)] p-6 tabular-data">
            <h2 className="border-b-4 border-[var(--color-ink)] pb-2 font-sans text-2xl font-extrabold uppercase text-[var(--color-ink)]">
              Nutrition Facts
            </h2>
            <p className="border-b border-[var(--color-ink)] py-2 text-xs text-[var(--color-ink)]">
              Serving Size: <strong>{sku.nutritionFacts.servingSize}</strong>
            </p>
            <div className="flex items-baseline justify-between border-b-4 border-[var(--color-ink)] py-2.5">
              <span className="text-sm font-bold text-[var(--color-ink)]">
                Energy
              </span>
              <span className="text-2xl font-extrabold text-[var(--color-ink)]">
                {sku.nutritionFacts.energyKcal} kcal
              </span>
            </div>

            <dl className="divide-y divide-[var(--color-rule)] text-xs">
              <div className="flex justify-between py-2.5">
                <dt className="font-bold text-[var(--color-ink)]">Protein</dt>
                <dd className="font-semibold text-[var(--color-ink)]">
                  {sku.nutritionFacts.proteinG}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-bold text-[var(--color-ink)]">
                  Total Carbohydrates
                </dt>
                <dd className="font-semibold text-[var(--color-ink)]">
                  {sku.nutritionFacts.carbsG}
                </dd>
              </div>
              <div className="flex justify-between py-2.5 pl-4">
                <dt className="text-[var(--color-muted)]">Total Sugars</dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.sugarG}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-bold text-[var(--color-ink)]">
                  Total Fat (Groundnut Oil)
                </dt>
                <dd className="font-semibold text-[var(--color-ink)]">
                  {sku.nutritionFacts.totalFatG}
                </dd>
              </div>
              <div className="flex justify-between py-2.5 pl-4">
                <dt className="text-[var(--color-muted)]">Saturated Fat</dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.saturatedFatG}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="font-bold text-[var(--color-ink)]">Sodium</dt>
                <dd className="font-semibold text-[var(--color-ink)]">
                  {sku.nutritionFacts.sodiumMg} mg
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
