"use client";

import { useState } from "react";
import { NutriPlanView, type NutriPlanPreviewProps } from "./nutriplan-view";

export function NutriPlanPreview(props: NutriPlanPreviewProps) {
  return props.mode === "sample" ? <NutriPlanView {...props} /> : <InteractiveNutriPlan />;
}

function InteractiveNutriPlan() {
  const [localFilter, setLocalFilter] = useState("All");
  const [localSaved, setLocalSaved] = useState<number[]>([]);

  function toggleSaved(idx: number) {
    setLocalSaved((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  }

  return (
    <NutriPlanView
      mode="modal"
      filter={localFilter}
      savedIndices={localSaved}
      setLocalFilter={setLocalFilter}
      toggleSaved={toggleSaved}
    />
  );
}
