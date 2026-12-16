import { FormEvent, useState } from "react";
import { BrandConfig } from "../config/brand";

interface ContactPageProps {
  brand: BrandConfig;
}

export function ContactPage({ brand }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12">
      <div className="pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          Get in Touch
        </p>
        <h1 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          Questions about ingredients, pack availability, or feedback on a recent
          order? Send us a note and our team will reply within 1 business day.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-surface)] p-6 lg:col-span-7">
          {submitted ? (
            <div className="py-6 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-olive)]">
                Message Received
              </p>
              <h2 className="mt-2 font-sans text-2xl font-extrabold text-[var(--color-ink)]">
                Thank you for writing to us
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Our consumer care team in Vadodara will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-accent)] px-6 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-ink)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 min-h-[44px] w-full rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-ink)]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-ink)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="mt-1.5 w-full rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--color-accent)] px-7 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-accent-ink)] hover:opacity-92 sm:w-auto"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <aside className="rounded-[8px] border border-[var(--color-rule)] bg-[var(--color-muted-surface)] p-6 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
            Consumer Care
          </p>
          <h2 className="mt-2 font-sans text-xl font-extrabold text-[var(--color-ink)]">
            {brand.brandName}
          </h2>
          <dl className="mt-5 space-y-4 border-t border-[var(--color-rule)] pt-4 text-sm">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                Kitchen &amp; Office
              </dt>
              <dd className="mt-1 text-[var(--color-ink)]">
                {brand.streetAddress}, {brand.cityRegion}, {brand.country}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                Email
              </dt>
              <dd className="mt-1 font-semibold text-[var(--color-ink)]">
                {brand.supportEmail}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                Support Hours
              </dt>
              <dd className="mt-1 text-[var(--color-ink)]">
                Mon – Sat • 9:30 AM – 6:30 PM IST
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
