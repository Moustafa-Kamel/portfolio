export type ProjectId =
  | "case-tracker"
  | "freshcart"
  | "social-app"
  | "cosmos"
  | "nutriplan";

export type SkillIconId =
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwindcss"
  | "nodejs"
  | "postgresql"
  | "git";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SkillItem {
  readonly id: SkillIconId;
  readonly name: string;
  readonly darkColor: string;
}

export interface EducationItem {
  readonly institution: string;
  readonly program: string;
  readonly status: string;
  readonly completionDate: string;
  readonly icon: "study" | "school";
  readonly verificationUrl?: string;
}

export interface ProjectRecord {
  readonly id: ProjectId;
  readonly name: string;
  readonly category: string;
  readonly summary: string;
  readonly description: string;
  readonly status?: "In development";
  readonly featured: boolean;
  readonly technologies: readonly string[];
  readonly visibleTechCount?: number;
  readonly sourceUrl?: string | null;
  readonly demoUrl?: string | null;
  readonly demoNote?: string;
  readonly previewGuide: string;
  readonly previewLabel: string;
  readonly highlights?: readonly string[];
}
