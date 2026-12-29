import type { Metadata } from "next";
import Link from "next/link";
import { teamMembers } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team (Sample Profiles)",
  description:
    "Fictional sample clinician and patient-care profiles demonstrating how Alder Dental Studio presents its team.",
  alternates: { canonical: buildCanonicalUrl("/team") },
};

export default function TeamPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Team · Fictional Sample Profiles</span>
          <h1 className="display-xl">Clear, approachable introductions.</h1>
          <p className="lede">
            The profiles below are fictional placeholders created solely to demonstrate the layout
            and tone of a modern dental studio website. No real practitioners or medical licenses
            are claimed.
          </p>
        </div>

        <div className="grid-3">
          {teamMembers.map((member) => {
            const initials = member.name
              .replace("Dr. ", "")
              .split(" ")
              .slice(0, 2)
              .map((part) => part[0])
              .join("");
            return (
              <article key={member.id} className="card">
                <div className="avatar-placeholder" aria-hidden="true">
                  {initials}
                </div>
                <h2 className="display-md">{member.name}</h2>
                <p className="mono" style={{ fontSize: "0.78rem", color: "var(--sky-strong)" }}>
                  {member.role}
                </p>
                <p style={{ fontSize: "0.94rem", fontWeight: 500 }}>{member.focus}</p>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.93rem" }}>{member.bio}</p>
              </article>
            );
          })}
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
