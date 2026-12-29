"use client";

import { useState, type CSSProperties } from "react";
import { MEAL_FILTERS, SAMPLE_MEALS } from "./preview-data";

interface NutriPlanPreviewProps {
  mode: "sample" | "modal";
  filter?: string;
  savedIndices?: readonly number[];
}

export function NutriPlanPreview({
  mode,
  filter: controlledFilter,
  savedIndices: controlledSaved,
}: NutriPlanPreviewProps) {
  const [localFilter, setLocalFilter] = useState("All");
  const [localSaved, setLocalSaved] = useState<number[]>([]);

  const isSample = mode === "sample";
  const filter = isSample ? (controlledFilter ?? "All") : localFilter;
  const saved = isSample ? (controlledSaved ?? []) : localSaved;

  function toggleSaved(idx: number) {
    setLocalSaved((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  }

  return (
    <div
      className={`pf-sandbox pf-app-nutriplan ${
        isSample ? "is-sample" : "is-modal"
      }`}
    >
      <div className="pf-small-bar">
        <b>NutriPlan</b>
        <small>Meals &amp; recipes</small>
        <strong>Saved · {saved.length}</strong>
      </div>

      <div className="pf-filters">
        {MEAL_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? "pf-marked" : undefined}
            aria-pressed={filter === f}
            onClick={() => setLocalFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="pf-food">
        {SAMPLE_MEALS.map((meal, i) => {
          if (filter !== "All" && meal.cuisine !== filter) return null;
          const isChosen = saved.includes(i);
          return (
            <button
              key={meal.name}
              type="button"
              className={isChosen ? "pf-chosen" : undefined}
              aria-pressed={isChosen}
              onClick={() => toggleSaved(i)}
            >
              <i
                style={{ "--fx": meal.fx, "--fy": meal.fy } as CSSProperties}
                aria-hidden="true"
              />
              <b>{meal.name}</b>
              <small>
                {meal.cuisine}
                {isChosen ? " · ✓ Saved" : " · + Save"}
              </small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
