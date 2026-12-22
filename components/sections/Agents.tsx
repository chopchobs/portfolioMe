import { agentTeams } from "@/content/agents";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillPill } from "@/components/ui/SkillPill";
import { Reveal } from "@/components/ui/Reveal";

export function Agents() {
  return (
    <section id="ai-agents" className="mx-auto max-w-5xl px-6 pb-24 sm:pb-32">
      <Reveal>
        <SectionHeading eyebrow={agentTeams.eyebrow} title={agentTeams.title} />
      </Reveal>

      <Reveal>
        <div className="space-y-4">
          {agentTeams.intro.map((p) => (
            <p key={p} className="max-w-[62ch] text-lg text-slate">
              {p}
            </p>
          ))}
        </div>
      </Reveal>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {agentTeams.teams.map((team, i) => (
          <li key={team.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-border bg-surface/60 p-6 transition-colors hover:border-clay/30">
                <h3 className="text-xl font-normal">{team.name}</h3>
                <p className="mb-5 mt-2 text-slate">{team.purpose}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {team.parts.map((part) => (
                    <SkillPill key={part} label={part} />
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <p className="mt-10 max-w-[40ch] border-l-2 border-border pl-5 font-serif text-2xl text-ink">
          {agentTeams.closing}
        </p>
      </Reveal>
    </section>
  );
}
