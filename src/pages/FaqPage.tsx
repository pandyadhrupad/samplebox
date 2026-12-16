import { useState } from "react";
import { Link } from "react-router-dom";
import { BrandConfig } from "../config/brand";

interface FaqPageProps {
  brand: BrandConfig;
}

export function FaqPage({ brand }: FaqPageProps) {
  const [openId, setOpenId] = useState<string>(brand.faqs[0]?.id ?? "");

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <div className="pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Common Questions
        </p>
        <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          Everything you need to know about our pure groundnut oil, ingredients,
          shelf life, and quick-commerce availability.
        </p>
      </div>

      <div className="divide-y divide-[var(--color-rule)] rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)]">
        {brand.faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : faq.id)}
                aria-expanded={isOpen}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-sans text-sm font-bold text-[var(--color-ink)] sm:text-base">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-rule)] text-sm font-bold text-[var(--color-accent)]"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-[var(--color-rule)] bg-[var(--color-paper)]/50 px-5 py-4">
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-muted-surface)] p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-sans text-lg font-extrabold text-[var(--color-ink)]">
            Still have a question?
          </h2>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Reach out to our Vadodara kitchen support team directly.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-accent)] px-6 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
