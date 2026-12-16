interface PackShotCardProps {
  image: string;
  imageAlt: string;
  brandName: string;
  title: string;
  subCollection: string;
  variantColor: string;
  netWeightLabel: string;
  size?: "sm" | "md" | "lg";
}

export function PackShotCard({
  image,
  imageAlt,
  brandName,
  title,
  subCollection,
  variantColor,
  netWeightLabel,
  size = "md",
}: PackShotCardProps) {
  const frameSize =
    size === "sm"
      ? "max-w-[148px] p-2"
      : size === "lg"
      ? "max-w-[290px] p-3"
      : "max-w-[210px] p-2.5";

  const titleClass =
    size === "sm"
      ? "text-[12px] leading-tight"
      : size === "lg"
      ? "text-lg leading-tight"
      : "text-sm leading-tight";

  return (
    <div
      className={`mx-auto w-full rounded-[3px] border border-[var(--color-rule)] bg-[var(--color-surface)] ${frameSize}`}
    >
      {/* Top pouch seal rule */}
      <div
        className="mb-2 h-1.5 w-full rounded-[1px]"
        style={{ backgroundColor: variantColor }}
        aria-hidden="true"
      />

      <div className="flex items-center justify-between gap-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-[var(--color-muted)]">
        <span className="truncate">
          {size === "sm" ? "Narmada Heritage" : brandName}
        </span>
        {size !== "sm" && (
          <span className="shrink-0 tabular-data">{netWeightLabel}</span>
        )}
      </div>

      <p
        className={`mt-1 line-clamp-2 font-serif font-semibold text-[var(--color-ink)] ${titleClass}`}
      >
        {title}
      </p>

      <div className="mt-2 aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-muted-surface)]">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--color-rule)] pt-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
        <span className="truncate">{subCollection}</span>
        <span
          className="inline-block h-2 w-2 shrink-0 rounded-[1px]"
          style={{ backgroundColor: variantColor }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
