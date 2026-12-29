import type { CSSProperties } from "react";

interface LetterTextProps {
  text: string;
  gradient?: boolean;
  isLarge?: boolean;
}

/**
 * Renders one accessible copy of `text` for screen readers and copy/paste,
 * plus decorative per-letter spans for subtle hover feedback.
 * Respects prefers-reduced-motion automatically via JS & CSS.
 */
export function LetterText({
  text,
  gradient = false,
  isLarge = false,
}: LetterTextProps) {
  const nonSpaceCount = Math.max(1, text.replace(/\s/g, "").length - 1);
  let step = 0;

  const tokens = text.split(/(\s+)/);

  return (
    <>
      <span className="pf-sr-text">{text}</span>
      <span
        className={`pf-letter-line${gradient ? " pf-proj-gradient" : ""}`}
        aria-hidden="true"
        data-large={isLarge || undefined}
      >
        {tokens.map((token, ti) => {
          if (!token.trim()) {
            return <span key={ti}>{token}</span>;
          }
          return (
            <span key={ti} className="pf-letter-word">
              {Array.from(token).map((char, ci) => {
                const portion = `${((step++ / nonSpaceCount) * 100).toFixed(1)}%`;
                const style = gradient
                  ? ({ "--portion": portion } as CSSProperties)
                  : undefined;
                return (
                  <span key={ci} className="pf-glyph" style={style}>
                    {char}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </>
  );
}
