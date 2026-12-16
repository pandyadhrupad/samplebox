import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";

interface FooterProps {
  brand: BrandConfig;
}

function SocialIcon({
  label,
}: {
  label: BrandConfig["socialLinks"][number]["label"];
}) {
  if (label === "Instagram") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (label === "Facebook") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14.5 8H17V4H14.5C11.7 4 10 5.8 10 8.5V11H7.5V14.5H10V21H13.5V14.5H16.5L17 11H13.5V8.8C13.5 8.3 13.9 8 14.5 8Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (label === "YouTube") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 9.2L15.2 12L10 14.8V9.2Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5L10.9 12.9L4.3 19.5H6.4L11.9 14.1L16.1 19.5H19.8L13.1 10.7L19.1 4.5H17L12.1 9.5L8.2 4.5H4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer({ brand }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[var(--color-rule)] bg-[var(--color-muted-surface)] py-10 text-sm text-[var(--color-muted)]">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-[var(--color-rule)] pb-8 sm:grid-cols-2 sm:items-start">
          {/* Block 1: 3 Links Only */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-ink)]">
              {brand.brandName}
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-semibold text-[var(--color-ink)]">
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="inline-flex min-h-[44px] items-center hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                >
                  Terms &amp; Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="inline-flex min-h-[44px] items-center hover:text-[var(--color-accent)] hover:underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Block 2: Follow Us */}
          <div className="sm:flex sm:flex-col sm:items-end">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--color-ink)]">
              Follow Us
            </p>
            <div className="mt-4 flex items-center gap-3">
              {brand.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="pt-6 text-xs text-[var(--color-muted)]">{brand.copyright}</p>
      </div>
    </footer>
  );
}
