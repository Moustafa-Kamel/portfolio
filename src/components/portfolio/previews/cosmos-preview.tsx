"use client";

import { useState } from "react";
import { CosmosView, type CosmosPreviewProps } from "./cosmos-view";

export function CosmosPreview(props: CosmosPreviewProps) {
  return props.mode === "sample" ? <CosmosView {...props} /> : <InteractiveCosmos />;
}

function InteractiveCosmos() {
  const [localIndex, setLocalIndex] = useState(6);

  return (
    <CosmosView
      mode="modal"
      planetIndex={localIndex}
      setLocalIndex={setLocalIndex}
    />
  );
}
