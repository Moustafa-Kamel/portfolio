"use client";

import type { CSSProperties, PointerEvent } from "react";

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

  function triggerBounce(e: PointerEvent<HTMLSpanElement>) {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const hit = e.currentTarget;
    const glyph = hit.firstElementChild as HTMLElement | null;
    if (!glyph || typeof glyph.animate !== "function") return;
    if (hit.dataset.bouncing === "1") return;

    hit.dataset.bouncing = "1";
    hit.classList.add("is-active");
    glyph.getAnimations().forEach((animation) => animation.cancel());
    const lift = isLarge ? "-0.19em" : "-0.22em";
    const anim = glyph.animate(
      [
        { transform: "translateY(0) scale(1)" },
        { transform: "translateY(0.035em) scale(1.08, 0.90)", offset: 0.09 },
        {
          transform: `translateY(${lift}) scale(0.95, 1.10) rotate(-4deg)`,
          offset: 0.34,
        },
        { transform: "translateY(0.035em) scale(1.07, 0.91)", offset: 0.56 },
        { transform: "translateY(-0.055em) scale(0.99, 1.035)", offset: 0.74 },
        { transform: "translateY(0) scale(1)" },
      ],
      { duration: 480, easing: "ease-out" }
    );
    const done = () => {
      delete hit.dataset.bouncing;
      hit.classList.remove("is-active");
    };
    anim.finished.then(done, done);
  }

  const tokens = text.split(/(\s+)/);

  return (
    <>
      <span className="pf-sr-text">{text}</span>
      <span
        className={`pf-letter-line${gradient ? " pf-proj-gradient" : ""}`}
        aria-hidden="true"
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
                  <span
                    key={ci}
                    className="pf-letter-hit"
                    onPointerDown={(e) => {
                      if (e.pointerType === "touch") triggerBounce(e);
                    }}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "touch") triggerBounce(e);
                    }}
                  >
                    <span className="pf-glyph" style={style}>
                      {char}
                    </span>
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
