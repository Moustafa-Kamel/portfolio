import { lazy } from "react";

export const CaseTrackerPreview = lazy(() =>
  import("./case-tracker-preview").then((m) => ({ default: m.CaseTrackerPreview }))
);
export const SocialAppPreview = lazy(() =>
  import("./social-app-preview").then((m) => ({ default: m.SocialAppPreview }))
);
export const FreshCartPreview = lazy(() =>
  import("./freshcart-preview").then((m) => ({ default: m.FreshCartPreview }))
);
export const CosmosPreview = lazy(() =>
  import("./cosmos-preview").then((m) => ({ default: m.CosmosPreview }))
);
export const NutriPlanPreview = lazy(() =>
  import("./nutriplan-preview").then((m) => ({ default: m.NutriPlanPreview }))
);
