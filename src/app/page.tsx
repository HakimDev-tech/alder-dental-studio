import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { dentalServices, firstVisitSteps } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dentist",
          name: SITE_NAME,
          description: SITE_DESCRIPTION,
          url: SITE_URL,
        }}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Calm Modern Dentistry · Concept Studio</span>
            <h1 className="display-xl">
              Unhurried dental care designed to put you at ease.
            </h1>
            <p className="lede">
              Clear explanations, gentle hygiene visits, and quiet treatment rooms—thoughtfully
              paced for patients who value calm, transparent appointments.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Request a Visit Window
              </Link>
              <Link href="/new-patients" className="btn btn-outline">
                New Patient Guide
              </Link>
            </div>
          </div>

          <aside className="calm-card" aria-label="Sample studio hours">
            <span className="eyebrow">Sample Schedule (Demo)</span>
            <h2 className="display-md">Placeholder Studio Hours</h2>
            <div>
              <div className="hours-row">
                <span>Monday – Thursday</span>
                <span className="mono">08:30 – 17:00</span>
              </div>
              <div className="hours-row">
                <span>Friday</span>
                <span className="mono">08:30 – 14:00</span>
              </div>
              <div className="hours-row">
                <span>Saturday – Sunday</span>
                <span className="mono">Closed</span>
              </div>
            </div>
            <p style={{ fontSize: "0.86rem", color: "var(--ink-soft)" }}>
              Placeholder location &amp; schedule for demonstration only. No real clinic address or
              live phone line is published.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Care Areas</span>
            <h2 className="display-lg">Thoughtful dentistry grounded in prevention and clarity.</h2>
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
                <h3 className="display-md">{service.title}</h3>
                <p style={{ color: "var(--ink-soft)" }}>{service.summary}</p>
                <ul className="check-list">
                  {service.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">First Visit</span>
            <h2 className="display-lg">Three calm steps to getting started.</h2>
          </div>

          <div className="grid-3">
            {firstVisitSteps.map((step) => (
              <article key={step.step} className="card">
                <span className="mono" style={{ fontSize: "0.85rem", color: "var(--sky-strong)" }}>
                  {step.step}
                </span>
                <h3 className="display-md">{step.title}</h3>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem" }}>{step.description}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "2.25rem", display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
            <Link href="/team" className="btn btn-soft">
              Meet Sample Team
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Request a Preferred Window
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
