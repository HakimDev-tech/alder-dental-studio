"use client";

import { FormEvent, useState } from "react";

interface RequestDraft {
  fullName: string;
  contactMethod: string;
  contactValue: string;
  visitType: string;
  preferredWindow: string;
  comfortNote: string;
}

const initialDraft: RequestDraft = {
  fullName: "",
  contactMethod: "Email",
  contactValue: "",
  visitType: "New patient exam & cleaning",
  preferredWindow: "Weekday morning (9:00 AM – 12:00 PM)",
  comfortNote: "",
};

export function AppointmentForm() {
  const [draft, setDraft] = useState<RequestDraft>(initialDraft);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "ALDER DENTAL STUDIO — VISIT WINDOW REQUEST (LOCAL PREVIEW)",
      "Note: No backend is connected. No medical data is stored or sent.",
      "",
      `Name: ${draft.fullName || "Not provided"}`,
      `Preferred contact: ${draft.contactMethod} (${draft.contactValue || "Not provided"})`,
      `Visit type: ${draft.visitType}`,
      `Preferred time window: ${draft.preferredWindow}`,
      `Scheduling / comfort preference: ${draft.comfortNote || "None noted"}`,
    ];
    setPreview(lines.join("\n"));
    setCopied(false);
  }

  async function handleCopy() {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="notice-box">
        <strong>Privacy &amp; demo notice:</strong> Please do not enter medical history or symptoms.
        This form creates a local scheduling request preview only and sends nothing to a server.
      </div>

      <div className="form-grid" style={{ marginTop: "0.5rem" }}>
        <div className="field field-full">
          <label htmlFor="fullName">Your name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Samira Benali"
            value={draft.fullName}
            onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="contactMethod">Preferred contact method</label>
          <select
            id="contactMethod"
            value={draft.contactMethod}
            onChange={(e) => setDraft({ ...draft, contactMethod: e.target.value })}
          >
            <option>Email</option>
            <option>Phone call</option>
            <option>Text message</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="contactValue">Email or phone (placeholder OK)</label>
          <input
            id="contactValue"
            type="text"
            placeholder="name@example.com"
            value={draft.contactValue}
            onChange={(e) => setDraft({ ...draft, contactValue: e.target.value })}
            required
          />
        </div>

        <div className="field field-full">
          <label htmlFor="visitType">Visit type</label>
          <select
            id="visitType"
            value={draft.visitType}
            onChange={(e) => setDraft({ ...draft, visitType: e.target.value })}
          >
            <option>New patient exam &amp; cleaning</option>
            <option>Routine checkup</option>
            <option>Consultation (restorative or cosmetic)</option>
            <option>Extra-time comfort visit</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="preferredWindow">Preferred time window</label>
          <select
            id="preferredWindow"
            value={draft.preferredWindow}
            onChange={(e) => setDraft({ ...draft, preferredWindow: e.target.value })}
          >
            <option>Weekday morning (9:00 AM – 12:00 PM)</option>
            <option>Weekday afternoon (1:00 PM – 4:30 PM)</option>
            <option>Early morning slot (if available)</option>
            <option>Flexible — next open window</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="comfortNote">Optional comfort or scheduling note (no medical details)</label>
          <textarea
            id="comfortNote"
            rows={3}
            placeholder="Example: I prefer quiet rooms or extra time for questions..."
            value={draft.comfortNote}
            onChange={(e) => setDraft({ ...draft, comfortNote: e.target.value })}
          />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
        <button type="submit" className="btn btn-primary">
          Preview Visit Request
        </button>
        {preview && (
          <button type="button" className="btn btn-outline" onClick={handleCopy}>
            {copied ? "Copied to Clipboard" : "Copy Request"}
          </button>
        )}
      </div>

      {preview && (
        <div className="brief-preview" role="status" aria-live="polite">
          <div className="mono" style={{ fontSize: "0.74rem", textTransform: "uppercase", color: "var(--sky-strong)" }}>
            Local Preview Generated — Not Booked Online
          </div>
          <pre>{preview}</pre>
        </div>
      )}
    </form>
  );
}
