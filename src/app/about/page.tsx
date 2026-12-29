import type { Metadata } from "next";
import Link from "next/link";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Alder Dental Studio — a calm, patient-first dental studio concept website built by HK Labs.",
  alternates: { canonical: buildCanonicalUrl("/about") },
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">About</span>
          <h1 className="display-xl">A quieter, clearer standard for dental websites.</h1>
          <p className="lede">
            Alder Dental Studio demonstrates how a modern healthcare practice can reassure anxious
            visitors through calm typography, gentle color hierarchy, and transparent communication.
          </p>
        </div>

        <div className="grid-2">
          <article className="card">
            <h2 className="display-md">Studio Philosophy</h2>
            <ul className="check-list">
              <li>Unhurried conversations before clinical steps</li>
              <li>Plain-language explanations without pressure</li>
              <li>Accessible contrast and readable spacing on every device</li>
              <li>Respect for patient privacy in online scheduling flows</li>
            </ul>
          </article>

          <article className="card">
            <h2 className="display-md">Demonstration Scope</h2>
            <p style={{ color: "var(--ink-soft)" }}>
              Built independently by <strong>HK Labs</strong> as a standalone portfolio concept.
            </p>
            <ul className="check-list">
              <li>All clinician profiles are clearly labeled fictional samples</li>
              <li>Hours and contact email are placeholders</li>
              <li>No real reviews, insurance claims, or live booking backend</li>
            </ul>
          </article>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Preview a Visit Request
          </Link>
        </div>
      </div>
    </section>
  );
}
