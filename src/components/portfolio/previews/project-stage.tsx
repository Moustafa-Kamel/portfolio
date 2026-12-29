import type { ProjectRecord } from "@/types/portfolio";
import { StageControls } from "./stage-controls";
import { CaseTrackerView } from "./case-tracker-view";
import { CosmosView } from "./cosmos-view";
import { FreshCartView } from "./freshcart-view";
import { NutriPlanView } from "./nutriplan-view";
import { SocialAppView } from "./social-app-view";


interface ProjectStageProps {
  project: ProjectRecord;
  showTryBadge?: boolean;
}

export function ProjectStage({ project, showTryBadge }: ProjectStageProps) {
  const Sample = {
    "case-tracker": CaseTrackerView,
    freshcart: FreshCartView,
    "social-app": SocialAppView,
    cosmos: CosmosView,
    nutriplan: NutriPlanView,
  }[project.id];

  return (
    <StageControls project={project} showTryBadge={showTryBadge}>
      <Sample mode="sample" />
    </StageControls>
  );
}
