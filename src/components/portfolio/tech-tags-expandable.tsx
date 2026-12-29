"use client";

import { useState } from "react";

interface TechTagsExpandableProps {
  technologies: readonly string[];
  visibleCount?: number;
}

export function TechTagsExpandable({
  technologies,
  visibleCount,
}: TechTagsExpandableProps) {
  const [expanded, setExpanded] = useState(false);

  const shouldCollapse =
    typeof visibleCount === "number" && technologies.length > visibleCount;
  const hiddenCount = shouldCollapse ? technologies.length - visibleCount : 0;
  const displayed =
    shouldCollapse && !expanded
      ? technologies.slice(0, visibleCount)
      : technologies;

  return (
    <ul className="pf-tags" aria-label="Technologies">
      {displayed.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
      {shouldCollapse ? (
        <li className="pf-disclose">
          <button
            type="button"
            className="pf-focus"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show less" : `+${hiddenCount} more`}
          </button>
        </li>
      ) : null}
    </ul>
  );
}
