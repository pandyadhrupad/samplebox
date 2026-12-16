import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PackShotCard } from "../components/PackShotCard";
import { BrandConfig } from "../config/brand";
import { CatalogSku, SpiceLevel } from "../data/catalog";
import { getSkuBySlug } from "../lib/catalogFilter";

interface ProductDetailPageProps {
  brand: BrandConfig;
  skus: CatalogSku[];
  selectedIds: Set<string>;
  onToggleSku: (skuId: string) => void;
}

function SpiceMeter({ level }: { level: SpiceLevel }) {
  const filledCount = level === "Mild" ? 1 : level === "Chatpata" ? 2 : 3;
  return (
    <div className="inline-flex items-center gap-2">
      <span className="text-xs font-medium text-[var(--color-muted)]">
        Spice Level:
      </span>
      <span className="inline-flex items-center gap-1" aria-label={`Spice level ${level}`}>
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
      <span className="text-xs font-semibold text-[var(--color-ink)]">
        {level}
      </span>
    </div>
  );
}

export function ProductDetailPage({
  brand,
  skus,
  selectedIds,
  onToggleSku,
}: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const sku = getSkuBySlug(skus, slug);

  const [selectedPack, setSelectedPack] = useState<string>(
    sku?.packFormats[0] ?? ""
  );
  const [activeTab, setActiveTab] = useState<"ingredients" | "trade">(
    "ingredients"
  );

  useEffect(() => {
    if (sku) {
      setSelectedPack(sku.packFormats[0] ?? "");
      setActiveTab("ingredients");
    }
  }, [sku]);

  if (!sku) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 text-center">
          <h1 className="font-serif text-2xl font-semibold text-[var(--color-ink)]">
            Snack SKU Not Found
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            The requested product could not be located in our current Namkeen &amp;
            Farsan catalog.
          </p>
          <Link
            to="/products"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
          >
            Back to Snacks Catalog
          </Link>
        </div>
      </div>
    );
  }

  const isSelected = selectedIds.has(sku.id);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
      <nav aria-label="Breadcrumb" className="pb-5">
        <Link
          to="/products"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Snacks Catalog</span>
        </Link>
      </nav>

      {/* Top SKU Hero Grid */}
      <section className="grid grid-cols-1 gap-8 border-b border-[var(--color-rule)] pb-10 lg:grid-cols-12 lg:items-start">
        <div className="rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-5">
          <div
            className="mx-auto flex items-center justify-center rounded-[2px] bg-[var(--color-paper)] py-6"
            style={{ borderTop: `4px solid ${sku.variantColor}` }}
          >
            <PackShotCard
              image={sku.image}
              imageAlt={sku.imageAlt}
              brandName={brand.brandName}
              title={sku.name}
              subCollection={sku.subCollection}
              variantColor={sku.variantColor}
              netWeightLabel={sku.netWeightLabel}
              size="lg"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className="inline-block h-2.5 w-2.5 rounded-[1px]"
              style={{ backgroundColor: sku.variantColor }}
              aria-hidden="true"
            />
            <span className="font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
              {sku.subCollection}
            </span>
            <span className="text-[var(--color-rule)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[var(--color-muted)] tabular-data">
              {sku.skuCode} • HSN {sku.hsnCode}
            </span>
          </div>

          <h1 className="mt-2 font-serif text-3xl font-semibold leading-[1.1] text-[var(--color-ink)] sm:text-4xl">
            {sku.name}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            {sku.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-[var(--color-rule)] py-3">
            <SpiceMeter level={sku.spiceLevel} />
          </div>

          {/* Dietary Badges */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {sku.dietaryTags.map((tag) => (
              <li
                key={tag}
                className="rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-olive)]"
              >
                ✓ {tag}
              </li>
            ))}
          </ul>

          {/* Interactive Pack-Size Selector */}
          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Available Pack Formats (Select Preferred Sample Size)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {sku.packFormats.map((format) => {
                const active = selectedPack === format;
                return (
                  <button
                    key={format}
                    type="button"
                    onClick={() => setSelectedPack(format)}
                    aria-pressed={active}
                    className={`min-h-[44px] cursor-pointer rounded-[2px] border px-3.5 py-2 text-xs font-medium tabular-data transition-colors ${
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

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onToggleSku(sku.id)}
              aria-pressed={isSelected}
              className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-[2px] border px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-colors ${
                isSelected
                  ? "border-[var(--color-olive)] bg-[var(--color-olive)]"
                  : "border-[var(--color-accent)] bg-[var(--color-accent)] hover:opacity-92"
              }`}
            >
              {isSelected ? "Added to Sample Box ✓" : "+ Add to Sample Box"}
            </button>

            <span className="text-xs text-[var(--color-muted)] tabular-data">
              Shelf Life: <strong className="text-[var(--color-ink)]">{sku.shelfLife}</strong> • MOQ:{" "}
              <strong className="text-[var(--color-ink)]">{sku.moq}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Macro Ingredient Photo Cards */}
      <section aria-label="Macro Ingredients" className="py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Inside Every Pouch
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-[var(--color-ink)]">
          Primary Whole-Food Inputs
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {sku.macroIngredients.map((tile) => (
            <div
              key={tile.label}
              className="relative overflow-hidden rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-[var(--color-rule)] bg-[#231A15] px-4 py-3 text-[var(--color-paper)]">
                <p className="font-serif text-xl font-semibold tracking-wide">
                  {tile.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lower Two-Column Tabs + Nutrition Facts */}
      <section className="grid grid-cols-1 gap-8 border-t border-[var(--color-rule)] pt-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex border-b border-[var(--color-rule)]">
            <button
              type="button"
              onClick={() => setActiveTab("ingredients")}
              aria-pressed={activeTab === "ingredients"}
              className={`-mb-px min-h-[44px] cursor-pointer border-b-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                activeTab === "ingredients"
                  ? "border-[var(--color-accent)] text-[var(--color-ink)]"
                  : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              Ingredients &amp; Allergens
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("trade")}
              aria-pressed={activeTab === "trade"}
              className={`-mb-px min-h-[44px] cursor-pointer border-b-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                activeTab === "trade"
                  ? "border-[var(--color-accent)] text-[var(--color-ink)]"
                  : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              Trade, HSN &amp; Packaging Specs
            </button>
          </div>

          {activeTab === "ingredients" ? (
            <div className="mt-5 space-y-4 rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Declared Ingredients
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
                  {sku.ingredients}
                </p>
              </div>
              <div className="border-t border-[var(--color-rule)] pt-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  Allergen &amp; Compliance Note
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
                  {sku.allergens}
                </p>
              </div>
            </div>
          ) : (
            <dl className="mt-5 divide-y divide-[var(--color-rule)] rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)]">
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[160px_1fr]">
                <dt className="text-xs font-semibold text-[var(--color-ink)]">
                  SKU &amp; HSN Code
                </dt>
                <dd className="font-mono text-xs text-[var(--color-ink)] tabular-data">
                  {sku.skuCode} • HSN {sku.hsnCode}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[160px_1fr]">
                <dt className="text-xs font-semibold text-[var(--color-ink)]">
                  Pack Formats
                </dt>
                <dd className="text-xs text-[var(--color-ink)] tabular-data">
                  {sku.packFormats.join(" • ")}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[160px_1fr]">
                <dt className="text-xs font-semibold text-[var(--color-ink)]">
                  Master Carton Specs
                </dt>
                <dd className="text-xs text-[var(--color-ink)] tabular-data">
                  {sku.cartonSpecs}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[160px_1fr]">
                <dt className="text-xs font-semibold text-[var(--color-ink)]">
                  Shelf Life &amp; MOQ
                </dt>
                <dd className="text-xs text-[var(--color-ink)] tabular-data">
                  {sku.shelfLife} • Minimum Order {sku.moq}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[160px_1fr]">
                <dt className="text-xs font-semibold text-[var(--color-ink)]">
                  Export Notes
                </dt>
                <dd className="text-xs text-[var(--color-muted)]">
                  {sku.exportNotes}
                </dd>
              </div>
            </dl>
          )}
        </div>

        {/* Boxed Nutrition Facts Panel */}
        <div className="lg:col-span-5">
          <div className="rounded-[2px] border-2 border-[var(--color-ink)] bg-[var(--color-surface)] p-5 tabular-data">
            <h2 className="border-b-4 border-[var(--color-ink)] pb-2 font-serif text-2xl font-bold text-[var(--color-ink)]">
              Nutrition Facts
            </h2>
            <p className="border-b border-[var(--color-ink)] py-2 text-xs text-[var(--color-ink)]">
              Serving Size: <strong>{sku.nutritionFacts.servingSize}</strong>
            </p>
            <div className="flex items-baseline justify-between border-b-4 border-[var(--color-ink)] py-2.5">
              <span className="text-sm font-bold text-[var(--color-ink)]">
                Energy
              </span>
              <span className="text-2xl font-bold text-[var(--color-ink)]">
                {sku.nutritionFacts.energyKcal} kcal
              </span>
            </div>

            <dl className="divide-y divide-[var(--color-rule)] text-xs">
              <div className="flex justify-between py-2">
                <dt className="font-semibold text-[var(--color-ink)]">Protein</dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.proteinG}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-semibold text-[var(--color-ink)]">
                  Total Carbohydrates
                </dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.carbsG}
                </dd>
              </div>
              <div className="flex justify-between py-2 pl-4">
                <dt className="text-[var(--color-muted)]">Total Sugars</dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.sugarG}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-semibold text-[var(--color-ink)]">
                  Total Fat (Groundnut Oil)
                </dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.totalFatG}
                </dd>
              </div>
              <div className="flex justify-between py-2 pl-4">
                <dt className="text-[var(--color-muted)]">Saturated Fat</dt>
                <dd className="text-[var(--color-ink)]">
                  {sku.nutritionFacts.saturatedFatG}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="font-semibold text-[var(--color-ink)]">Sodium</dt>
                <dd className="text-[var(--color-ink)]">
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
