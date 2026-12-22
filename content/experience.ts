export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  kind: "work" | "education";
  points: string[];
};

// Ordered most-recent first.
export const experience: TimelineItem[] = [
  {
    period: "Oct 2026 – Present",
    title: "RPA Engineer",
    org: "Cal-Comp Electronics (Thailand)",
    kind: "work",
    points: [
      "Gather requirements directly with process users, mapping each manual step before automating it.",
      "Develop code-based RPA in Python to enter data from Excel into SAP.",
      "Automate Excel work to reduce manual searching and data handling.",
      "Set up a team of AI agents in Claude Code, with reusable skills, hooks and templates, to support RPA development.",
    ],
  },
  {
    period: "Oct 2024 – Oct 2026",
    title: "Independent Study & Professional Development",
    org: "Self-directed",
    kind: "education",
    points: [
      "Intensive self-directed study of the PERN stack, Next.js App Router, Docker, system architecture, and security best practices.",
      "Designed, built and deployed the four platforms shown in Projects.",
    ],
  },
  {
    period: "2022 – Oct 2026",
    title: "Family Business Operation (Freelance / Manager)",
    org: "Heavy Vehicle Parts Business",
    kind: "work",
    points: [
      "Managed daily operations, procurement, and financial records — experience that shaped a data-driven approach to inventory systems and a real understanding of supply chain workflows that directly informed the B2B platform project.",
    ],
  },
  {
    period: "Graduated 2022",
    title: "Bachelor of Business Administration (B.B.A.)",
    org: "Assumption University (ABAC), Bangkok",
    kind: "education",
    points: ["International Program."],
  },
  {
    period: "2020 – 2021",
    title: "Internship Trainee (F&B)",
    org: "Grand Mercure, Avani",
    kind: "work",
    points: [
      "Collaborated with the team to ensure high standards of customer service.",
      "Developed strong communication and time management under pressure.",
    ],
  },
];
