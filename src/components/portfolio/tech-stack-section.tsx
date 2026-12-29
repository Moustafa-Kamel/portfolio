import type { CSSProperties } from "react";
import type { SkillItem } from "@/types/portfolio";
import { SkillIcon } from "./icons";
import { LetterText } from "./letter-heading";

const LIGHT_SKILLS = {
  javascript: ["#f7da42", "#272613"],
  typescript: ["#eef5ff", "#2968b2"],
  react: ["#e6f7fc", "#067994"],
  nextjs: ["#ededeb", "#141619"],
  tailwindcss: ["#e6f8f9", "#06819c"],
  nodejs: ["#edf6e7", "#3d7837"],
  postgresql: ["#eaf0fa", "#345d88"],
  git: ["#fff0e9", "#cb462a"],
} as const;

interface TechStackSectionProps {
  skills: readonly SkillItem[];
}

export function TechStackSection({ skills }: TechStackSectionProps) {
  return (
    <section id="skills" className="pf-section pf-stack">
      <h2>
        <LetterText text="Tech stack" />
        <span aria-hidden="true">.</span>
      </h2>
      <ul aria-label="Tech stack">
        {skills.map((skill) => (
          <li key={skill.id} className="pf-skill" data-skill={skill.id}>
            <span
              className="pf-skill-icon"
              style={
                {
                  "--skill-bg": LIGHT_SKILLS[skill.id][0],
                  "--skill-ink": LIGHT_SKILLS[skill.id][1],
                  "--skill-dark": skill.darkColor,
                } as CSSProperties
              }
            >
              <SkillIcon id={skill.id} />
            </span>
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
