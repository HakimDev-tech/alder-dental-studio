import type { Metadata } from "next";
import Link from "next/link";
import { dentalServices } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Preventive exams, conservative restorations, subtle aesthetic care, and extra-time comfort visits.",
  alternates: { canonical: buildCanonicalUrl("/services") },
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Services</span>
          <h1 className="display-xl">Care shaped around comfort and plain-language guidance.</h1>
          <p className="lede">
            Every visit starts with listening, followed by clear options so you can decide at your
            own pace.
          </p>
        </div>

        <div className="grid-2">
          {dentalServices.map((service) => (
            <article key={service.slug} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.75rem" }}>
                <span className="eyebrow">{service.category}</span>
                <span className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-soft)" }}>
                  {service.visitNote}
                </span>
              </div>
              <h2 className="display-md">{service.title}</h2>
              <p style={{ color: "var(--ink-soft)" }}>{service.summary}</p>
              <ul className="check-list">
                {service.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Request a Visit Window
          </Link>
        </div>
      </div>
    </section>
  );
}
