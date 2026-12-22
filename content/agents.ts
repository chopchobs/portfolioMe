export type AgentTeam = {
  name: string;
  purpose: string;
  parts: string[];
};

export const agentTeams: {
  eyebrow: string;
  title: string;
  intro: string[];
  teams: AgentTeam[];
  closing: string;
} = {
  eyebrow: "RPA & AI",
  title: "I don't just use AI. I set up teams of it.",
  intro: [
    "Most people open a chat and ask for code. I wanted something repeatable, so I set up teams of AI agents in Claude Code, each with its own job to do.",
    "The RPA team goes furthest. With hooks and templates on top of its agents and skills, a new bot starts from a clear process, not a blank page.",
  ],
  teams: [
    {
      name: "Planning team",
      purpose: "Thinks the work through before it starts.",
      parts: ["Agents", "Skills"],
    },
    {
      name: "Full-stack team",
      purpose: "Supports web application development.",
      parts: ["Agents", "Skills"],
    },
    {
      name: "RPA team",
      purpose: "Supports building bots in Python.",
      parts: ["Agents", "Skills", "Hooks", "Templates"],
    },
  ],
  closing:
    "The hard part isn't the prompt. It's knowing which steps AI should handle, and in what order.",
};
