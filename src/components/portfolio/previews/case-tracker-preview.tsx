"use client";

import { useState } from "react";
import { CaseTrackerView, type CaseTrackerPreviewProps } from "./case-tracker-view";

export function CaseTrackerPreview(props: CaseTrackerPreviewProps) {
  return props.mode === "sample" ? <CaseTrackerView {...props} /> : <InteractiveCaseTracker />;
}

function InteractiveCaseTracker() {
  const [localQuery, setLocalQuery] = useState("");
  const [localSelected, setLocalSelected] = useState<number | null>(null);

  return (
    <CaseTrackerView
      mode="modal"
      query={localQuery}
      selectedIndex={localSelected}
      setLocalQuery={setLocalQuery}
      setLocalSelected={setLocalSelected}
    />
  );
}
