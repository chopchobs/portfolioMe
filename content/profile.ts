export const profile = {
  name: "Nattapon Sopontanapat",
  role: "RPA Engineer",
  // short line shown in the hero badge and the social-share card
  status: "Currently at Cal-Comp",
  city: "Samut Sakhon",
  location: "Samut Sakhon, Thailand",
  email: "chopchat.dev@gmail.com",
  phone: "091-0303399",
  github: "https://github.com/chopchobs",
  linkedin: "https://www.linkedin.com/in/nattapon-sopontanapat-8b98832a5/",
  resumeUrl: "/Nattapon_Sopontanapat_Resume.pdf",
  // set to "/images/profile.jpg" when the photo is added; empty shows the initials placeholder
  image: "/images/profile.jpg",
  tagline:
    "I turn manual Excel and SAP work into Python automation, with a full-stack background in TypeScript, Next.js and PostgreSQL.",
  story: [
    "If a job means copying data from Excel into SAP by hand, I would rather build a bot for it. That is my work as an RPA Engineer at Cal-Comp: I sit down with the people who run a process, gather their steps from the start, then automate it with Python.",
    "I came to RPA from full-stack development. I taught myself to build and ship four end-to-end platforms: a multi-tenant help desk SaaS, a B2B procurement system, an EV catalog CMS, and an e-commerce marketplace. You can explore all four below.",
    "A business degree and hands-on experience running operations in a family parts business help me see a process from the user's side before I automate it. Next, I'm growing further in RPA and AI engineering.",
  ],
  quickFacts: [
    { label: "Current role", value: "RPA Engineer at Cal-Comp" },
    { label: "Location", value: "Samut Sakhon, Thailand" },
    { label: "Projects shipped", value: "4 platforms" },
    { label: "Background", value: "Self-taught full-stack" },
  ],
} as const;
