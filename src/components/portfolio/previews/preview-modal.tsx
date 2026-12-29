"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { ProjectId, ProjectRecord } from "@/types/portfolio";

const LoadingPreview = () => (
  <div
    className="pf-sandbox is-modal"
    style={{
      display: "grid",
      placeItems: "center",
      padding: "2rem",
      color: "#586373",
    }}
  >
    Loading interactive preview…
  </div>
);

const DynamicCaseTracker = dynamic(
  () => import("./case-tracker-preview").then((m) => m.CaseTrackerPreview),
  { ssr: false, loading: LoadingPreview }
);
const DynamicFreshCart = dynamic(
  () => import("./freshcart-preview").then((m) => m.FreshCartPreview),
  { ssr: false, loading: LoadingPreview }
);
const DynamicSocialApp = dynamic(
  () => import("./social-app-preview").then((m) => m.SocialAppPreview),
  { ssr: false, loading: LoadingPreview }
);
const DynamicCosmos = dynamic(
  () => import("./cosmos-preview").then((m) => m.CosmosPreview),
  { ssr: false, loading: LoadingPreview }
);
const DynamicNutriPlan = dynamic(
  () => import("./nutriplan-preview").then((m) => m.NutriPlanPreview),
  { ssr: false, loading: LoadingPreview }
);

function ModalContent({ id }: { id: ProjectId }) {
  switch (id) {
    case "case-tracker":
      return <DynamicCaseTracker mode="modal" />;
    case "freshcart":
      return <DynamicFreshCart mode="modal" />;
    case "social-app":
      return <DynamicSocialApp mode="modal" />;
    case "cosmos":
      return <DynamicCosmos mode="modal" />;
    case "nutriplan":
      return <DynamicNutriPlan mode="modal" />;
  }
}

interface PreviewModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export function PreviewModal({ project, onClose }: PreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus({ preventScroll: true });
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      className="pf-dialog"
      aria-labelledby="preview-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
    >
      {project ? (
        <div className="pf-dialog-shell">
          <div className="pf-viewer-head">
            <div>
              <strong id="preview-dialog-title">{project.name}</strong>
              <small>Interactive preview · Sample data (local simulation)</small>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="pf-square pf-square-bordered pf-focus"
              aria-label="Close preview"
              onClick={() => dialogRef.current?.close()}
            >
              <X className="pf-icon" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <ModalContent key={project.id} id={project.id} />

          <p className="pf-helper">{project.previewGuide}</p>
        </div>
      ) : null}
    </dialog>
  );
}
