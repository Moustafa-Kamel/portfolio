import type { ProjectRecord } from "@/types/portfolio";
import { LetterText } from "./letter-heading";
import { ProjectCard } from "./project-card";

interface SelectedProjectsProps {
  projects: readonly ProjectRecord[];
}

export function SelectedProjects({ projects }: SelectedProjectsProps) {
  return (
    <section id="selected" className="pf-section">
      <div className="pf-headline">
        <h2>
          <LetterText text="Selected projects" />
          <span aria-hidden="true">.</span>
        </h2>
      </div>

      <div className="pf-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
