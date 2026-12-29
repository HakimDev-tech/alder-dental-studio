import type { Metadata } from "next";
import Link from "next/link";
import { dentalFaqs } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Practical questions about scheduling, privacy, first visits, and the demonstration scope of Alder Dental Studio.",
  alternates: { canonical: buildCanonicalUrl("/faq") },
};

export default function FaqPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h1 className="display-xl">Clear answers to common questions.</h1>
          <p className="lede">
            Practical information about how this studio workflow operates—without medical diagnoses
            or exaggerated claims.
          </p>
        </div>

        <div className="grid-2">
          {dentalFaqs.map((faq) => (
            <article key={faq.question} className="card">
              <h2 className="display-md" style={{ fontSize: "1.18rem" }}>
                {faq.question}
              </h2>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem" }}>{faq.answer}</p>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Request a Preferred Window
          </Link>
        </div>
      </div>
    </section>
  );
}
