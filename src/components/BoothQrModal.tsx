import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { BrandConfig } from "../config/brand";
import {
  ALL_FILTER,
  CollectionFilter,
  buildPortalUrl,
} from "../lib/catalogFilter";

interface BoothQrModalProps {
  isOpen: boolean;
  brand: BrandConfig;
  activeCollection: CollectionFilter;
  onClose: () => void;
}

export function BoothQrModal({
  isOpen,
  brand,
  activeCollection,
  onClose,
}: BoothQrModalProps) {
  const [includeCollection, setIncludeCollection] = useState(
    activeCollection !== ALL_FILTER
  );
  const [qrSvg, setQrSvg] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIncludeCollection(activeCollection !== ALL_FILTER);
  }, [activeCollection, isOpen]);

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://samplebox-two.vercel.app";
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";

  const portalUrl = buildPortalUrl(
    origin,
    pathname,
    activeCollection,
    includeCollection
  );

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    QRCode.toString(portalUrl, {
      type: "svg",
      margin: 1,
      width: 220,
      color: {
        dark: "#231A15",
        light: "#FFFFFF",
      },
    })
      .then((svg) => {
        if (!cancelled) {
          setQrSvg(svg);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrSvg("");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, portalUrl]);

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

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(portalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A15]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booth-qr-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-paper)] p-5 text-[var(--color-ink)] sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-rule)] pb-3.5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {brand.boothLabel}
            </p>
            <h2
              id="booth-qr-title"
              className="mt-1 font-serif text-2xl font-medium text-[var(--color-ink)]"
            >
              Expo Booth QR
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

        <div className="mt-5 flex flex-col items-center">
          <div
            className="flex h-[228px] w-[228px] items-center justify-center rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-2"
            aria-label="QR code for trade portal"
            dangerouslySetInnerHTML={{ __html: qrSvg }}
          />
          <p className="mt-3 text-center text-xs text-[var(--color-muted)]">
            Scan at the trade booth to open this live snack catalog on mobile.
          </p>
        </div>

        {activeCollection !== ALL_FILTER && (
          <label className="mt-4 flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 text-xs text-[var(--color-ink)]">
            <input
              type="checkbox"
              checked={includeCollection}
              onChange={(event) => setIncludeCollection(event.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>
              Link directly to <strong>{activeCollection}</strong>
            </span>
          </label>
        )}

        <div className="mt-4 rounded-[2px] border border-[var(--color-rule)] bg-[var(--color-surface)] px-3 py-2 font-mono text-[11px] text-[var(--color-muted)] break-all">
          {portalUrl}
        </div>

        <button
          type="button"
          onClick={handleCopyLink}
          className="mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-accent)] bg-[var(--color-accent)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-accent-ink)] transition-opacity hover:opacity-92"
        >
          {copied ? "Link Copied ✓" : "Copy Portal Link"}
        </button>
      </div>
    </div>
  );
}
