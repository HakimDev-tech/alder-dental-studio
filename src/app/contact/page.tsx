import type { Metadata } from "next";
import { AppointmentForm } from "@/components/appointment-form";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Visit",
  description:
    "Preview a preferred visit window request for Alder Dental Studio without submitting medical history online.",
  alternates: { canonical: buildCanonicalUrl("/contact") },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Scheduling Preview</span>
          <h1 className="display-xl">Request a preferred visit window.</h1>
          <p className="lede">
            Share only your contact preference and ideal time of day. Zero medical history is
            collected here.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: "start" }}>
          <AppointmentForm />

          <aside className="calm-card">
            <span className="eyebrow">Placeholder Hours &amp; Contact</span>
            <h2 className="display-md">Demonstration Details</h2>
            <div>
              <div className="hours-row">
                <span>Mon – Thu</span>
                <span className="mono">08:30 – 17:00</span>
              </div>
              <div className="hours-row">
                <span>Friday</span>
                <span className="mono">08:30 – 14:00</span>
              </div>
              <div className="hours-row">
                <span>Weekend</span>
                <span className="mono">Closed</span>
              </div>
            </div>
            <div className="notice-box">
              <strong>Placeholder contact:</strong> care@alderdental.example — No real street
              address, clinic phone line, or booking database is connected.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
