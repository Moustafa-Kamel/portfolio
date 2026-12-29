import { Check } from "lucide-react";
import type { ProjectRecord } from "@/types/portfolio";
import { LetterText } from "./letter-heading";
import { ProjectStage } from "./previews/project-stage";
import { TechTagsExpandable } from "./tech-tags-expandable";

interface FeaturedProjectProps {
  project: ProjectRecord;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <section id="projects" className="pf-section">
      <div className="pf-headline">
        <h2>
          <LetterText text="Featured project" />
          <span aria-hidden="true">.</span>
        </h2>
      </div>

      <article className={`pf-card pf-feature pf-proj-${project.id}`}>
        <ProjectStage project={project} showTryBadge />

        <div className="pf-feature-info">
          <div className="pf-ptitle">
            <h3 className="pf-proj-title">
              <LetterText text={project.name} />
            </h3>
            {project.status ? (
              <span className="pf-status">{project.status}</span>
            ) : null}
          </div>

          <p>{project.summary}</p>

          {project.highlights && (
            <ul className="pf-details">
              {project.highlights.map((item) => (
                <li key={item}>
                  <Check className="pf-icon" strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <TechTagsExpandable
            technologies={project.technologies}
            visibleCount={project.visibleTechCount}
          />
        </div>
      </article>
    </section>
  );
}
