import { FormEvent, useEffect, useState } from "react";
import { BrandConfig } from "../config/brand";
import { CatalogSku } from "../data/catalog";
import { downloadBrandVCard } from "../lib/vcard";
import {
  BUYER_TYPES,
  BuyerType,
  InquiryValidationErrors,
  buildWhatsAppUrl,
  validateInquiryForm,
} from "../lib/whatsapp";

interface InquirySheetProps {
  isOpen: boolean;
  brand: BrandConfig;
  selectedSkus: CatalogSku[];
  onRemoveSku: (skuId: string) => void;
  onClose: () => void;
}

export function InquirySheet({
  isOpen,
  brand,
  selectedSkus,
  onRemoveSku,
  onClose,
}: InquirySheetProps) {
  const [buyerName, setBuyerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [buyerType, setBuyerType] = useState<BuyerType>("International Importer");
  const [sampleNote, setSampleNote] = useState("");
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [vcardSaved, setVcardSaved] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setPreparedUrl(null);
  }, [selectedSkus.length, buyerName, companyName, cityCountry, buyerType, sampleNote]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formValues = {
      buyerName,
      companyName,
      cityCountry,
      buyerType,
      sampleNote,
    };

    const nextErrors = validateInquiryForm(formValues, selectedSkus.length);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildWhatsAppUrl({
      whatsappNumber: brand.whatsappNumber,
      brandName: brand.brandName,
      form: formValues,
      skus: selectedSkus,
    });

    setPreparedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleSaveVCard = () => {
    const portalUrl =
      typeof window !== "undefined" ? window.location.origin : undefined;
    downloadBrandVCard(brand, portalUrl);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#231A15]/45 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-sheet-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-xl flex-col rounded-t-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] sm:rounded-[2px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-rule)] px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Direct Trade Dispatch
            </p>
            <h2
              id="inquiry-sheet-title"
              className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]"
            >
              Sample Box Inquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          >
            Close
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-y-auto px-5 py-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5"
        >
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Selected SKUs (<span className="tabular-data">{selectedSkus.length}</span>)
            </span>

            {selectedSkus.length === 0 ? (
              <p className="mt-2 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2.5 text-xs text-[var(--color-muted)]">
                No SKUs selected. Close this sheet and choose at least one snack
                SKU from the catalog.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-[var(--color-rule)] rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)]">
                {selectedSkus.map((sku) => (
                  <li
                    key={sku.id}
                    className="flex items-center justify-between gap-3 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[var(--color-ink)]">
                        {sku.name}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--color-muted)] tabular-data">
                        {sku.skuCode} • HSN {sku.hsnCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSku(sku.id)}
                      aria-label={`Remove ${sku.name}`}
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-transparent text-base text-[var(--color-muted)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)]"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {errors.selectedSkus && (
              <p className="mt-1.5 text-xs text-[var(--color-error)]" role="alert">
                {errors.selectedSkus}
              </p>
            )}
          </div>

          <div className="mt-4">
            <label
              htmlFor="sample-note"
              className="block text-xs font-medium text-[var(--color-ink)]"
            >
              Sample &amp; Packing Note (Optional)
            </label>
            <input
              id="sample-note"
              type="text"
              value={sampleNote}
              onChange={(event) => setSampleNote(event.target.value)}
              placeholder="e.g. Private-label 200g pouch specs, FOB Mundra quote"
              className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="buyer-name"
                className="block text-xs font-medium text-[var(--color-ink)]"
              >
                Buyer Name *
              </label>
              <input
                id="buyer-name"
                type="text"
                required
                value={buyerName}
                onChange={(event) => setBuyerName(event.target.value)}
                placeholder="Priya Shah"
                className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
              />
              {errors.buyerName && (
                <p className="mt-1 text-xs text-[var(--color-error)]">
                  {errors.buyerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="company-name"
                className="block text-xs font-medium text-[var(--color-ink)]"
              >
                Company / Firm Name *
              </label>
              <input
                id="company-name"
                type="text"
                required
                value={companyName}
                onChange={(event) => setCompanyName(event.target.value)}
                placeholder="Indus Fine Foods LLC"
                className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
              />
              {errors.companyName && (
                <p className="mt-1 text-xs text-[var(--color-error)]">
                  {errors.companyName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="city-country"
                className="block text-xs font-medium text-[var(--color-ink)]"
              >
                City &amp; Country *
              </label>
              <input
                id="city-country"
                type="text"
                required
                value={cityCountry}
                onChange={(event) => setCityCountry(event.target.value)}
                placeholder="Dubai, UAE"
                className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
              />
              {errors.cityCountry && (
                <p className="mt-1 text-xs text-[var(--color-error)]">
                  {errors.cityCountry}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="buyer-type"
                className="block text-xs font-medium text-[var(--color-ink)]"
              >
                Buyer Type *
              </label>
              <select
                id="buyer-type"
                value={buyerType}
                onChange={(event) => setBuyerType(event.target.value as BuyerType)}
                className="mt-1.5 min-h-[44px] w-full rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
              >
                {BUYER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[var(--color-rule)] pt-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
            >
              Send WhatsApp Inquiry
            </button>

            <button
              type="button"
              onClick={handleSaveVCard}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-4 py-2.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              {vcardSaved ? "Contact Saved ✓" : "Save Stall Contact (.vcf)"}
            </button>
          </div>

          {preparedUrl && (
            <div className="mt-3 rounded-[2px] border border-[var(--color-olive)] bg-[var(--color-selected-bg)] p-3 text-xs text-[var(--color-ink)]">
              <p className="font-medium">
                WhatsApp trade inquiry prepared for {brand.brandName}.
              </p>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-medium text-[var(--color-olive)] underline underline-offset-2"
              >
                Open WhatsApp Inquiry Link →
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
