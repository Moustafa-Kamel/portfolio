"use client";

import { Suspense, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, Play } from "lucide-react";
import type { ProjectRecord } from "@/types/portfolio";
import { GitHubIcon } from "../icons";
import { PreviewModal } from "./preview-modal";

import {
  CaseTrackerPreview,
  CosmosPreview,
  FreshCartPreview,
  NutriPlanPreview,
  SocialAppPreview,
} from "./lazy-previews";

interface StageControlsProps {
  children: ReactNode;
  project: ProjectRecord;
  showTryBadge?: boolean;
}

const STEP_COUNT = 4;

export function StageControls({
  children,
  project,
  showTryBadge = false,
}: StageControlsProps) {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const stopPreview = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
    setStep(0);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function onHidden() {
      if (document.hidden) stopPreview();
    }

    function onMotionChange() {
      if (reduced.matches) stopPreview();
    }

    document.addEventListener("visibilitychange", onHidden);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      stopPreview();
      document.removeEventListener("visibilitychange", onHidden);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, [stopPreview]);

  function startPreview(pointerType: string) {
    if (pointerType !== "mouse" || modalOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timerRef.current !== null) return;

    setRunning(true);
    let current = 0;

    const advance = () => {
      current += 1;
      if (current <= STEP_COUNT) {
        setStep(current);
      }
      if (current < STEP_COUNT) {
        timerRef.current = setTimeout(
          advance,
          project.id === "case-tracker" && current === 1 ? 450 : 900
        );
      } else {
        timerRef.current = null;
      }
    };

    timerRef.current = setTimeout(advance, 320);
  }

  function handleOpen(trigger: HTMLButtonElement) {
    stopPreview();
    openerRef.current = trigger;
    setModalOpen(true);
  }

  function handleClose() {
    setModalOpen(false);
    requestAnimationFrame(() => {
      openerRef.current?.focus({ preventScroll: true });
    });
  }

  function renderSample() {
    switch (project.id) {
      case "case-tracker":
        return (
          <CaseTrackerPreview
            mode="sample"
            query={step === 1 ? "Al" : step === 2 ? "Al Am" : ""}
            selectedIndex={step === 3 ? 0 : null}
          />
        );
      case "freshcart":
        return (
          <FreshCartPreview
            mode="sample"
            quantities={
              step === 0
                ? [0, 0, 0]
                : step === 1
                  ? [1, 0, 0]
                  : step === 2 || step === 3
                    ? [1, 0, 1]
                    : [0, 0, 1]
            }
            showCart={step >= 3}
          />
        );
      case "social-app":
        return (
          <SocialAppPreview
            mode="sample"
            liked={step >= 1}
            saved={step >= 2}
            tab={step === 3 ? 1 : 0}
          />
        );
      case "cosmos":
        return (
          <CosmosPreview
            mode="sample"
            planetIndex={
              step === 1 ? 3 : step === 2 ? 5 : step === 3 ? 2 : 6
            }
          />
        );
      case "nutriplan":
        return (
          <NutriPlanPreview
            mode="sample"
            filter={
              step === 1 || step === 2 ? "India" : step === 3 ? "Australia" : "All"
            }
            savedIndices={step >= 2 ? [0] : []}
          />
        );
    }
  }

  return (
    <div
      className={`pf-stage${running ? " is-running" : ""}`}
      onPointerEnter={(e) => startPreview(e.pointerType)}
      onPointerLeave={stopPreview}
    >
      <div className="pf-badges">
        {showTryBadge ? (
          <button
            type="button"
            className="pf-try pf-focus"
            onClick={(e) => handleOpen(e.currentTarget)}
          >
            <Play className="pf-icon" fill="currentColor" aria-hidden="true" />
            Try preview
          </button>
        ) : null}

        {project.demoUrl ? (
          <a
            className="pf-visit pf-focus"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
            <ArrowUpRight className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
          </a>
        ) : null}

        {project.sourceUrl ? (
          <a
            className="pf-source pf-focus"
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon className="pf-icon" />
            GitHub
          </a>
        ) : null}
      </div>

      <div className="pf-frame">
        <div inert aria-hidden="true">
          {step === 0 ? children : (
            <Suspense fallback={children}>{renderSample()}</Suspense>
          )}
        </div>
        <button
          type="button"
          className="pf-open-demo"
          aria-label={project.previewLabel}
          data-cursor-tip="View"
          onClick={(e) => handleOpen(e.currentTarget)}
        >
          <span>
            <Maximize2 className="pf-icon" strokeWidth={2} aria-hidden="true" />
          </span>
        </button>
      </div>

      <PreviewModal
        project={modalOpen ? project : null}
        onClose={handleClose}
      />
    </div>
  );
}
