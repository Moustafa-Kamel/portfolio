import type { CSSProperties } from "react";

export function RollText({ text }: { text: string }) {
  const letters = Array.from(text);
  const spread = Math.min(165, (letters.length - 1) * 17);
  return (
    <span className="pf-roll" style={{ "--spread": `${spread}ms` } as CSSProperties}>
      {letters.map((letter, index) => (
        <span
          key={index}
          style={{ "--delay": `${spread * index / Math.max(1, letters.length - 1)}ms` } as CSSProperties}
        >
          {letter}
          <span aria-hidden="true">{letter}</span>
        </span>
      ))}
    </span>
  );
}
