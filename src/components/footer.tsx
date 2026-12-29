import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <span className="brand-mark" aria-hidden="true" />
              <span>{SITE_NAME}</span>
            </div>
            <p className="lede" style={{ fontSize: "0.94rem", marginTop: "0.75rem" }}>
              {SITE_TAGLINE} An independent concept website created by HK Labs.
            </p>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-soft)" }}>
              Explore
            </h3>
            <ul className="footer-links">
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/team">Team (Sample Profiles)</Link></li>
              <li><Link href="/new-patients">New Patients</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Request a Visit</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-soft)" }}>
              Demonstration Notice
            </h3>
            <ul className="footer-links">
              <li>Fictional clinician profiles only</li>
              <li>No medical history collected online</li>
              <li>Placeholder hours &amp; address</li>
              <li>care@alderdental.example (demo)</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} {SITE_NAME} — Concept demonstration.</span>
          <span className="mono">Medical White #FAFCFF · Sky #60A5FA</span>
        </div>
      </div>
    </footer>
  );
}
