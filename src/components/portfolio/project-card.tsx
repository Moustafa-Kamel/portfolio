import type { ProjectRecord } from "@/types/portfolio";
import { LetterText } from "./letter-heading";
import { ProjectStage } from "./previews/project-stage";
import { TechTagsExpandable } from "./tech-tags-expandable";

interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasGradient = project.id === "cosmos" || project.id === "nutriplan";

  return (
    <article className={`pf-card pf-grid-card pf-proj-${project.id}`}>
      <ProjectStage project={project} />

      <div className="pf-caption">
        <h3 className="pf-proj-title">
          <LetterText text={project.name} gradient={hasGradient} />
        </h3>
        <p>{project.description}</p>
        {project.demoNote ? (
          <p className="pf-demo-note">{project.demoNote}</p>
        ) : null}
        <TechTagsExpandable
          technologies={project.technologies}
          visibleCount={project.visibleTechCount}
        />
      </div>
    </article>
  );
}
