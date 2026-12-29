import type { Metadata } from "next";
import Link from "next/link";
import { firstVisitSteps } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Patients",
  description:
    "What to expect during your first visit at Alder Dental Studio—calm pacing, clear summaries, and zero online medical intake.",
  alternates: { canonical: buildCanonicalUrl("/new-patients") },
};

export default function NewPatientsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">New Patients</span>
          <h1 className="display-xl">Your first visit should feel predictable and calm.</h1>
          <p className="lede">
            We designed this onboarding pathway so new patients know exactly what happens before,
            during, and after an initial appointment.
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: "2.25rem" }}>
          {firstVisitSteps.map((step) => (
            <article key={step.step} className="card">
              <span className="mono" style={{ fontSize: "0.85rem", color: "var(--sky-strong)" }}>
                STEP {step.step}
              </span>
              <h2 className="display-md">{step.title}</h2>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.95rem" }}>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="notice-box" style={{ marginBottom: "2rem" }}>
          <strong>Privacy reminder:</strong> Do not submit personal health records, medications, or
          diagnoses through this demonstration site. Real medical intake belongs exclusively in a
          compliant clinic portal.
        </div>

        <Link href="/contact" className="btn btn-primary">
          Request a New Patient Window
        </Link>
      </div>
    </section>
  );
}
