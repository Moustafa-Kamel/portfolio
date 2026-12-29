"use client";

import { useState, type CSSProperties } from "react";
import { SAMPLE_PLANETS } from "./preview-data";

interface CosmosPreviewProps {
  mode: "sample" | "modal";
  planetIndex?: number;
}

export function CosmosPreview({
  mode,
  planetIndex: controlledIndex,
}: CosmosPreviewProps) {
  const [localIndex, setLocalIndex] = useState(6);

  const isSample = mode === "sample";
  const index = isSample ? (controlledIndex ?? 6) : localIndex;
  const planet = SAMPLE_PLANETS[index] ?? SAMPLE_PLANETS[6];

  return (
    <div
      className={`pf-sandbox pf-app-cosmos ${
        isSample ? "is-sample" : "is-modal"
      }`}
    >
      <div className="pf-small-bar">
        <b>COSMOS</b>
        <small>Solar System</small>
      </div>

      <div className="pf-orbits">
        {SAMPLE_PLANETS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className={i === index ? "pf-selected-planet" : undefined}
            aria-pressed={i === index}
            onClick={() => setLocalIndex(i)}
          >
            <i
              style={{ "--px": p.xPercent } as CSSProperties}
              aria-hidden="true"
            />
            <span>{p.name}</span>
          </button>
        ))}
      </div>

      <div className="pf-planet-details">
        <div
          className={`pf-globe${index === 6 ? " pf-planet-6" : ""}`}
          style={{ "--px": planet.xPercent } as CSSProperties}
          role="img"
          aria-label={planet.name}
        />
        <div>
          <small>Planet profile</small>
          <h4>{planet.name}</h4>
          <p>Approx. distance from Sun</p>
          <b>{planet.au} AU</b>
        </div>
      </div>
    </div>
  );
}
