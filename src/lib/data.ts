export interface DentalService {
  slug: string;
  category: string;
  title: string;
  summary: string;
  visitNote: string;
  highlights: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
}

export interface PatientStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const dentalServices: DentalService[] = [
  {
    slug: "preventive",
    category: "Preventive",
    title: "Routine Exams & Gentle Cleanings",
    summary:
      "Thorough checkups, digital imaging when clinically appropriate, and comfortable hygiene visits focused on long-term prevention.",
    visitNote: "Typical duration: 45–60 min",
    highlights: [
      "Unhurried oral exam and gum health review",
      "Clear explanations before any recommendation",
      "Practical home-care tips tailored to your routine",
    ],
  },
  {
    slug: "restorative",
    category: "Restorative",
    title: "Conservative Repairs & Restorations",
    summary:
      "Tooth-colored fillings, crowns, and bite evaluations designed to preserve as much natural tooth structure as possible.",
    visitNote: "Planned after consultation",
    highlights: [
      "Digital shade matching for natural appearance",
      "Written estimate options prior to treatment",
      "Comfort checks paced to your preference",
    ],
  },
  {
    slug: "cosmetic",
    category: "Cosmetic",
    title: "Subtle Whitening & Bonding",
    summary:
      "Measured aesthetic refinements for patients looking to refresh brightness or balance small chips and spacing.",
    visitNote: "Consultation first",
    highlights: [
      "Discussion of realistic shade goals and sensitivity",
      "Non-invasive bonding options where suitable",
      "Zero pressure to commit during your first visit",
    ],
  },
  {
    slug: "comfort-care",
    category: "Comfort",
    title: "Visits for Anxious Patients",
    summary:
      "Extra time, quiet treatment rooms, and a clear stop-signal agreement so every appointment feels predictable.",
    visitNote: "Extended slot available",
    highlights: [
      "Step-by-step verbal preview before starting",
      "Breaks whenever you raise a hand",
      "Written recap sent after the visit in plain language",
    ],
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "dr-claire-bennett",
    name: "Dr. Claire Bennett (Sample Profile)",
    role: "Lead General Dentist — Fictional Demo",
    focus: "Preventive care & calm restorative planning",
    bio: "Placeholder profile illustrating how Alder Dental Studio introduces a clinician's communication style and patient-first philosophy.",
  },
  {
    id: "dr-noah-park",
    name: "Dr. Noah Park (Sample Profile)",
    role: "Associate Dentist — Fictional Demo",
    focus: "Conservative repairs & subtle aesthetics",
    bio: "Placeholder profile demonstrating clear specialty focus areas without claiming fabricated real-world licenses or awards.",
  },
  {
    id: "hannah-okafor",
    name: "Hannah Okafor (Sample Profile)",
    role: "Patient Care Coordinator — Fictional Demo",
    focus: "First-visit onboarding & scheduling clarity",
    bio: "Placeholder profile representing the front-desk guide who welcomes new patients and walks through scheduling options.",
  },
];

export const firstVisitSteps: PatientStep[] = [
  {
    step: "01",
    title: "Request a Preferred Window",
    description:
      "Share a morning or afternoon preference and whether you are scheduling a routine visit or a specific question. No medical history is collected online here.",
  },
  {
    step: "02",
    title: "Calm Welcome & Conversation",
    description:
      "Your first appointment begins with a relaxed conversation about your goals, past experiences, and comfort preferences before moving to the chair.",
  },
  {
    step: "03",
    title: "Clear Summary & Next Steps",
    description:
      "We review what we observed in plain language, separate urgent needs from optional ideas, and give you time to decide comfortably.",
  },
];

export const dentalFaqs: FaqItem[] = [
  {
    question: "Should I enter medical history in the online request form?",
    answer:
      "No. To protect privacy, this demonstration form only collects your name, contact preference, and preferred time window. Real clinical intake happens securely inside a practice portal or at the studio.",
  },
  {
    question: "Are the doctors and studio hours on this site real?",
    answer:
      "No. Alder Dental Studio is an independent concept website created by HK Labs. All names, sample schedules, and placeholder contact details are strictly illustrative.",
  },
  {
    question: "How long does a typical first visit take?",
    answer:
      "In a standard modern studio workflow, new patient exams typically reserve 60 minutes so there is unhurried time for conversation, examination, and questions.",
  },
  {
    question: "Can patients who feel nervous in dental chairs request extra time?",
    answer:
      "Yes. Highlighting comfort preferences during scheduling lets the care team book a quieter room and build in pauses from the very first appointment.",
  },
];
